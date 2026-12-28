import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

import { indexTokenizer, ruleEntriesHtml, ruleSearchOptions } from './rule-search.mjs'

// MiniSearch is VitePress's dependency, so it is resolved from there.
const MiniSearch = createRequire(import.meta.resolve('vitepress'))('minisearch')

// The browser receives source text, not the functions themselves.
const inBrowser = Object.fromEntries(
  Object.entries(ruleSearchOptions).map(([k, fn]) => [k, new Function(`return ${fn}`)()])
)

const RULES = new Set(['AGENT-1', 'AGENT-2', 'AGENT-20', 'SYS-TEST-1', 'TEST-1'])
const index = new MiniSearch({
  fields: ['title', 'text'],
  tokenize: indexTokenizer((id) => RULES.has(id)),
  searchOptions: { prefix: true, ...inBrowser },
})
for (const id of RULES) index.add({ id, title: `[${id}] Statement of the rule.`, text: '' })
index.add({ id: 'citing', title: 'Ambiguity [AGENT-2]', text: 'An agent flags it ([AGENT-2]).' })
index.add({ id: 'project', title: 'Project rules', text: 'The project defines [BUS-2].' })

const search = (q) => index.search(q).map((r) => r.id)

test('a rule ID finds the rule and not the sections that cite it', () => {
  for (const q of ['AGENT-2', 'agent-2', '[AGENT-2]', ' AGENT-2 ']) {
    assert.deepEqual(search(q), ['AGENT-2', 'AGENT-20'], q)
  }
  assert.deepEqual(search('TEST-1'), ['TEST-1'])
  assert.deepEqual(search('SYS-TEST-1'), ['SYS-TEST-1'])
})

test('a family prefix lists the rules of the family', () => {
  assert.deepEqual(search('AGENT-').sort(), ['AGENT-1', 'AGENT-2', 'AGENT-20'])
})

test('an ID that is not a published rule still finds the text that contains it', () => {
  assert.deepEqual(search('BUS-2'), ['project'])
})

test('a query that is not an ID searches all text', () => {
  assert.ok(search('agent flags').includes('citing'))
  assert.ok(search('statment').includes('AGENT-1'))
})

test('an entry heading links to the rule definition', () => {
  assert.equal(
    ruleEntriesHtml([{ id: 'AGENT-2', statement: 'Flag, don&#39;t guess.' }]),
    '<h2>[AGENT-2] Flag, don&#39;t guess. <a href="#AGENT-2">#</a></h2>\n'
  )
})
