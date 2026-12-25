// node studio/check.mjs : the Fig. 1 engine and the copy rules in CLAUDE.md.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')

const src = html.slice(html.indexOf('function makeSim'), html.indexOf('</script>', html.indexOf('function makeSim')))
const sim = new Function(src + ';return makeSim()')()
const at = d => sim.run(d).count
const counts = Array.from({ length: 46 }, (_, d) => at(d))
counts.reduce((a, b, d) => (assert(b >= a, `lateness ${d} made things better`), b))
assert(counts[0] < 50 && counts[45] > 500, 'slider no longer spans safe to failing')
assert.equal(at(20), counts[20], 'not reproducible')
// Shared random numbers: a later payment can only lower a path, never raise it.
const before = sim.run(10).bal.slice(), after = sim.run(20).bal
assert(before.every((v, i) => after[i] <= v + 1e-3), 'paths moved for a reason other than lateness')

// Reader-visible text only.
const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<!--[\s\S]*?-->/g, '')
assert(!/[\u2013\u2014]|&[mn]dash;/.test(text), 'dash in visible copy')
for (const [, id] of text.matchAll(/href="#([^"]+)"/g)) assert(text.includes(`id="${id}"`), `dead anchor #${id}`)
const body = text.slice(text.indexOf('<body')).replace(/<[^>]+>/g, ' ')
assert(!/[a-z]: [a-z]/.test(body), 'colon as a connector')

console.log('ok', { safeDays: counts.findLastIndex(c => c <= 50), short20: counts[20] })
