// Vercel serverless function: POST /api/chat
// Keeps your Groq key on the server (it is never sent to the browser).
import { buildSystemPrompt } from '../src/data/knowledge.js'

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST')
        return res.status(405).json({ error: 'Method not allowed' })
    }

    const key = process.env.GROQ_API_KEY
    if (!key) return res.status(500).json({ error: 'GROQ_API_KEY is not set on the server' })

    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : []
    const messages = incoming
        .filter(m => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'))
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }))
    if (!messages.length) return res.status(400).json({ error: 'No messages provided' })

    try {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [{ role: 'system', content: buildSystemPrompt() }, ...messages],
                max_tokens: 500,
                temperature: 0.7,
            }),
        })
        const data = await r.json()
        if (r.status === 429) return res.status(429).json({ error: "I'm getting a lot of questions right now — please try again in a few minutes, or email Pratik directly at pratiksingh9373070570@gmail.com." })
        if (!r.ok) return res.status(502).json({ error: data?.error?.message || 'Groq request failed' })
        return res.status(200).json({ reply: data.choices?.[0]?.message?.content || '' })
    } catch {
        return res.status(502).json({ error: 'Could not reach Groq' })
    }
}