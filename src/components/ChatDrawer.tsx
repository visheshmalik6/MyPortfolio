import React, { useState, useRef, useEffect } from 'react';
import { useIde } from '../context/IdeContext';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface Intent {
  name: string;
  triggers: string[];
  response: string;
}

const intents: Intent[] = [
  {
    name: 'Greeting',
    triggers: ['hi', 'hello', 'hey', 'greetings'],
    response:
      "Hello! I am Vishesh Malik's portfolio assistant.\n\nAsk me about Stream Clips, DevLog, Faceless Shorts, The Salt Cafe prototype, tech stack, or contact info."
  },
  {
    name: 'About',
    triggers: ['who', 'about', 'bio', 'vishesh', 'yourself'],
    response:
      "Vishesh Malik is a Software Developer and Computer Science undergraduate (B.Tech, 2027) at IIMT University.\n\nHe specializes in full-stack web platforms (Next.js, React.js, TypeScript, PostgreSQL) and local-first Python media automation pipelines."
  },
  {
    name: 'Stream Clips',
    triggers: ['stream clips', 'stream', 'clipper', 'livestream', 'yunet', 'spike'],
    response:
      "Stream Clips is an automated livestream clipper & multi-platform publisher.\n\n" +
      "• Pipeline using faster-whisper, audio/chat spike detection, and OpenCV YuNet to convert livestreams (YouTube, Twitch, Kick) into captioned 9:16 shorts at -14 LUFS.\n" +
      "• Multi-threaded Python dashboard (ThreadingHTTPServer) with HTTP 206 Range seeking, atomic JSON storage with .bak rollbacks, and 28 test functions.\n" +
      "• YouTube Data API v3 (OAuth 2.0, 1 MB resumable chunks) and Meta Graph API v22.0 (Instagram Reels) integrations.\n" +
      "GitHub: https://github.com/visheshmalik6/Stream-Clipper"
  },
  {
    name: 'DevLog',
    triggers: ['devlog', 'social platform', 'backend', 'devlog backend'],
    response:
      "DevLog is a full-stack developer social platform.\n\n" +
      "• Built with Next.js App Router and Prisma, modeling 8 PostgreSQL tables including follow graphs, likes, and self-referential nested comments.\n" +
      "• 18 REST API handlers across 13 route files for feeds, search, social actions, and authentication (NextAuth Google OAuth, credentials, and JWT mobile login).\n" +
      "• GitHub REST API integration to showcase developer repositories and trending projects.\n" +
      "Live: https://devlog-sand.vercel.app/\n" +
      "GitHub: https://github.com/visheshmalik6/devlog"
  },
  {
    name: 'Faceless Shorts',
    triggers: ['faceless', 'faceless shorts', 'synthesis', 'kokoro', 'canvas'],
    response:
      "Faceless Shorts is a local-first video synthesis engine.\n\n" +
      "• Combines Ollama/template scripting, 2 TTS engines (Kokoro ONNX, Edge-TTS), and faster-whisper word-level alignment with zero cloud API costs.\n" +
      "• HTML5 2D Canvas engine with GeoJSON map projections, 0.5s loop crossfades, and NumPy/SciPy procedural audio.\n" +
      "• PowerShell CLI orchestrating headless Chromium capture and NVIDIA NVENC encoding of 1080x1920 videos at 60 fps.\n" +
      "GitHub: https://github.com/visheshmalik6/faceless-shorts"
  },
  {
    name: 'The Salt Cafe',
    triggers: ['salt cafe', 'salt', 'restaurant', 'hospitality', 'prototype'],
    response:
      "The Salt Cafe is an independent React.js web prototype built for stakeholder evaluation.\n\n" +
      "• Built for a restaurant brand covering 3 city locations, featuring modular menu layouts, table booking/inquiry flows, and mobile-first navigation.\n" +
      "• Optimized asset loading, component reusability, and cross-browser rendering, deployed on Vercel CI/CD.\n" +
      "Live Prototype: https://salt-cafe-react.vercel.app/\n" +
      "Repo: https://github.com/visheshmalik6/salt-cafe-react"
  },
  {
    name: 'Projects',
    triggers: ['projects', 'work', 'portfolio', 'flagship'],
    response:
      "Flagship Engineering Projects:\n" +
      "1. Stream Clips: Automated Livestream Clipper & Multi-Platform Publisher (Python, FFmpeg, OpenCV, faster-whisper)\n" +
      "2. DevLog: Full-Stack Developer Social Platform (Next.js, TypeScript, PostgreSQL, Prisma)\n" +
      "3. Faceless Shorts: Local-First Video Synthesis Engine (Python, Canvas, FFmpeg, PowerShell)\n\n" +
      "You can inspect full documentation at /projects/:slug."
  },
  {
    name: 'Experience',
    triggers: ['experience', 'work history', 'freelance', 'contract', 'leadership', 'avishkar'],
    response:
      "Experience & Leadership:\n" +
      "• Frontend Developer (Freelance / Independent Build) (2026 – Present, Hybrid): Designed and built responsive React.js web prototype for The Salt Cafe for stakeholder evaluation.\n" +
      "• Vice President — Innovation Club (Avishkar Club), IIMT University (2025 – June 2026): Authored hackathon problem statements, technical rubrics, and mentored students in full-stack web development, DSA, and IoT."
  },
  {
    name: 'Skills',
    triggers: ['skills', 'stack', 'technologies', 'tech', 'languages'],
    response:
      "Technical Matrix:\n" +
      "• Languages: Java, Python, C, C++, JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3\n" +
      "• Frameworks & Libraries: React.js, Next.js, Tailwind CSS, NextAuth, Prisma, Firebase, OpenCV, NumPy, SciPy, faster-whisper\n" +
      "• Tools & Databases: Git, GitHub, PostgreSQL, MySQL, FFmpeg, PowerShell, Vercel, Oracle Cloud (OCI), Figma\n" +
      "• Fundamentals: DSA, OOP, DBMS, REST APIs, OAuth 2.0, JWT, Unit Testing"
  },
  {
    name: 'Certifications',
    triggers: ['certifications', 'certificates', 'credentials', 'oracle', 'mckinsey'],
    response:
      "Certifications:\n" +
      "• Forward Program — McKinsey & Company\n" +
      "• OCI Foundations Associate — Oracle\n" +
      "• Face Recognition Application Development — GUVI"
  },
  {
    name: 'Contact & Resume',
    triggers: ['contact', 'email', 'phone', 'resume', 'pdf', 'hire', 'reach'],
    response:
      "Contact & Credentials:\n" +
      "• Email: visheshmalik.dev@gmail.com\n" +
      "• GitHub: https://github.com/visheshmalik6\n" +
      "• LinkedIn: https://www.linkedin.com/in/vishesh-malik6/\n" +
      "• Resume: Download cleanly from /Vishesh_Malik_SDE.pdf"
  }
];

export const ChatDrawer: React.FC = () => {
  const { chatOpen, setChatOpen } = useIde();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hello! I am Vishesh Malik's portfolio assistant. Ask me about Stream Clips, DevLog, Faceless Shorts, The Salt Cafe prototype, tech stack, or contact info."
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickChips = [
    'Stream Clips architecture',
    'DevLog backend',
    'Faceless Shorts',
    'The Salt Cafe prototype',
    'Contact & Resume'
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const normalize = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const getResponse = (raw: string): string => {
    const clean = normalize(raw);
    for (const item of intents) {
      for (const t of item.triggers) {
        const pattern = new RegExp(`\\b${t}\\b`, 'i');
        if (pattern.test(clean)) {
          return item.response;
        }
      }
    }
    return (
      "I do not have specific data on that topic.\n\n" +
      "Try asking about:\n" +
      "• Stream Clips\n• DevLog\n• Faceless Shorts\n• The Salt Cafe\n• Skills\n• Experience\n• Contact & Resume"
    );
  };

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg: Message = {
      id: String(Date.now()),
      sender: 'user',
      text
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    setTimeout(() => {
      const botReplyText = getResponse(text);
      const botMsg: Message = {
        id: String(Date.now() + 1),
        sender: 'bot',
        text: botReplyText
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 200);
  };

  return (
    <>
      <button
        type="button"
        className="chatbot-trigger-btn"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label="Ask AI about Vishesh"
      >
        <span className="chatbot-trigger-dot"></span>
        <span className="chatbot-trigger-text">Ask AI about Vishesh</span>
      </button>

      {chatOpen && (
        <aside className="chatbot-drawer" aria-label="Ask AI Drawer">
          <div className="chatbot-drawer-header">
            <div className="chatbot-drawer-title">
              <span className="chatbot-trigger-dot"></span>
              <span>Ask AI about Vishesh</span>
            </div>
            <button
              type="button"
              className="chatbot-close-btn"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
            >
              &times;
            </button>
          </div>

          <div className="chatbot-quick-chips">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chatbot-chip-btn"
                onClick={() => handleSend(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="chatbot-messages-body">
            {messages.map((m) => (
              <div key={m.id} className={`chatbot-message ${m.sender}`}>
                <div className="chatbot-message-text">{m.text}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-drawer-footer">
            <div className="chatbot-input-group">
              <input
                type="text"
                className="chatbot-input-field"
                placeholder="Ask about skills, projects..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <button
                type="button"
                className="chatbot-send-btn"
                onClick={() => handleSend()}
              >
                Send
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
