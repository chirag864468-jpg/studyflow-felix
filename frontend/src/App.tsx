import { FormEvent, useEffect, useRef, useState } from "react";
import { Activity, Bot, Cpu, Database, LockKeyhole, MessageSquare, Mic, Plus, Send, ShieldCheck, Sparkles, Wifi, Trash2, User } from "lucide-react";
import Sidebar from "./components/Sidebar";
import StatusCard from "./components/StatusCard";
import { clearChatHistory, getChatHistory, getHealth, sendChatMessage, type ChatMessage } from "./lib/api";

export default function App() {
  const [apiStatus, setApiStatus] = useState("Checking");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getHealth().then(() => setApiStatus("Connected")).catch(() => setApiStatus("Offline"));
    getChatHistory().then((result) => setMessages(result.messages)).catch(() => setChatError("Backend se connect nahi ho paaya. Check karo ki server running hai."));
  }, []);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, sending]);

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = message.trim();
    if (!content || sending) return;
    setSending(true); setChatError(""); setMessage("");
    try {
      const added = await sendChatMessage(content);
      setMessages((current) => [...current, ...added]);
    } catch (error) {
      setMessage(content);
      setChatError(error instanceof Error ? error.message : "Something went wrong.");
    } finally { setSending(false); }
  }

  async function handleClear() {
    if (!window.confirm("Kya tum chat history clear karna chahte ho?")) return;
    try { await clearChatHistory(); setMessages([]); setChatError(""); }
    catch { setChatError("Chat history clear nahi ho paayi."); }
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">FELIX <span>/</span> Overview</div><a href="/studyflow" style={{color:"inherit",textDecoration:"none",border:"1px solid #34405a",borderRadius:10,padding:"8px 12px",fontSize:12}}>Open StudyFlow ↗</a>
          <div className="topbar-right"><span className="secure-label"><LockKeyhole size={13} /> LOCAL WORKSPACE</span><div className="avatar">F</div></div>
        </header>

        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> SYSTEM INITIALIZED</div>
            <h1>Your intelligence,<br /><span>amplified.</span></h1>
            <p className="welcome-copy">A single workspace for thinking, creating, and getting things done.</p>
          </div>
          <div className="core-orb-wrap" aria-label="FELIX core visual">
            <div className="orb-ring ring-one" /><div className="orb-ring ring-two" />
            <div className="core-orb"><Sparkles size={30} /></div>
            <span className="orb-caption">FELIX CORE <i>•</i> LOCAL MODE</span>
          </div>
        </section>

        <section className="status-grid">
          <StatusCard icon={Cpu} label="AI CORE" value="Local assistant" detail="No API · No billing" />
          <StatusCard icon={Database} label="MEMORY" value="Local storage" detail="Chat + saved notes" />
          <StatusCard icon={Wifi} label="API STATUS" value={apiStatus} detail="Local backend · Port 4000" />
          <StatusCard icon={ShieldCheck} label="SECURITY" value="Protected" detail="No external AI connection" />
        </section>

        <section className="section-heading">
          <div><div className="eyebrow">YOUR WORKSPACE</div><h2>Command center</h2></div>
          <span className="local-badge">100% LOCAL · FREE</span>
        </section>

        <section className="workspace-grid">
          <article className="assistant-panel">
            <div className="panel-top">
              <div className="panel-icon"><Bot size={19} /></div>
              <div><h3>Talk to FELIX</h3><p>Offline assistant · Conversation saved on this device</p></div>
              <span className="coming-pill active-pill">LOCAL AI</span>
              <button type="button" className="clear-chat" onClick={handleClear} title="Clear chat history" aria-label="Clear chat history"><Trash2 size={15} /></button>
            </div>
            <div className="chat-window" aria-live="polite">
              {messages.length === 0 ? <div className="empty-chat">
                <div className="empty-chat-icon"><MessageSquare size={22} /></div>
                <strong>Hey, I’m FELIX.</strong>
                <p>Your local assistant is ready. Start with “hello” or type “help” to see what I can do.</p>
              </div> : messages.map((item) => <div className={`chat-message ${item.role}`} key={item.id}>
                <div className="message-avatar">{item.role === "assistant" ? <Bot size={15} /> : <User size={15} />}</div>
                <div className="message-body"><span className="message-author">{item.role === "assistant" ? "FELIX" : "YOU"}</span><p>{item.content}</p><time>{new Date(item.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</time></div>
              </div>)}
              {sending && <div className="typing-indicator"><span /><span /><span /> FELIX is thinking locally…</div>}
              <div ref={chatEndRef} />
            </div>
            {chatError && <p className="chat-error">{chatError}</p>}
            <form className="composer" onSubmit={handleSend}>
              <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Message FELIX… (try /remember a note)" maxLength={4000} aria-label="Message FELIX" disabled={sending || apiStatus === "Offline"} />
              <button type="button" className="icon-button" disabled title="Voice input will be added in a later phase" aria-label="Voice input"><Mic size={17} /></button>
              <button type="submit" className="send-button" disabled={!message.trim() || sending || apiStatus === "Offline"} aria-label="Send message"><Send size={16} /></button>
            </form>
            <div className="chat-footnote">Local rule-based mode · No external API calls · Notes are stored in backend/data</div>
          </article>

          <article className="quick-panel">
            <div className="panel-title-row"><div><div className="eyebrow">SYSTEM MODULES</div><h3>Build roadmap</h3></div><button className="plus-button" type="button" aria-label="Add module" disabled><Plus size={17} /></button></div>
            <div className="module-list">
              <div className="module-row done"><div className="module-symbol"><Activity size={17} /></div><div><b>Foundation</b><span>Project structure and interface</span></div><span className="module-state">READY</span></div>
              <div className="module-row done"><div className="module-symbol"><Sparkles size={17} /></div><div><b>Local assistant</b><span>Chat, history and saved notes</span></div><span className="module-state">READY</span></div>
              <div className="module-row"><div className="module-symbol"><Mic size={17} /></div><div><b>Voice interface</b><span>Speech input and responses</span></div><span className="module-state planned">PLANNED</span></div>
              <div className="module-row"><div className="module-symbol"><Cpu size={17} /></div><div><b>Laptop companion</b><span>Secure, approved local actions</span></div><span className="module-state planned">PLANNED</span></div>
            </div>
            <div className="memory-help"><b>Local memory commands</b><p><code>/remember [note]</code> saves a note.</p><p><code>/memory</code> shows saved notes.</p><p><code>/clear-memory</code> clears saved notes.</p></div>
          </article>
        </section>

        <footer className="footer"><span>FELIX FOUNDATION <b>V2.0.0</b></span><span>BUILT FOR A MORE CAPABLE TOMORROW <i>✦</i></span></footer>
      </main>
    </div>
  );
}
