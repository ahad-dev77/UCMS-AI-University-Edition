const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.post('/chat', protect, async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({ message: 'AI is not configured yet. Add your OpenAI API key as OPENAI_API_KEY in server/.env, then restart the server.' });
  const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
  const safeMessages = messages.filter(m => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string').slice(-10).map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== 'user') return res.status(400).json({ message: 'Please enter a message first.' });
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4o-mini', temperature: 0.4, max_tokens: 500, messages: [
        { role: 'system', content: `You are UCMS AI, a helpful university complaint portal assistant. The signed-in user's role is ${req.user.role}. Help with complaint writing, categories, tracking steps, and general portal guidance. Be concise, friendly, and clear. Never claim to access or change complaint records. Never ask for passwords, OTPs, or sensitive personal data. For urgent safety or medical emergencies, direct the user to appropriate university/emergency staff.` },
        ...safeMessages
      ] })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ message: data.error?.message || 'AI provider request failed. Check your API key and billing.' });
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ message: 'AI returned an empty response. Please try again.' });
    return res.json({ reply });
  } catch (error) {
    return res.status(502).json({ message: 'Could not reach the AI service. Check your internet connection and try again.' });
  }
});
module.exports = router;
