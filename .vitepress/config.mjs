import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import fs from 'node:fs'
import path from 'node:path'

import {
  APP_SPINES,
  CONTRACT_END,
  CONTRACT_START,
  INDEX_FILE,
  INLINE_ID_RE,
  LOCK_FILE,
  SYSTEM_SPINE,
  checkContractScopes,
  extractStatements,
  isNormative,
  loadRuleModel,
  parseLock,
  serializeIndex,
  useRe,
} from '../scripts/rules.mjs'
import {
  ADHERENCE_EXAMPLE_END,
  ADHERENCE_EXAMPLE_START,
  ADHERENCE_FILE,
  resolveAdherence,
} from '../scripts/applicability.mjs'
import { indexTokenizer, ruleEntriesHtml, ruleSearchOptions } from '../scripts/rule-search.mjs'

// ─────────────────────────────────────────────────────────────────────────────
// Rule-ID registry, deep-link plugin, and the doc-integrity gates.
//
// The docs cite stable rule IDs like [SCOPE-3], [CHAN-1]. This makes every rule
// *definition* a deep-link target (#SCOPE-3) and turns every *reference* into a
// link to the page that defines it — operationalizing the citation system on the
// web. Each reference link carries the rule's one-line statement as hover text, so a
// reader does not have to follow the link to learn what an ID means. Parsing lives in
// ../scripts/rules.mjs so the lockfile writer shares it.
//
// Eleven gates run here, each guarding a claim the documents make about themselves:
//   1. every rule definition carries exactly one enforcement class
//   2. every rule-ID citation resolves to a definition
//   3. every [auto]/[review] rule appears in its document's Agent Execution
//      Contract, so the contract really is the complete normative surface
//   4. no rule ID is ever removed, renumbered, or silently reclassified — [VER-1]
//   5. rules.md, the generated index, matches the registry it claims to index
//   6. the app-scale spines cite no system rule — the dependency points one way
//   7. the kernel cites existing rules and defines none of them
//   8. every rule outside the kernel carries exactly one ownership layer
//   9. a contract marks the rules that are opt-in, so it cannot list them as unconditional
//  10. the worked CORAL.md in CONVENTIONS.md is a record the applicability resolver accepts
//  11. the core boundary holds both ways: no opt-in rule is defined in a core document, and no
//      kernel rule is defined outside one — the production baseline stays a layer a project
//      adopts, and the unconditional surface stays where a reader of the core documents meets it
// Three more run outside this file: link fragments in scripts/check-anchors.mjs
// (post-build, because heading ids only exist once markdown-it has rendered them),
// declared example versions in scripts/check-versions.mjs, and the example project's
// adherence record, generated contract and quoted code in scripts/example-project.test.mjs.
// ─────────────────────────────────────────────────────────────────────────────
const SRC = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
// Base path: '/' unless DOCS_BASE names a sub-path; the Cloudflare deployment serves the
// site at the domain root and does not set it. One knob feeds both VitePress and the
// rule-ID link hrefs, and scripts/check-anchors.mjs reads the same variable.
const BASE = process.env.DOCS_BASE || '/'
// VitePress does NOT apply `base` to `head` entries — prefix public assets by hand.
const asset = (file) => `${BASE}${file}`

// One composition for the whole build: loadRuleModel() runs Gates 1, 7, 8 and 11, and every
// gate below reads a rule that already knows its own ownership scope.
const model = loadRuleModel(SRC)
const { registry, rules, defsByFile, problems, files: DOC_FILES } = model

// ─────────────────────────────────────────────────────────────────────────────
// Gate 2 — referential integrity: every rule ID that appears anywhere must be
// registered.
//
// This guards a failure that is otherwise silent: an unregistered ID falls through to
// plain <code>, so nothing errors and the page still builds. It happens when rules sit
// in a file the registry never reads, or are written in a form the definition regex
// does not match.
//
// Note *what* is compared. Checking definitions against emitted anchors only
// proves the parser agrees with itself, and cannot see a rule it never
// recognized as one. Checking usage against registration can: a rule nobody
// cites is fine, but a citation with no definition means either a typo or a
// definition written in a shape we don't parse.
// ─────────────────────────────────────────────────────────────────────────────
const orphans = new Map() // ID -> Set of files it appears in
for (const rel of DOC_FILES) {
  const abs = path.join(SRC, rel)
  if (!fs.existsSync(abs)) continue
  for (const m of fs.readFileSync(abs, 'utf8').matchAll(useRe())) {
    if (registry.has(m[1])) continue
    if (!orphans.has(m[1])) orphans.set(m[1], new Set())
    orphans.get(m[1]).add(rel)
  }
}
for (const id of [...orphans.keys()].sort()) {
  problems.push(
    `[${id}] cited in ${[...orphans.get(id)].join(', ')} but never defined. Either the` +
      ' citation is a typo, or the definition is written in a form the parser does not match.' +
      ' A definition line must open with one of:  **`[ID]`   - `[ID]`   - **`[ID]`**'
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Gate 3 — contract completeness.
//
// Each spine claims its Agent Execution Contract is the COMPLETE normative
// surface: an agent that loads only the contract should miss nothing. So verify it:
// every non-[guide] rule defined in a file must be cited inside that file's contract
// markers.
//
// Opt-in by marker, so a document without a contract section is exempt.
// [guide] rules are rationale, not instructions, and stay in the prose only.
// ─────────────────────────────────────────────────────────────────────────────
for (const [rel, defs] of defsByFile) {
  const text = fs.readFileSync(path.join(SRC, rel), 'utf8')
  const start = text.indexOf(CONTRACT_START)
  if (start === -1) continue
  const end = text.indexOf(CONTRACT_END, start)
  if (end === -1) {
    problems.push(`${rel} opens ${CONTRACT_START} but never closes it with ${CONTRACT_END}.`)
    continue
  }
  const cited = new Set([...text.slice(start, end).matchAll(useRe())].map((m) => m[1]))
  for (const d of defs.filter((d) => isNormative(d) && !cited.has(d.id))) {
    problems.push(
      `[${d.id}] (\`[${d.cls}]\`, defined in ${rel}) is missing from that document's Agent` +
        ' Execution Contract. Every [auto]/[review] rule must appear there, so the contract stays' +
        ' the complete normative surface.'
    )
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Gate 4 — [VER-1]: rule IDs are append-only.
//
// A project's CORAL.md cites [STATE-5] to record an exception, and that citation
// has to mean the same thing years later. So every published ID and its class are
// recorded in rules.lock, and a rule that disappears or is quietly reclassified
// fails the build. Adding a rule fails too, until the lock is regenerated — that
// forced step is where CHANGELOG.md and the version bump get remembered.
// ─────────────────────────────────────────────────────────────────────────────
const lockPath = path.join(SRC, LOCK_FILE)
if (fs.existsSync(lockPath)) {
  const locked = parseLock(fs.readFileSync(lockPath, 'utf8'))
  for (const [id, entry] of [...locked].sort()) {
    if (!rules.has(id)) {
      problems.push(
        `[${id}] is in ${LOCK_FILE} but no longer defined in the docs. [VER-1] makes rule IDs` +
          ' append-only: a withdrawn rule keeps its ID and is marked retired in place. Restore it,' +
          ' or if the retirement is deliberate, say so in the docs and regenerate the lock.'
      )
    } else if (rules.get(id).cls !== entry.cls) {
      problems.push(
        `[${id}] changed class \`[${entry.cls}]\` → \`[${rules.get(id).cls}]\`. That is a` +
          ` version-relevant change ([VER-2]): record it in CHANGELOG.md and run` +
          ' `npm run rules:lock`.'
      )
    }
  }
  for (const id of [...rules.keys()].sort()) {
    if (!locked.has(id)) {
      problems.push(
        `[${id}] is defined in the docs but absent from ${LOCK_FILE}. Run` +
          ' `npm run rules:lock` and record the addition in CHANGELOG.md against the version it' +
          ' ships in ([VER-2]).'
      )
    }
  }
} else {
  console.warn(`\n[coral] ${LOCK_FILE} is missing — run \`npm run rules:lock\` to create it.\n`)
}

// ─────────────────────────────────────────────────────────────────────────────
// Gate 6 — the app spine does not cite a system rule.
//
// CONVENTIONS.md ("Rule IDs") states that the dependency points one way: neither app-scale
// spine cites a system rule, so the app model stays loadable without system concerns.
//
// It is the kind of claim that decays silently: a citation reads as helpful
// cross-referencing, and the cost only shows up later, when a reader of the app
// spine cannot finish a rule without loading a document the spine is supposed to be
// independent of. That is the context-economy property [AGENT-1] exists to protect,
// spent one convenient parenthesis at a time.
//
// Derived rather than hardcoded: "system rule" means one DEFINED in SYSTEM.md, so a
// new system family is covered automatically. Family wildcards ([CHAN-*]) are not
// rule IDs and do not match — pointing at a family is how the spine is meant to
// refer outward, per [SCOPE-4].
//
// BOTH app-scale spines are held to it (APP_SPINES): PRODUCTION.md holds the app-scale
// production baseline, the rules most likely to cite a system rule.
//
// Appendices are deliberately exempt: CONVENTIONS.md permits them to cite system
// rules where an app type reproduces the system pattern internally, which is why
// web.md legitimately references [CHAN-*] and [SYS-TEST-1].
// ─────────────────────────────────────────────────────────────────────────────
const systemRules = new Set([...rules].filter(([, r]) => r.page === SYSTEM_SPINE).map(([id]) => id))
for (const spine of APP_SPINES) {
  const spineAbs = path.join(SRC, spine)
  if (!fs.existsSync(spineAbs)) continue
  const leaked = new Set(
    [...fs.readFileSync(spineAbs, 'utf8').matchAll(useRe())]
      .map((m) => m[1])
      .filter((id) => systemRules.has(id))
  )
  for (const id of [...leaked].sort()) {
    problems.push(
      `${spine} cites [${id}], which is defined in ${SYSTEM_SPINE}. The dependency points one` +
        ' way (CONVENTIONS.md, "Rule IDs"): an app-scale spine never cites a system rule, so the app' +
        ' model stays loadable without system concerns. Refer to the family in prose ([ORCH-*]) or' +
        ' state the point without the citation.'
    )
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Gate 7 — the kernel classifies, it does not legislate.
//
// CONVENTIONS.md names a subset of existing rules as the kernel: the ones whose
// presence or strictness is materially justified by the agent-author /
// human-architect operating model. That is a classification of *why Coral imposes a
// rule, and at what strength*, and it must never become a second place a rule is
// stated — "one rule, one ID" is the reason there is no KERN-* family in the first
// place.
//
// parseKernel() does the work, because the same validation has to hold for whoever
// reads the table — the build here and scripts/rules-index.mjs both — and because it
// is then unit-testable (scripts/rules.test.mjs) rather than only reachable by
// breaking the docs on purpose. Passing the registry in is what turns "the rows
// parse" into "the rows cite rules that exist".
//
// Every line inside the markers is accounted for: an unrecognised or malformed row is
// an error rather than a row that quietly does not count, a duplicate ID is an error,
// and a definition-shaped line is an error. A table that is the single source of a
// classification must not have a shape in which membership can fall out unnoticed.
//
// The size of the kernel is deliberately NOT hardcoded. Gate 5 already makes a
// membership change show up as a diff in a generated file, which is the same forcing
// step rules.lock gives a rule change — a constant would add a second thing to edit
// and nothing to the guarantee.
//
// Its problems arrive in `model.problems` above, along with the taxonomy's and the
// classifier's — the model is where the composition lives.
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// Gate 8 — every rule has exactly one ownership layer.
//
// Kernel membership comes from the block Gate 7 just validated and from nowhere else;
// every other rule carries one `{tag}` on its definition line. Both halves are checked
// against each other, which is what makes the pair a forcing function rather than a
// convention: a new rule with no tag fails the build, a tag on a kernel rule fails the
// build, and a rule dropped from the kernel table fails until it is given a tag.
//
// The profile registry is validated first because the tags resolve against it — an
// `{app:cli}` that no registered profile matches is a typo, and a typo that resolved
// would quietly invent a layer nobody loads.
//
// The strict check here is the last one, and it binds REGISTERED app/language profiles
// only: such a rule must be DEFINED in its profile's own document, and the registry may
// not name a spine as one. Classification alone cannot fix the loading problem, because a
// rule sitting in ARCHITECTURE.md is read by everyone who reads ARCHITECTURE.md whatever
// its tag says — and a registry free to call ARCHITECTURE.md a profile's home could bless
// exactly that. The fixed `runtime-agent` layer is out of scope for the check by design:
// [ORCH-4..6] stay in SYSTEM.md and are made opt-in by Gate 9 instead.
//
// The result is not a lookup table beside the rules: loadRuleModel() attaches each resolved
// scope to its rule, so `rules.get(id).scope.kind` is the one place ownership is read from.
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// Gate 11 — an opt-in rule is not defined in a core document.
//
// The observation in Gate 8 runs one document further up. A rule kept in a broadly-loaded
// document is read as binding whatever its tag says, and the most broadly-loaded documents
// of all are the ones a project reads BEFORE it has adopted anything: CONVENTIONS.md and
// ARCHITECTURE.md, registered as core in CONVENTIONS.md's own `coral:core` block.
//
// A `{baseline}` rule defined in ARCHITECTURE.md would make the production baseline read as
// a consequence of the agents-write / humans-review operating model rather than as an
// opinion a project adopts. This gate makes the separation an invariant, so it does not
// depend on the next author remembering it.
//
// Checked against the layer's own `surface`, so the tooling holds no opinion about which
// layer the production baseline is, and no second list of rule IDs.
//
// And checked the other way too, because one direction is self-disabling. Dropping
// ARCHITECTURE.md from the registry would leave the block non-empty, stop the opt-in check
// looking at it, and leave every kernel rule it defines unguarded with all tests still
// green. So a document that DEFINES a kernel rule must be declared core — derived from the kernel block,
// which is already the single source of membership, so it needs no document list of its own.
//
// Its problems arrive in `model.problems` with the rest of the classification —
// parseCoreDocuments() and classifyRules() own it, which is what makes it unit-testable
// against a fixture tree (scripts/model.test.mjs) rather than only reachable by breaking the
// real docs.
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// Gate 9 — a contract says which of its rules are opt-in.
//
// Gate 3 makes each Agent Execution Contract COMPLETE; this makes it HONEST about
// scope. An agent is invited to load only the contract, so a contract that lists
// [ORCH-4] beside [CHAN-1] with nothing between them has told the agent that
// runtime-agent orchestration binds every system — the rule would be correctly
// classified and still incorrectly loaded.
//
// Only runs once the layers are known, because the check is "does this line's scope
// marker match this rule's layer", and an unclassified rule has no answer.
// ─────────────────────────────────────────────────────────────────────────────
if (model.classified) problems.push(...checkContractScopes(SRC, rules))

// ─────────────────────────────────────────────────────────────────────────────
// Gate 10 — every adherence record this repository publishes actually resolves.
//
// Two kinds, and both matter for the same reason. CONVENTIONS.md prints a whole
// `CORAL.md` as a worked EXAMPLE, and every consuming project copies it. A REAL one is any
// `CORAL.md` the doc scanner lists, such as templates/CORAL.md. examples/go-api-slice/ is
// outside the scanner; scripts/example-project.test.mjs resolves its record instead. Each
// names ownership keys, profile names and
// scales — all registry values that can be renamed here without the record following —
// and each declares a target version, which between releases is not the version in
// `VERSION`.
//
// A machine-readable format whose published records the machine has never read has one
// untested user, and it is the most important one. So the build resolves them with the same
// resolver a project's tooling would use. `[VER-6]` is the rule this enforces for consuming
// projects; this is Coral holding its own files to it.
//
// The real records are DISCOVERED rather than listed, so a new one is covered by
// existing rather than by somebody remembering this gate.
//
// Only runs once the model is classified — resolving an adoption against a taxonomy the
// build has already refused produces a second complaint about the first failure.
// ─────────────────────────────────────────────────────────────────────────────
if (model.classified) {
  const records = []
  const conventions = fs.readFileSync(path.join(SRC, 'CONVENTIONS.md'), 'utf8')
  const open = conventions.indexOf(ADHERENCE_EXAMPLE_START)
  const close = conventions.indexOf(ADHERENCE_EXAMPLE_END)
  if (open === -1 || close <= open) {
    problems.push(
      `CONVENTIONS.md must mark its worked \`${ADHERENCE_FILE}\` example with` +
        ` ${ADHERENCE_EXAMPLE_START} and ${ADHERENCE_EXAMPLE_END}. The build resolves that example,` +
        ' and an unmarked one is an example nothing checks.'
    )
  } else {
    records.push([
      `the worked \`${ADHERENCE_FILE}\` in CONVENTIONS.md`,
      conventions.slice(open, close),
    ])
  }
  for (const rel of DOC_FILES.filter((f) => path.basename(f) === ADHERENCE_FILE)) {
    records.push([rel, fs.readFileSync(path.join(SRC, rel), 'utf8')])
  }
  for (const [where, text] of records) {
    for (const p of resolveAdherence(text, model).problems) {
      problems.push(`${where} is not a record a project could use: ${p}`)
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Gate 5 — the rule index is current.
//
// rules.md is a generated view of this registry (scripts/rules-index.mjs), and an
// unchecked generated file rots in the worst way available: it keeps rendering, keeps
// looking authoritative, and quietly describes last month's rule set. So the build
// re-renders it and fails on any difference — the same posture as rules.lock, and for
// the same reason the file is checked in at all, which is that a diff is reviewable.
//
// Only runs on clean docs. Rendering an index from a registry that already failed
// Gate 1 or 3 produces a wrong file and a second error about the file being wrong.
// ─────────────────────────────────────────────────────────────────────────────
if (!problems.length) {
  const indexPath = path.join(SRC, INDEX_FILE)
  const current = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, 'utf8') : null
  if (current !== serializeIndex(SRC, model)) {
    problems.push(
      `${INDEX_FILE} is ${current === null ? 'missing' : 'stale'}. It is generated from the rule` +
        ' registry, so it cannot be edited by hand — run `npm run rules:index` to re-render it.'
    )
  }
}

if (problems.length) {
  const msg = [`${problems.length} rule-registry problem(s):`, ...problems.map((p) => `    ${p}`)].join('\n')
  // Same posture as VitePress's own dead-link checking: fail the build, warn in dev
  // so an in-progress edit doesn't kill the running server.
  if (process.argv.includes('build')) throw new Error(`[coral] ${msg}`)
  console.warn(`\n[coral] ${msg}\n`)
}

const statements = extractStatements(SRC, rules)
// A `title` attribute renders as plain text, so the statement's Markdown is removed.
const plainText = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/`/g, '')

function ruleIdPlugin(md) {
  // Pass 1: mark code-spans that hold a rule ID, flagging the one that *leads* its
  // block as the definition. "Leads" = first ID code-span preceded only by opening
  // tags (strong/em/list) and whitespace text — robust to **`[ID]` `[class]`** and
  // - `[ID]` ... alike, regardless of exact child positions.
  md.core.ruler.push('coral_rule_ids', (state) => {
    for (const tok of state.tokens) {
      if (tok.type !== 'inline' || !tok.children) continue
      const ch = tok.children
      let defIdx = -1
      for (let i = 0; i < ch.length; i++) {
        const c = ch[i]
        if (c.type !== 'code_inline' || !INLINE_ID_RE.test(c.content)) continue
        let leadOnly = true
        for (let j = 0; j < i; j++) {
          const p = ch[j]
          if (p.type.endsWith('_open')) continue
          if (p.type === 'text' && p.content.trim() === '') continue
          leadOnly = false
          break
        }
        if (leadOnly) defIdx = i
        break // only the first ID code-span can be the definition
      }
      for (let i = 0; i < ch.length; i++) {
        const c = ch[i]
        if (c.type !== 'code_inline') continue
        const m = INLINE_ID_RE.exec(c.content)
        if (!m) continue
        c.meta = { ...(c.meta || {}), ruleId: m[1], isDef: i === defIdx }
      }
    }
  })

  // Pass 2: render marked code-spans as anchors / links.
  const base = md.renderer.rules.code_inline
    || ((t, i, o, e, self) => `<code>${md.utils.escapeHtml(t[i].content)}</code>`)
  md.renderer.rules.code_inline = (tokens, idx, opts, env, self) => {
    const t = tokens[idx]
    const id = t.meta?.ruleId
    if (!id) return base(tokens, idx, opts, env, self)
    const label = `<code>${md.utils.escapeHtml(t.content)}</code>`
    const defPage = registry.get(id)
    const cur = env?.relativePath
    // anchor target only on the page that defines the id, and only ONCE per page —
    // the first leading occurrence (the real definition, earliest in document order)
    // wins; later leading occurrences (e.g. the Enforcement bullet list) fall through
    // to same-page refs, so we never emit a duplicate HTML id.
    if (t.meta.isDef && defPage === cur) {
      const seen = (env.__coralDefs ||= new Set())
      if (!seen.has(id)) {
        seen.add(id)
        return `<a id="${id}" class="rule-def" href="#${id}">${label}</a>`
      }
    }
    if (!defPage) return label // unknown id: leave as plain code
    const statement = statements.get(id)
    const title = statement ? ` title="${md.utils.escapeHtml(plainText(statement))}"` : ''
    const href = defPage === cur
      ? `#${id}`
      // .html (matching VitePress's own links) so a hard-loaded cross-page deep link
      // hits a real static file on any host — not just an in-app SPA click.
      : `${BASE}${defPage.replace(/\.md$/, '.html')}#${id}`
    return `<a class="rule-ref" href="${href}"${title}>${label}</a>`
  }
}

// Replaces VitePress's default render for the search index, so it also has to honor
// `search: false` in a page's frontmatter.
function renderForSearch(src, env, md) {
  const html = md.render(src, env)
  if (env.frontmatter?.search === false) return ''
  const entries = (defsByFile.get(env.relativePath) ?? []).map(({ id }) => ({
    id,
    statement: md.utils.escapeHtml(plainText(statements.get(id) ?? '')),
  }))
  // VitePress reads the first in-page link of a heading as the heading's own anchor, so a
  // rule link in a heading would give the section the rule's anchor.
  const unlinked = html.replace(/<a [^>]*class="rule-(?:def|ref)"[^>]*>(.*?)<\/a>/g, '$1')
  return unlinked + ruleEntriesHtml(entries)
}

export default withMermaid(defineConfig({
  title: 'Coral Architecture',
  description: 'A fractal, capability-first architecture — agents write, humans review.',
  base: BASE,
  lastUpdated: true,
  // Not rendered site pages. README.md is the repo landing page; a `CORAL.md` is a
  // project's own adherence record — data the build reads (Gate 10) rather than
  // documentation the site publishes; examples/go-api-slice/ is an executable project
  // whose Markdown is the project's, and whose page is examples/go-api-slice.md.
  srcExclude: ['README.md', '**/CORAL.md', 'examples/go-api-slice/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: asset('favicon-32.png') }],
    ['link', { rel: 'icon', type: 'image/png', href: asset('logo.png') }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Coral Architecture' }],
    ['meta', { property: 'og:description', content: 'A fractal, capability-first architecture — agents write, humans review.' }],
    // Base-relative, but social-scraper previews need an absolute URL here.
    ['meta', { property: 'og:image', content: asset('reef-banner.png') }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: asset('reef-banner.png') }],
  ],
  markdown: {
    config: (md) => md.use(ruleIdPlugin),
  },
  themeConfig: {
    logo: '/logo.png',
    search: {
      provider: 'local',
      options: {
        _render: renderForSearch,
        miniSearch: {
          options: { tokenize: indexTokenizer((id) => registry.has(id)) },
          searchOptions: ruleSearchOptions,
        },
      },
    },
    outline: { level: [2, 3] },
    nav: [
      { text: 'Start here', link: '/start' },
      { text: 'Conventions', link: '/CONVENTIONS' },
      { text: 'App', link: '/ARCHITECTURE' },
      { text: 'Production baseline', link: '/PRODUCTION' },
      { text: 'System', link: '/SYSTEM' },
      { text: 'Rule index', link: '/rules' },
      { text: 'Examples', link: '/examples/go-api-slice' },
    ],
    // The sidebar is the reading flow, and it carries the applicability model too: what Coral
    // asks of every codebase, then what a project may CHOOSE to adopt. A flat list of documents
    // would make the production baseline read as another name for Coral, which the ownership
    // layers say it is not.
    sidebar: [
      { text: 'Start here', link: '/start' },
      {
        text: 'Coral core — applies to every Coral codebase',
        collapsed: false,
        items: [
          { text: 'Conventions & vocabulary', link: '/CONVENTIONS' },
          { text: 'The App — kernel architecture', link: '/ARCHITECTURE' },
          { text: 'Rule index — all rules, one page', link: '/rules' },
        ],
      },
      {
        // Opt-in, and named as such in the heading rather than only in the page: a reader
        // scanning the sidebar has to be able to see that this is a decision, not a chapter.
        text: 'Production baseline — optional, adopted explicitly',
        collapsed: false,
        items: [{ text: 'The App baseline', link: '/PRODUCTION' }],
      },
      {
        // Its own group rather than a child of the baseline's: SYSTEM.md carries the
        // system-scale baseline AND the runtime-agent orchestration rules, and filing it
        // under either one would say that adopting that one brings the other.
        text: 'The System — optional, at system scale',
        collapsed: false,
        items: [{ text: 'Apps composing over a channel', link: '/SYSTEM' }],
      },
      {
        text: 'App profiles (by app type) — optional',
        collapsed: false,
        items: [
          { text: 'CLI', link: '/appendix/cli' },
          { text: 'Backend / Service', link: '/appendix/backend' },
          { text: 'Web App', link: '/appendix/web' },
          { text: 'Library / Package', link: '/appendix/library' },
          { text: 'GitHub Action / Tool', link: '/appendix/gh-action' },
        ],
      },
      {
        // Not an app type: an agentic backend loads the backend profile AND this one. A
        // separate group from the baseline because the two adoptions are independent —
        // [ORCH-4..6] come with this profile and with no part of the baseline.
        text: 'Runtime-agent profile — optional',
        collapsed: false,
        items: [{ text: 'Agentic App (LLM)', link: '/appendix/agentic-app' }],
      },
      {
        // Not a layer a project adopts: a protocol defines no rule, and the heading says so,
        // because every heading above it names something a project takes on or does not.
        text: 'Protocols — define no rule',
        collapsed: false,
        items: [
          { text: 'Deciding and escalating', link: '/guides/deciding-and-escalating' },
          { text: 'Behavioral verification', link: '/guides/behavioral-verification' },
        ],
      },
      {
        text: 'Worked examples',
        collapsed: false,
        items: [
          { text: 'CLI (Python) — two slices', link: '/examples/cli-slice' },
          { text: 'Go API — a capability slice', link: '/examples/go-api-slice' },
          { text: 'Backend microservice review', link: '/examples/backend-review' },
        ],
      },
      { text: 'Versioning & changelog', link: '/CHANGELOG' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ClimateView/coral' },
    ],
  },
}))
