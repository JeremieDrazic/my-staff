/**
 * Serving the Comprehensive Rules a rule at a time.
 *
 * The document is about 240,000 tokens. An agent cannot hold it, so the choice is
 * between citing it and recalling it — and recalling a rule produces an answer that
 * looks exactly like a correct one. Every answer here carries the published date, so a
 * reader can check the same edition.
 */
import { rulesDocument } from './sources.mjs'

/** `903.4`, `903.5a`, `100.1` — a rule number, optionally with a letter. */
const RULE_NUMBER = /^\d{3}\.\d+[a-z]?$/

/**
 * A rule's own paragraph, plus the lettered sub-rules under it when a bare number is
 * asked for, because `903.5` without `903.5a` answers nothing about deck size.
 */
export async function getRule(number, options = {}) {
  const trimmed = String(number).trim()
  if (!RULE_NUMBER.test(trimmed)) {
    throw new Error(`"${trimmed}" is not a rule number. Expected something like 903.4 or 903.5a.`)
  }
  const doc = await rulesDocument(options)
  const lines = doc.text.split(/\r?\n/)
  const wantsSubrules = !/[a-z]$/.test(trimmed)

  const body = []
  let started = false
  for (const line of lines) {
    const head = line.match(/^(\d{3}\.\d+[a-z]?)\.? /)
    if (head) {
      const [, found] = head
      if (found === trimmed) {
        started = true
      } else if (started) {
        // Keep going through the lettered children of a bare number, stop at the next peer.
        const isChild = wantsSubrules && found.startsWith(`${trimmed}`) && /[a-z]$/.test(found)
        if (!isChild) break
      }
    }
    if (started) body.push(line)
  }

  if (!started) {
    return { rule: trimmed, found: false, published: doc.published, source: doc.url }
  }
  return {
    rule: trimmed,
    found: true,
    text: body.join('\n').trimEnd(),
    published: doc.published,
    source: doc.url,
  }
}

/** The glossary, which is where "color identity" and "commander" are actually defined. */
export async function getGlossaryEntry(term, options = {}) {
  const doc = await rulesDocument(options)
  const start = doc.text.lastIndexOf('\nGlossary\n')
  const glossary = start === -1 ? doc.text : doc.text.slice(start)
  const wanted = String(term).trim().toLowerCase()

  // An entry is one block: the term on its own line, then its definition under it.
  for (const block of glossary.split(/\r?\n\r?\n/)) {
    const [head, ...rest] = block.split(/\r?\n/)
    if (head?.trim().toLowerCase() !== wanted) continue
    return {
      term: head.trim(),
      found: true,
      text: rest.join('\n').trim(),
      published: doc.published,
      source: doc.url,
    }
  }
  return { term: String(term).trim(), found: false, published: doc.published, source: doc.url }
}

/**
 * Finding the rule that governs a situation, which is the common case: somebody
 * describes what happened and nobody knows which number covers it.
 */
export async function searchRules(phrase, { limit = 8, ...options } = {}) {
  const doc = await rulesDocument(options)
  const needle = String(phrase).trim().toLowerCase()
  if (needle.length < 3) throw new Error('Search for at least three characters.')

  const hits = []
  const lines = doc.text.split(/\r?\n/)
  for (const line of lines) {
    const head = line.match(/^(\d{3}\.\d+[a-z]?)\.? (.*)$/)
    if (!head) continue
    if (head[2].toLowerCase().includes(needle)) {
      hits.push({ rule: head[1], text: head[2].length > 300 ? `${head[2].slice(0, 300)}…` : head[2] })
      if (hits.length >= limit) break
    }
  }
  return { phrase: String(phrase).trim(), matches: hits.length, hits, published: doc.published, source: doc.url }
}
