// Reads the LeetCode and GeeksforGeeks links in js/data.js, fetches the
// problems-solved count from each public profile, and saves them to js/stats.js.
// The website reads js/stats.js and shows those numbers instead of the ones in data.js.
//
// Runs automatically every day at 9:30 AM IST (see .github/workflows/update-stats.yml).
// If a site can't be reached, the previous number is kept.
//
// Run by hand:  node scripts/update-stats.mjs

import { readFile, writeFile } from 'node:fs/promises'

const DATA = new URL('../js/data.js', import.meta.url)
const OUT = new URL('../js/stats.js', import.meta.url)
const UA = 'Mozilla/5.0 (compatible; portfolio-stats-updater)'

async function get(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'User-Agent': UA, ...(options.headers || {}) },
    signal: AbortSignal.timeout(20000),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res
}

async function leetcode(user) {
  try {
    const query = `query ($u: String!) {
      matchedUser(username: $u) { submitStatsGlobal { acSubmissionNum { difficulty count } } }
    }`
    const res = await get('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
      body: JSON.stringify({ query, variables: { u: user } }),
    })
    const json = await res.json()
    const all = json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === 'All')
    if (all && Number.isInteger(all.count)) return all.count
  } catch (e) {
    console.warn(`  leetcode graphql failed (${e.message}), trying backup`)
  }
  const res = await get(`https://leetcode-stats-api.herokuapp.com/${user}`)
  const json = await res.json()
  if (json.status !== 'success' || !Number.isInteger(json.totalSolved)) throw new Error('unexpected response')
  return json.totalSolved
}

async function gfg(user) {
  try {
    const res = await get(`https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=${user}`)
    const json = await res.json()
    const n = Number(json?.data?.total_problems_solved)
    if (Number.isInteger(n)) return n
  } catch (e) {
    console.warn(`  gfg api failed (${e.message}), trying profile page`)
  }
  const res = await get(`https://www.geeksforgeeks.org/profile/${user}`)
  const html = await res.text()
  const m = html.match(/total_problems_solved\\?"?\s*[:=]\s*\\?"?(\d+)/i)
  if (!m) throw new Error('number not found on page')
  return Number(m[1])
}

// Read the "solved" list out of js/data.js
const window = {}
new Function('window', await readFile(DATA, 'utf8'))(window)
const solved = window.PORTFOLIO_DATA?.solved || []

// Previous numbers (kept if a site fails)
let stats = {}
try {
  const old = await readFile(OUT, 'utf8')
  stats = JSON.parse(old.slice(old.indexOf('{'), old.lastIndexOf('}') + 1)).counts || {}
} catch {
  /* first run */
}

let changed = false
for (const s of solved) {
  const url = String(s.url || '')
  let fn, user
  if (/leetcode\.com/i.test(url)) {
    fn = leetcode
    user = url.match(/leetcode\.com\/(?:u\/)?([^/?#]+)/i)?.[1]
  } else if (/geeksforgeeks\.org/i.test(url)) {
    fn = gfg
    user = url.match(/geeksforgeeks\.org\/(?:profile|user)\/([^/?#]+)/i)?.[1]
  }
  if (!fn || !user) {
    console.warn(`${s.site}: not a LeetCode/GFG link, skipped`)
    continue
  }
  try {
    const n = await fn(user)
    console.log(`${s.site} (${user}): ${n}`)
    if (stats[s.site] !== n) changed = true
    stats[s.site] = n
  } catch (e) {
    console.warn(`${s.site} (${user}): could not update (${e.message}), keeping ${stats[s.site] ?? 'data.js value'}`)
  }
}

// Always write the file (even if the numbers are the same) so each run leaves a fresh timestamp.
// That makes every run visible in the repo and keeps the repo "active", so GitHub never switches
// the daily schedule off after 60 quiet days.
const out = { counts: stats, updated: new Date().toISOString().slice(0, 19) + 'Z' }
await writeFile(
  OUT,
  '/* Written automatically by scripts/update-stats.mjs. Do not edit. */\nwindow.PORTFOLIO_STATS = ' +
    JSON.stringify(out, null, 2) + ';\n'
)
console.log(changed ? 'Counts changed: js/stats.js updated' : 'Counts unchanged: timestamp refreshed')
