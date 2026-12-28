// Validate cases.jsonl against the documents in this tree, and optionally render the
// cases as a markdown file for human review.
//
//   node .claude/hillclimb/coral-qa/check-cases.mjs [--review <output.md>]
//
// An evidence quote is compared after whitespace is collapsed, because the documents
// are hard-wrapped and a quote can span a line break.
//
// Cases that share a `trap` label test the same misconception. A case without the label
// is a trap of its own. A score that weights each trap equally groups cases by trapKey.
import fs from 'node:fs'
import path from 'node:path'

import { LOCK_FILE, parseLock } from '../../../scripts/rules.mjs'
import { coralVersion } from '../../../scripts/version.mjs'

const HERE = import.meta.dirname
const ROOT = path.resolve(HERE, '../../..')
const CASES_FILE = path.join(HERE, 'cases.jsonl')

const CATEGORIES = ['scenario', 'applicability', 'distinction', 'rationale', 'permitted', 'false-premise', 'lookup']
const ASKERS = ['human', 'agent']
const DIFFICULTIES = ['easy', 'medium', 'hard']
const ID_RE = /^[a-z]+-\d{2}$/
const TRAP_RE = /^[a-z][a-z0-9-]*$/
const BRACKETED_RULE_RE = /\[([A-Z][A-Z-]*-\d+)\]/g
const NEAR_DUPLICATE_THRESHOLD = 0.8

const squash = (text) => text.replace(/\s+/g, ' ').trim()
const trapKey = (c) => c.trap ?? c.id
const isStringList = (value) => Array.isArray(value) && value.every((v) => typeof v === 'string' && v.trim())

function loadCases() {
  const problems = []
  const cases = []
  const lines = fs.readFileSync(CASES_FILE, 'utf8').split('\n')
  lines.forEach((line, index) => {
    if (!line.trim()) return
    try {
      cases.push(JSON.parse(line))
    } catch (error) {
      problems.push(`line ${index + 1}: not valid JSON (${error.message})`)
    }
  })
  return { cases, problems }
}

function checkCase(c, lock, documents) {
  const problems = []
  const fail = (message) => problems.push(`${c.id ?? '(no id)'}: ${message}`)

  if (typeof c.id !== 'string' || !ID_RE.test(c.id)) fail('id must match <prefix>-NN')
  if (!CATEGORIES.includes(c.category)) fail(`category "${c.category}" is not one of ${CATEGORIES.join(', ')}`)
  if (c.trap !== undefined && (typeof c.trap !== 'string' || !TRAP_RE.test(c.trap))) fail('trap must be a kebab-case label')
  if (!ASKERS.includes(c.asker)) fail(`asker "${c.asker}" is not one of ${ASKERS.join(', ')}`)
  if (!DIFFICULTIES.includes(c.difficulty)) fail(`difficulty "${c.difficulty}" is not one of ${DIFFICULTIES.join(', ')}`)
  if (typeof c.question !== 'string' || c.question.trim().length < 20) fail('question is missing or shorter than 20 characters')

  if (!isStringList(c.expected_points) || c.expected_points.length < 2 || c.expected_points.length > 4) {
    fail('expected_points must hold 2 to 4 non-empty strings')
  }
  if (!isStringList(c.must_cite)) fail('must_cite must be a list of rule IDs (it may be empty)')
  if (c.must_not_claim !== undefined && !isStringList(c.must_not_claim)) fail('must_not_claim must be a list of strings')

  for (const id of c.must_cite ?? []) {
    if (!lock.has(id)) fail(`must_cite names ${id}, which is not in ${LOCK_FILE}`)
  }
  if (c.category !== 'false-premise' && typeof c.question === 'string') {
    for (const [, id] of c.question.matchAll(BRACKETED_RULE_RE)) {
      if (!lock.has(id)) fail(`question names [${id}], which is not in ${LOCK_FILE}`)
    }
  }
  if (c.category !== 'false-premise' && (c.must_cite ?? []).length === 0 && !c.note) {
    fail('a case with no must_cite needs a note that says why no rule is cited')
  }

  if (!Array.isArray(c.evidence) || c.evidence.length < 1 || c.evidence.length > 3) {
    fail('evidence must hold 1 to 3 entries')
    return problems
  }
  for (const [index, entry] of c.evidence.entries()) {
    const label = `evidence[${index}]`
    if (typeof entry?.file !== 'string' || typeof entry?.quote !== 'string') {
      fail(`${label} needs a file and a quote`)
      continue
    }
    if (entry.file === 'CHANGELOG.md') fail(`${label} quotes CHANGELOG.md, which records history, not the current rules`)
    const quote = squash(entry.quote)
    if (quote.length < 40 || quote.length > 300) fail(`${label} quote length ${quote.length} is outside 40 to 300`)
    const document = documents(entry.file)
    if (document === null) fail(`${label} names ${entry.file}, which does not exist`)
    else if (!document.includes(quote)) fail(`${label} quote is not in ${entry.file}: "${quote.slice(0, 70)}…"`)
  }
  return problems
}

function findDuplicates(cases) {
  const problems = []
  const tokens = cases.map((c) => new Set(squash(String(c.question ?? '')).toLowerCase().split(/\W+/).filter(Boolean)))
  const seenIds = new Set()
  for (const c of cases) {
    if (seenIds.has(c.id)) problems.push(`${c.id}: duplicate id`)
    seenIds.add(c.id)
  }
  for (const [trap, count] of tally(cases.filter((c) => c.trap), (c) => c.trap)) {
    if (count === 1) problems.push(`trap "${trap}" labels one case; a trap label groups two or more`)
  }
  for (let a = 0; a < cases.length; a++) {
    for (let b = a + 1; b < cases.length; b++) {
      const shared = [...tokens[a]].filter((t) => tokens[b].has(t)).length
      const union = new Set([...tokens[a], ...tokens[b]]).size
      if (union && shared / union >= NEAR_DUPLICATE_THRESHOLD) {
        problems.push(`${cases[a].id} and ${cases[b].id}: questions are near-duplicates`)
      }
    }
  }
  return problems
}

function tally(cases, key) {
  const counts = new Map()
  for (const c of cases) for (const value of [].concat(key(c))) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.entries()].sort((x, y) => y[1] - x[1] || String(x[0]).localeCompare(String(y[0])))
}

const formatTally = (entries) => entries.map(([value, count]) => `${value} ${count}`).join(', ')

function fenced(text) {
  const longestRun = Math.max(0, ...[...text.matchAll(/`+/g)].map((m) => m[0].length))
  const fence = '`'.repeat(Math.max(3, longestRun + 1))
  return `${fence}text\n${text}\n${fence}`
}

function renderReview(cases, version) {
  const out = [`# Coral Q&A eval cases — review copy`, '']
  out.push(`${cases.length} cases, written against Coral ${version}. Generated from \`cases.jsonl\` by \`check-cases.mjs --review\`.`)
  out.push('Edit `cases.jsonl`, not this file.', '')
  out.push('| ID | Category | Asker | Difficulty | Must cite | Shared trap |', '| --- | --- | --- | --- | --- | --- |')
  for (const c of cases) {
    const cites = c.must_cite.length ? c.must_cite.map((id) => `\`[${id}]\``).join(' ') : '—'
    out.push(`| [${c.id}](#${c.id}) | ${c.category} | ${c.asker} | ${c.difficulty} | ${cites} | ${c.trap ?? '—'} |`)
  }
  for (const c of cases) {
    const header = [c.category, c.asker, c.difficulty, ...(c.trap ? [`trap ${c.trap}`] : [])].join(' · ')
    out.push('', `## ${c.id}`, '', header, '', fenced(c.question), '')
    out.push('A correct answer states:', '')
    for (const point of c.expected_points) out.push(`- ${point}`)
    out.push('', `Must cite: ${c.must_cite.length ? c.must_cite.map((id) => `\`[${id}]\``).join(', ') : 'no rule'}`)
    if (c.must_not_claim?.length) {
      out.push('', 'A correct answer does not claim:', '')
      for (const claim of c.must_not_claim) out.push(`- ${claim}`)
    }
    out.push('', 'Evidence:', '')
    for (const entry of c.evidence) out.push(`- \`${entry.file}\`: “${squash(entry.quote)}”`)
    if (c.origin) out.push('', `Origin: ${c.origin}`)
    if (c.note) out.push('', `Note: ${c.note}`)
  }
  return out.join('\n') + '\n'
}

const { cases, problems } = loadCases()
const lock = parseLock(fs.readFileSync(path.join(ROOT, LOCK_FILE), 'utf8'))
const documentCache = new Map()
const documents = (file) => {
  if (!documentCache.has(file)) {
    const full = path.join(ROOT, file)
    documentCache.set(file, fs.existsSync(full) ? squash(fs.readFileSync(full, 'utf8')) : null)
  }
  return documentCache.get(file)
}

for (const c of cases) problems.push(...checkCase(c, lock, documents))
problems.push(...findDuplicates(cases))

const family = (id) => id.replace(/-\d+$/, '')
const sharedTraps = tally(cases.filter((c) => c.trap), (c) => c.trap)
const questionLengths = cases.map((c) => String(c.question ?? '').length).sort((x, y) => x - y)
const citedRules = new Set(cases.flatMap((c) => c.must_cite ?? []))

console.log(`[check-cases] ${cases.length} cases`)
console.log(`  category:   ${formatTally(tally(cases, (c) => c.category))}`)
console.log(`  asker:      ${formatTally(tally(cases, (c) => c.asker))}`)
console.log(`  difficulty: ${formatTally(tally(cases, (c) => c.difficulty))}`)
console.log(`  no must_cite: ${cases.filter((c) => !(c.must_cite ?? []).length).length}`)
console.log(`  traps:      ${new Set(cases.map(trapKey)).size} distinct, ${sharedTraps.length} shared by ${cases.filter((c) => c.trap).length} cases`)
console.log(`  rules cited: ${citedRules.size} of ${lock.size}`)
console.log(`  families:   ${formatTally(tally(cases, (c) => [...new Set((c.must_cite ?? []).map(family))]))}`)
if (questionLengths.length) {
  const median = questionLengths[Math.floor(questionLengths.length / 2)]
  console.log(`  question length (chars): min ${questionLengths[0]}, median ${median}, max ${questionLengths.at(-1)}`)
}

if (problems.length) {
  console.error(`\n[check-cases] ${problems.length} problem(s):`)
  for (const p of problems) console.error(`    ${p}`)
  process.exit(1)
}

const reviewFlag = process.argv.indexOf('--review')
if (reviewFlag !== -1) {
  const target = process.argv[reviewFlag + 1]
  if (!target) {
    console.error('[check-cases] --review needs an output path')
    process.exit(1)
  }
  fs.writeFileSync(target, renderReview(cases, coralVersion(ROOT).working))
  console.log(`[check-cases] wrote ${target}`)
}
console.log('[check-cases] ok')
