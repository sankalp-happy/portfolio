// node studio/commits.mjs : prints the DATA line for Fig. 1 in index.html. Needs `gh` signed in.
// Public commits by sankalp-happy, minus merges and same-second duplicates.
// A new repo has to be given a field here, or the script stops.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
const gh = async (...a) => (await promisify(execFile)('gh', a, { maxBuffer: 1e8 })).stdout.trim()

const FIELDS = [
  ['Web and apps', 'Active-Newsletter Newsletter Simons-game Meta-Capstone-Project tic-tac-toe ibmNode front help-desk techHabba ACHARYA-ROBOFEST-2025 tech-habba-volunteers budget-techfest shadisaj mockIPL portfolio the-big-hack warehouse-poc Sankalp-happy SJU victim-repo railways idc_hackathon.'],
  ['Coursework', 'R-programming Operating-System DSA ada dbms utils Exp4 ML-Lab'],
  ['Machine learning', 'sih Neural_Network Unsupervised_Learning gpt_from_scratch Vaidya genai adhd-finetuning P2P_chankya Gridmind rail'],
  ['LLM systems', 'switchboard Srujana_hackathon2026_KabTak Rift2k26 MedAssist subhi RA-rag-reimp pdf_project prompt-wars ptp Major_Project'],
  ['Research', 'python-callgraph-gaps traceweave-harness'],
].map(([f, r]) => [f, r.split(' ')])

const mine = (await gh('repo', 'list', '--limit', '200', '--visibility', 'public', '--json', 'nameWithOwner', '--jq', '.[].nameWithOwner')).split('\n')
const lists = await Promise.all([...mine, 'IAteNoodles/MedAssist'].map(async r => {
  const out = await gh('api', '--paginate', `repos/${r}/commits?author=sankalp-happy&per_page=100`, '--jq', '.[]|select(.parents|length<2)|.commit.author.date').catch(() => '')
  return [...new Set(out.split('\n').filter(Boolean))].map(d => [r.split('/')[1], d.slice(0, 10)])
}))
const day = d => Math.round((Date.parse(d) - Date.parse('2023-07-01')) / 864e5)
const repos = FIELDS.flatMap(([, r], f) => r.map(n => [n, f])), index = new Map(repos.map(([n], i) => [n, i]))
const rows = lists.flat().sort((a, b) => a[1] < b[1] ? -1 : 1)
const lost = rows.find(([n]) => !index.has(n))
if (lost) throw new Error(`give "${lost[0]}" a field in studio/commits.mjs`)
console.log('var DATA = ' + JSON.stringify({ to: new Date().toISOString().slice(0, 10), repos, commits: rows.map(([n, d]) => [day(d), index.get(n)]) }).replaceAll('"', "'") + ';')
