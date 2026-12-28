// Site search over rules. Each rule is a search entry that links to its definition, and a
// query shaped like a rule ID (`AGENT-2`, `[AGENT-2]`, or `AGENT-` for a family) matches
// those entries instead of every section that cites the rule.
import { ID_CORE } from './rules.mjs'

const ENTRY_ID_RE = new RegExp(`^\\[(${ID_CORE})\\] `)
const SEPARATOR_RE = /[\n\r\p{Z}\p{P}]+/u

/**
 * Headings to append to a page's HTML for the search index only. VitePress turns each
 * heading into one entry, takes the entry's anchor from the link, and drops an entry that
 * has no content after the heading.
 *
 * @param {{id: string, statement: string}[]} entries `statement` is escaped HTML
 */
export const ruleEntriesHtml = (entries) =>
  entries
    .map(({ id, statement }) => `<h2>[${id}] ${statement} <a href="#${id}">#</a></h2>\n`)
    .join('')

/**
 * Index-side tokenizer. An ID-shaped word is also indexed whole, except where it cites a
 * published rule: that whole ID is a term of the rule's own entry only.
 *
 * @param {(id: string) => boolean} isRule
 */
export const indexTokenizer = (isRule) => (text, field) => {
  const terms = text.split(SEPARATOR_RE)
  const entry = field === 'title' && ENTRY_ID_RE.exec(text)
  if (entry) terms.push(entry[1])
  for (const [id] of text.matchAll(/(?<![\w-])[a-z]+(?:-[a-z]+)*-\d+(?![\w-])/gi)) {
    if (!isRule(id.toUpperCase())) terms.push(id)
  }
  return terms
}

// VitePress sends these functions to the browser as source text, so each one MUST be
// self-contained: no imports and no module-level names.
export const ruleSearchOptions = {
  tokenize: (text) => {
    const id = /^\s*\[?([a-z]+(?:-[a-z]+)*-\d*)\]?\s*$/i.exec(text)
    return id ? [id[1]] : text.split(/[\n\r\p{Z}\p{P}]+/u)
  },
  // One edit turns AGENT-2 into AGENT-3, so an ID never matches fuzzily.
  fuzzy: (term) => (/-\d*$/.test(term) ? false : 0.2),
}
