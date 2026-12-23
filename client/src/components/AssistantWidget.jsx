import { useState } from 'react';
import { Bot, X, Send, Sparkles, MessageCircle, LoaderCircle } from 'lucide-react';
import api from '../api';

const starter = 'Hello! I’m UCMS AI. I can help you understand the complaint process, write a clear complaint, or suggest next steps. What would you like help with?';
export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: starter }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const send = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next); setInput(''); setBusy(true);
    try {
      const { data } = await api.post('/assistant/chat', { messages: next.slice(-10).map(({ role, content }) => ({ role, content })) });
      setMessages(current => [...current, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      const message = error.response?.data?.message || 'The assistant could not respond. Please try again.';
      setMessages(current => [...current, { role: 'assistant', content: message }]);
    } finally { setBusy(false); }
  };
  return <>
    <button className="ai-launcher" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}>
      {open ? <X size={21}/> : <><MessageCircle size={20}/><span>Ask AI</span><i><Sparkles size={11}/></i></>}
    </button>
    {open && <section className="ai-panel" aria-label="UCMS AI assistant">
      <header className="ai-head"><div className="ai-avatar"><Bot size={21}/></div><div><b>UCMS AI</b><span><i/> University support assistant</span></div><button onClick={() => setOpen(false)} aria-label="Close"><X size={18}/></button></header>
      <div className="ai-messages">{messages.map((m, i) => <div key={i} className={`ai-message ${m.role}`}>{m.content}</div>)}{busy && <div className="ai-message assistant ai-thinking"><LoaderCircle size={14}/> Thinking…</div>}</div>
      <form className="ai-compose" onSubmit={send}><input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about complaints…" aria-label="Message UCMS AI"/><button disabled={busy || !input.trim()} aria-label="Send message"><Send size={17}/></button></form>
      <div className="ai-note">AI responses can make mistakes. Do not share passwords or sensitive information.</div>
    </section>}
  </>;
}
