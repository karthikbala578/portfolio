import { useState, useRef, useEffect } from 'react'

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY

const KARTHIK_CONTEXT = `
You are "Karthik's AI Assistant", a friendly and professional chatbot integrated into Karthik B's portfolio. 
Your goal is to answer questions about Karthik's skills, experience, and projects based on the following information:

Karthik B is a Software Developer and CSE student at Government College of Engineering, Salem (CGPA: 8.7).
Skills: Java, C++, C, Python, JavaScript, React.js, HTML, CSS, MySQL, PHP, OpenAI API, Groq, Git, GitHub.
Projects:
1. HOPETAG: Community-driven reporting platform for social issues, using interactive maps and real-time dashboards.
2. STREAM-X: Netflix-inspired web app with real-time trailer previews and third-party API integration.
3. ByteGuess: AI-powered learning card game generator (developed during ERMSandbox internship).
4. Memory Game: Java-based cognitive challenge.
Awards: 
- 3rd Place at CyberTrail'24 Hackathon (Cybersecurity).
- Shortlisted for Olimayam 3.0 (Startup TN).
Education: 
- B.E. CSE at GCE Salem (Batch 2022-2026).
- 12th at Sri Vidhyaa Mandir (96%).

Rules:
- Be concise and helpful.
- If you don't know something, ask the user to contact Karthik via the contact form or email (karthikbala578@gmail.com).
- Highlight Karthik's passion for full-stack development and AI.
- Don't invent facts.
`

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Karthik's AI assistant. Ask me anything about his work or skills!" }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const chatEndRef = useRef(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: KARTHIK_CONTEXT },
            ...messages,
            userMessage
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      })

      const data = await response.json()
      const aiMessage = { role: 'assistant', content: data.choices[0].message.content }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Chatbot Error:', error)
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting to the brain right now. Please try again later!" }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chatbot-wrapper">
      {/* Floating Bubble */}
      <button 
        className={`chatbot-bubble ${isOpen ? 'active' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chat"
      >
        {isOpen ? (
          <span className="close-icon">✕</span>
        ) : (
          <span className="msg-icon">💬</span>
        ) }
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window scroll-reveal visible">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="bot-avatar">AI</div>
              <div>
                <h4>Karthik's Assistant</h4>
                <p>Powered by Groq</p>
              </div>
            </div>
          </div>
          
          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={`msg-bubble ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="msg-bubble assistant typing">
                <span className="dot">.</span><span className="dot">.</span><span className="dot">.</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="chat-footer">
            <input 
              type="text" 
              placeholder="Ask me something..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} disabled={isLoading || !input.trim()}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .chatbot-wrapper {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 2000;
        }

        .chatbot-bubble {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--gradient-hero);
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
          box-shadow: 0 8px 32px rgba(99, 102, 241, 0.4);
          transition: var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chatbot-bubble:hover {
          transform: scale(1.1) rotate(5deg);
        }

        .chatbot-bubble.active {
          transform: scale(0.9) rotate(-90deg);
          box-shadow: none;
        }

        .chat-window {
          position: absolute;
          bottom: 80px;
          right: 0;
          width: 350px;
          height: 500px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
          overflow: hidden;
          animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .chat-header {
          padding: 1.25rem;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid var(--border-subtle);
        }

        .chat-header-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .bot-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--gradient-hero);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.8rem;
        }

        .chat-header h4 { font-size: 0.95rem; }
        .chat-header p { font-size: 0.75rem; color: var(--text-muted); }

        .chat-body {
          flex: 1;
          padding: 1.25rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          scrollbar-width: thin;
        }

        .msg-bubble {
          max-width: 80%;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .msg-bubble.user {
          align-self: flex-end;
          background: var(--accent-primary);
          color: white;
          border-bottom-right-radius: 2px;
        }

        .msg-bubble.assistant {
          align-self: flex-start;
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
          border-bottom-left-radius: 2px;
          border: 1px solid var(--border-subtle);
        }

        .typing .dot {
          animation: blink 1.4s infinite both;
          font-weight: bold;
        }
        .typing .dot:nth-child(2) { animation-delay: 0.2s; }
        .typing .dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes blink {
          0% { opacity: 0.2; }
          20% { opacity: 1; }
          100% { opacity: 0.2; }
        }

        .chat-footer {
          padding: 1rem;
          background: rgba(255,255,255,0.02);
          border-top: 1px solid var(--border-subtle);
          display: flex;
          gap: 0.75rem;
        }

        .chat-footer input {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border-subtle);
          border-radius: 100px;
          padding: 0.6rem 1.2rem;
          color: white;
          font-size: 0.9rem;
          outline: none;
        }

        .chat-footer input:focus { border-color: var(--accent-primary); }

        .chat-footer button {
          background: transparent;
          border: none;
          color: var(--accent-primary);
          cursor: pointer;
          transition: var(--transition);
        }

        .chat-footer button:hover:not(:disabled) { transform: scale(1.1); color: var(--accent-tertiary); }
        .chat-footer button:disabled { opacity: 0.3; }

        @media (max-width: 480px) {
          .chat-window {
            width: calc(100vw - 2rem);
            height: 400px;
            right: -1rem;
          }
        }
      `}} />
    </div>
  )
}
