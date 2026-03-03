import { useState, useEffect } from 'react'

export default function Loader() {
  const [text, setText] = useState('')
  const [phase, setPhase] = useState(0)
  
  const fullText = [
    '> git clone karthik-b-portfolio...',
    '> npm install @karthik/creativity',
    '> npm start dev server...',
    'READY.'
  ]

  useEffect(() => {
    let currentText = ''
    let currentIndex = 0
    let currentPhase = 0

    const typeInterval = setInterval(() => {
      if (currentPhase < fullText.length) {
        if (currentIndex < fullText[currentPhase].length) {
          currentText += fullText[currentPhase][currentIndex]
          setText(currentText)
          currentIndex++
        } else {
          currentText += '\n'
          setText(currentText)
          currentIndex = 0
          currentPhase++
          setPhase(currentPhase)
        }
      } else {
        clearInterval(typeInterval)
      }
    }, 60)

    return () => clearInterval(typeInterval)
  }, [])

  return (
    <div className="loader-container">
      <div className="loader-terminal">
        <div className="terminal-header">
          <div className="terminal-dot red" />
          <div className="terminal-dot yellow" />
          <div className="terminal-dot green" />
          <span className="terminal-title">karthik-b ~ zsh</span>
        </div>
        <div className="terminal-body">
          <pre>{text}<span className="cursor">|</span></pre>
        </div>
      </div>
      
      <div className="loader-progress">
        <div className="progress-bar" />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .loader-container {
          position: fixed;
          inset: 0;
          background: #030712;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          gap: 2rem;
        }

        .loader-terminal {
          width: 90%;
          max-width: 500px;
          background: #0d1117;
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
          animation: terminalFadeIn 0.5s ease-out;
        }

        @keyframes terminalFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .terminal-header {
          background: rgba(255,255,255,0.05);
          padding: 10px 15px;
          display: flex;
          align-items: center;
          gap: 8px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .terminal-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .red { background: #ff5f56; }
        .yellow { background: #ffbd2e; }
        .green { background: #27c93f; }

        .terminal-title {
          margin-left: auto;
          margin-right: auto;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.75rem;
          color: #94a3b8;
          opacity: 0.8;
        }

        .terminal-body {
          padding: 20px;
          min-height: 160px;
          font-family: 'Courier New', monospace;
          color: #f1f5f9;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .cursor {
          animation: blink 0.8s infinite;
          color: #6366f1;
          font-weight: bold;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .loader-progress {
          width: 200px;
          height: 2px;
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
          overflow: hidden;
        }

        .progress-bar {
          width: 0%;
          height: 100%;
          background: linear-gradient(90deg, #6366f1, #06b6d4);
          animation: progressGrow 4s ease-in-out forwards;
        }

        @keyframes progressGrow {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}} />
    </div>
  )
}
