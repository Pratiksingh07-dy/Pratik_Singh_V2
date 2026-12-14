// Vercel serverless function: GET /api/leetcode
// Fetches your LeetCode stats server-side (no CORS problem) and caches them
// for 10 minutes so the site stays fast. Update USERNAME if it ever changes.
const USERNAME = 'pratiksingh07'

const QUERY = `
query userProfile($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    username
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    badges { id name displayName icon creationDate }
    userCalendar { streak totalActiveDays submissionCalendar }
  }
}`

const DAY = 86400

export default async function handler(req, res) {
    try {
        const r = await fetch('https://leetcode.com/graphql', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com', 'User-Agent': 'Mozilla/5.0' },
            body: JSON.stringify({ query: QUERY, variables: { username: USERNAME } }),
        })
        if (!r.ok) throw new Error(`LeetCode responded with ${r.status}`)
        const { data } = await r.json()
        const user = data?.matchedUser
        if (!user) throw new Error('LeetCode user not found')

        const pick = (list, name) => list?.find(x => x.difficulty === name)?.count ?? 0
        const solvedList = user.submitStatsGlobal?.acSubmissionNum
        const totalList = data.allQuestionsCount

        // submissionCalendar is a JSON string: { "unixDayStart": count, ... }
        let calendar = {}
        try { calendar = JSON.parse(user.userCalendar?.submissionCalendar || '{}') } catch { /* ignore */ }
        const days = Object.keys(calendar).map(Number).sort((a, b) => a - b)

        let maxStreak = 0, run = 0, prev = null
        for (const d of days) {
            run = prev !== null && d - prev === DAY ? run + 1 : 1
            maxStreak = Math.max(maxStreak, run)
            prev = d
        }

        const today = Math.floor(Date.now() / 1000 / DAY) * DAY
        const last20 = Array.from({ length: 20 }, (_, i) => calendar[String(today - (19 - i) * DAY)] || 0)
        const submissionsPastYear = Object.values(calendar).reduce((a, b) => a + Number(b), 0)

        const badges = (user.badges || [])
            .map(b => ({ name: b.displayName || b.name, icon: b.icon || null, date: b.creationDate || null }))
            .sort((a, b) => String(b.date).localeCompare(String(a.date)))

        res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=86400')
        return res.status(200).json({
            username: user.username,
            ranking: user.profile?.ranking ?? null,
            solved: { total: pick(solvedList, 'All'), easy: pick(solvedList, 'Easy'), medium: pick(solvedList, 'Medium'), hard: pick(solvedList, 'Hard') },
            totals: { total: pick(totalList, 'All'), easy: pick(totalList, 'Easy'), medium: pick(totalList, 'Medium'), hard: pick(totalList, 'Hard') },
            badges,
            streak: user.userCalendar?.streak ?? null,
            maxStreak,
            activeDays: user.userCalendar?.totalActiveDays ?? null,
            submissionsPastYear,
            last20,
            updatedAt: new Date().toISOString(),
        })
    } catch (e) {
        return res.status(502).json({ error: e.message })
    }
}