import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin } from 'lucide-react';
import { useIde } from '../context/IdeContext';

export const HomePage: React.FC = () => {
  const { setActiveSection, setCursorPosition } = useIde();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const [cardViews, setCardViews] = useState<Record<string, 'overview' | 'specs'>>({
    'stream-clips': 'overview',
    'devlog': 'overview',
    'faceless-shorts': 'overview'
  });
  const [inspectorTab, setInspectorTab] = useState<'profile' | 'focus' | 'quick-run'>('profile');
  const [terminalCommand, setTerminalCommand] = useState<string>('whoami');

  const terminalOutputs: Record<string, string> = {
    'whoami': "vishesh-malik (uid=1000, gid=1000)\nRole: Software Developer / Systems Automation\nEducation: B.Tech CSE '27, IIMT University\nStatus: Available for SDE & Full-Stack roles",
    'ls ./projects': "drwxr-xr-x  stream-clips     [Livestream Clipper & Publisher (Python, OpenCV, Whisper)]\ndrwxr-xr-x  devlog           [Developer Social Platform (Next.js, Prisma, PostgreSQL)]\ndrwxr-xr-x  faceless-shorts  [Local-First Video Synthesis (Canvas, NVENC, 60fps)]",
    'cat ./contact.txt': "Email:    visheshmalik.dev@gmail.com\nGitHub:   https://github.com/visheshmalik6\nLinkedIn: https://www.linkedin.com/in/vishesh-malik6/\nLocation: East Delhi / Greater Noida, India",
    'open --resume': 'Serving /Vishesh_Malik_SDE.pdf [HTTP 200 OK]\nContent-Type: application/pdf (122.9 KB)\nAction: Click "Download Resume" in Left Column to save.'
  };

  useEffect(() => {
    const sectionIds = ['readme', 'projects', 'experience', 'stack', 'contact'];
    const sectionLineMap: Record<string, string> = {
      readme: 'Ln 1, Col 1',
      projects: 'Ln 28, Col 1',
      experience: 'Ln 74, Col 1',
      stack: 'Ln 106, Col 1',
      contact: 'Ln 132, Col 1'
    };

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveSection('readme');
        setCursorPosition('Ln 1, Col 1');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActiveSection('readme');
          setCursorPosition('Ln 1, Col 1');
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            if (sectionLineMap[id]) {
              setCursorPosition(sectionLineMap[id]);
            }
          }
        });
      },
      { root: null, rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [setActiveSection, setCursorPosition]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('visheshmalik.dev@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyRepo = (repoUrl: string, id: string) => {
    navigator.clipboard?.writeText(repoUrl);
    setCopiedRepo(id);
    setTimeout(() => setCopiedRepo(null), 2000);
  };

  const toggleCardView = (id: string, view: 'overview' | 'specs') => {
    setCardViews((prev) => ({ ...prev, [id]: view }));
  };

  return (
    <div className="page-container">
      <section
        id="readme"
        className="hero-box hero-split-layout"
        onMouseEnter={() => setCursorPosition('Ln 1, Col 1')}
      >
        <div className="hero-left">
          <div className="status-pill">
            <span className="status-dot-green"></span>
            <span>Available for SDE &amp; Full-Stack Roles — B.Tech CSE '27</span>
          </div>
          <h1 className="hero-title">Vishesh Malik</h1>
          <p className="hero-subheadline">
            Software Developer building full-stack web platforms and local-first Python media-automation pipelines.
          </p>
          <p className="hero-bio">
            Computer Science undergraduate at IIMT University (2023 – 2027) with hands-on experience in Next.js, React.js, TypeScript, PostgreSQL, and Python backend automation. Built REST APIs, relational schemas, OAuth 2.0 flows, and hardware-accelerated video workflows.
          </p>
          <div className="hero-actions">
            <a
              href="/Vishesh_Malik_SDE.pdf"
              download="Vishesh_Malik_SDE.pdf"
              className="btn-primary-cta"
            >
              Download Resume
            </a>
            <a
              href="https://github.com/visheshmalik6"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github size={14} className="btn-icon" />
              <span>GitHub ↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vishesh-malik6/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Linkedin size={14} className="btn-icon" />
              <span>LinkedIn ↗</span>
            </a>
            <button
              type="button"
              className="btn-ghost"
              onClick={handleCopyEmail}
            >
              <Mail size={14} className="btn-icon" />
              <span>{copiedEmail ? 'Copied ✓' : 'Copy Email'}</span>
            </button>
          </div>
          <div className="hero-stats-strip">
            <div className="hero-stat-item">
              <span className="hero-stat-val">3</span>
              <span className="hero-stat-lbl">Core Engineering Systems</span>
            </div>
            <div className="hero-stat-sep"></div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">18</span>
              <span className="hero-stat-lbl">REST API Handlers &amp; 8 SQL Tables</span>
            </div>
            <div className="hero-stat-sep"></div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">60 fps</span>
              <span className="hero-stat-lbl">NVENC Video Pipelines</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-inspector-card">
            <div className="inspector-header">
              <div className="inspector-tabs" role="tablist">
                <button
                  type="button"
                  className={`inspector-tab-btn ${inspectorTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setInspectorTab('profile')}
                >
                  <span className="tab-indicator json">&#123;&#125;</span>
                  <span>profile.json</span>
                </button>
                <button
                  type="button"
                  className={`inspector-tab-btn ${inspectorTab === 'focus' ? 'active' : ''}`}
                  onClick={() => setInspectorTab('focus')}
                >
                  <span className="tab-indicator md">M↓</span>
                  <span>focus.md</span>
                </button>
                <button
                  type="button"
                  className={`inspector-tab-btn ${inspectorTab === 'quick-run' ? 'active' : ''}`}
                  onClick={() => setInspectorTab('quick-run')}
                >
                  <span className="tab-indicator sh">&gt;_</span>
                  <span>quick-run.sh</span>
                </button>
              </div>
            </div>

            <div className="inspector-body">
              {inspectorTab === 'profile' && (
                <div className="inspector-json">
                  <div className="json-line"><span className="json-brace">&#123;</span></div>
                  <div className="json-line json-indent">
                    <span className="json-key">"name"</span><span className="json-punct">: </span><span className="json-str">"Vishesh Malik"</span><span className="json-punct">,</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-key">"degree"</span><span className="json-punct">: </span><span className="json-str">"B.Tech CSE (2023 - 2027)"</span><span className="json-punct">,</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-key">"university"</span><span className="json-punct">: </span><span className="json-str">"IIMT University, Greater Noida"</span><span className="json-punct">,</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-key">"location"</span><span className="json-punct">: </span><span className="json-str">"East Delhi / Greater Noida, India"</span><span className="json-punct">,</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-key">"primary_stack"</span><span className="json-punct">: [</span>
                  </div>
                  <div className="json-line json-indent-2">
                    <span className="json-str">"Next.js"</span><span className="json-punct">, </span>
                    <span className="json-str">"React"</span><span className="json-punct">, </span>
                    <span className="json-str">"TypeScript"</span><span className="json-punct">, </span>
                    <span className="json-str">"PostgreSQL"</span><span className="json-punct">, </span>
                    <span className="json-str">"Python"</span><span className="json-punct">, </span>
                    <span className="json-str">"FFmpeg"</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-punct">],</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-key">"leadership"</span><span className="json-punct">: </span><span className="json-str">"Vice President, Innovation Club"</span><span className="json-punct">,</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-key">"certifications"</span><span className="json-punct">: [</span>
                  </div>
                  <div className="json-line json-indent-2">
                    <span className="json-str">"McKinsey Forward"</span><span className="json-punct">, </span>
                    <span className="json-str">"Oracle OCI Foundations"</span><span className="json-punct">, </span>
                    <span className="json-str">"GUVI Face Recognition"</span>
                  </div>
                  <div className="json-line json-indent">
                    <span className="json-punct">]</span>
                  </div>
                  <div className="json-line"><span className="json-brace">&#125;</span></div>
                </div>
              )}

              {inspectorTab === 'focus' && (
                <div className="inspector-markdown">
                  <div className="focus-section">
                    <div className="focus-header">
                      <span className="focus-dot"></span>
                      <span className="focus-title">Full-Stack Web</span>
                    </div>
                    <p className="focus-desc">Relational PostgreSQL modeling, Prisma ORM, NextAuth &amp; JWT auth.</p>
                    <div className="focus-link-row">
                      <Link to="/projects/devlog" className="focus-jump-link">Inspect devlog →</Link>
                    </div>
                  </div>

                  <div className="focus-section">
                    <div className="focus-header">
                      <span className="focus-dot"></span>
                      <span className="focus-title">Systems &amp; Media</span>
                    </div>
                    <p className="focus-desc">Local-first Python pipelines, OpenCV YuNet, Whisper alignment, NVENC 60fps.</p>
                    <div className="focus-link-row">
                      <Link to="/projects/stream-clips" className="focus-jump-link">Inspect stream-clips →</Link>
                      <span className="focus-link-sep">·</span>
                      <Link to="/projects/faceless-shorts" className="focus-jump-link">Inspect faceless-shorts →</Link>
                    </div>
                  </div>

                  <div className="focus-section">
                    <div className="focus-header">
                      <span className="focus-dot"></span>
                      <span className="focus-title">API &amp; Security</span>
                    </div>
                    <p className="focus-desc">Resumable chunked uploads, HTTP 206 streaming, CSRF/DNS-rebinding defenses.</p>
                    <div className="focus-link-row">
                      <Link to="/projects/stream-clips?file=ARCHITECTURE.md" className="focus-jump-link">Inspect ARCHITECTURE.md →</Link>
                    </div>
                  </div>
                </div>
              )}

              {inspectorTab === 'quick-run' && (
                <div className="inspector-terminal">
                  <div className="terminal-presets">
                    <span className="presets-label">RUN:</span>
                    <button
                      type="button"
                      className={`preset-cmd-btn ${terminalCommand === 'whoami' ? 'active' : ''}`}
                      onClick={() => setTerminalCommand('whoami')}
                    >
                      whoami
                    </button>
                    <button
                      type="button"
                      className={`preset-cmd-btn ${terminalCommand === 'ls ./projects' ? 'active' : ''}`}
                      onClick={() => setTerminalCommand('ls ./projects')}
                    >
                      ls ./projects
                    </button>
                    <button
                      type="button"
                      className={`preset-cmd-btn ${terminalCommand === 'cat ./contact.txt' ? 'active' : ''}`}
                      onClick={() => setTerminalCommand('cat ./contact.txt')}
                    >
                      cat ./contact.txt
                    </button>
                    <button
                      type="button"
                      className={`preset-cmd-btn ${terminalCommand === 'open --resume' ? 'active' : ''}`}
                      onClick={() => setTerminalCommand('open --resume')}
                    >
                      open --resume
                    </button>
                  </div>
                  <div className="terminal-screen">
                    <div className="terminal-prompt-line">
                      <span className="term-prompt">$</span>
                      <span className="term-command">{terminalCommand}</span>
                    </div>
                    <pre className="term-output">
                      {terminalOutputs[terminalCommand]}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            <div className="inspector-footer">
              <span>UTF-8 · Read-Only</span>
              <span>Press Ctrl+K for Command Palette</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="section-label">01 / SELECTED ENGINEERING WORK</div>
        <div className="work-grid-3col">
          <article
            className="work-card"
            onMouseEnter={() => setCursorPosition('Ln 32, Col 1')}
          >
            <div className="card-header-block">
              <div className="card-header-row1">
                <Link to="/projects/stream-clips" className="card-title-link">
                  <h2 className="card-title">STREAM CLIPS ↗</h2>
                </Link>
                <div className="card-external-links">
                  <a
                    href="https://github.com/visheshmalik6/Stream-Clipper"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
              <div className="card-header-row2">
                <div className="card-view-tabs" role="tablist">
                  <button
                    type="button"
                    className={`card-subtab ${cardViews['stream-clips'] === 'overview' ? 'active' : ''}`}
                    onClick={() => toggleCardView('stream-clips', 'overview')}
                  >
                    overview.md
                  </button>
                  <button
                    type="button"
                    className={`card-subtab ${cardViews['stream-clips'] === 'specs' ? 'active' : ''}`}
                    onClick={() => toggleCardView('stream-clips', 'specs')}
                  >
                    specs.json
                  </button>
                </div>
                <button
                  type="button"
                  className="copy-repo-btn"
                  onClick={() => handleCopyRepo('https://github.com/visheshmalik6/Stream-Clipper', 'stream-clips')}
                  title="Copy Repo URL"
                >
                  <span>⎘</span>
                  <span>{copiedRepo === 'stream-clips' ? 'Copied ✓' : 'Copy Repo'}</span>
                </button>
              </div>
            </div>

            {cardViews['stream-clips'] === 'overview' ? (
              <>
                <div className="card-subtitle">Automated Livestream Clipper &amp; Multi-Platform Publisher</div>
                <ul className="card-bullets">
                  <li className="card-bullet-item">Pipeline using <code>faster-whisper</code>, audio/chat spike detection, and OpenCV YuNet to convert livestreams from 3 platforms (YouTube, Twitch, Kick) into captioned 9:16 shorts mastered at -14 LUFS.</li>
                  <li className="card-bullet-item">Multi-threaded Python dashboard (<code>ThreadingHTTPServer</code>) with HTTP 206 Range video seeking, atomic JSON storage with <code>.bak</code> rollbacks, CSRF/DNS-rebinding defenses, and 28 test functions across 4 test modules.</li>
                  <li className="card-bullet-item">Integrated YouTube Data API v3 (OAuth 2.0, 1 MB resumable chunks, scheduled uploads) and Meta Graph API v22.0 for Instagram Reels via a temporary Cloudflare tunnel secured by a 32-byte token.</li>
                </ul>
                <div className="card-stack">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">FFmpeg</span>
                  <span className="tech-tag">OpenCV</span>
                  <span className="tech-tag">faster-whisper</span>
                  <span className="tech-tag">OAuth 2.0</span>
                </div>
                <Link to="/projects/stream-clips" className="project-details-btn">
                  Inspect Docs →
                </Link>
              </>
            ) : (
              <pre className="specs-pre"><code>{`{
  "architecture": "ThreadingHTTPServer + Range 206 streaming",
  "pipeline": "faster-whisper + audio spike detection + OpenCV YuNet",
  "mastering": "9:16 vertical shorts @ -14 LUFS",
  "storage": "Atomic JSON writes with .bak automated rollback",
  "security": "CSRF/DNS-rebinding defense + 32-byte tunnel token",
  "test_suite": "28 test functions across 4 test modules",
  "stack": ["Python", "FFmpeg", "OpenCV", "faster-whisper", "OAuth 2.0"]
}`}</code></pre>
            )}
          </article>

          <article
            className="work-card"
            onMouseEnter={() => setCursorPosition('Ln 46, Col 1')}
          >
            <div className="card-header-block">
              <div className="card-header-row1">
                <Link to="/projects/devlog" className="card-title-link">
                  <h2 className="card-title">DEVLOG ↗</h2>
                </Link>
                <div className="card-external-links">
                  <a
                    href="https://devlog-sand.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    Live ↗
                  </a>
                  <a
                    href="https://github.com/visheshmalik6/devlog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
              <div className="card-header-row2">
                <div className="card-view-tabs" role="tablist">
                  <button
                    type="button"
                    className={`card-subtab ${cardViews['devlog'] === 'overview' ? 'active' : ''}`}
                    onClick={() => toggleCardView('devlog', 'overview')}
                  >
                    overview.md
                  </button>
                  <button
                    type="button"
                    className={`card-subtab ${cardViews['devlog'] === 'specs' ? 'active' : ''}`}
                    onClick={() => toggleCardView('devlog', 'specs')}
                  >
                    specs.json
                  </button>
                </div>
                <button
                  type="button"
                  className="copy-repo-btn"
                  onClick={() => handleCopyRepo('https://github.com/visheshmalik6/devlog', 'devlog')}
                  title="Copy Repo URL"
                >
                  <span>⎘</span>
                  <span>{copiedRepo === 'devlog' ? 'Copied ✓' : 'Copy Repo'}</span>
                </button>
              </div>
            </div>

            {cardViews['devlog'] === 'overview' ? (
              <>
                <div className="card-subtitle">Developer Social Platform</div>
                <ul className="card-bullets">
                  <li className="card-bullet-item">Full-stack social platform built with Next.js App Router and Prisma, modeling 8 PostgreSQL tables including follow graphs, likes, public/private logs, and self-referential nested comments.</li>
                  <li className="card-bullet-item">Built 18 REST API handlers across 13 route files for feeds, search, social actions, and authentication using NextAuth (Google OAuth, credentials) and JWT-based mobile login.</li>
                  <li className="card-bullet-item">Integrated the GitHub REST API to showcase developer repositories and trending projects; deployed on Vercel.</li>
                </ul>
                <div className="card-stack">
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">Prisma</span>
                  <span className="tech-tag">Tailwind CSS</span>
                </div>
                <Link to="/projects/devlog" className="project-details-btn">
                  Inspect Docs →
                </Link>
              </>
            ) : (
              <pre className="specs-pre"><code>{`{
  "architecture": "Next.js App Router (13 route files)",
  "database": "PostgreSQL via Prisma ORM (8 relational models)",
  "schema": ["Follow graphs", "Logs", "Likes", "Nested comments"],
  "api_handlers": "18 REST endpoints with validation",
  "authentication": "NextAuth Google OAuth + JWT mobile tokens",
  "integrations": "GitHub REST API for repos and trending metrics",
  "stack": ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"]
}`}</code></pre>
            )}
          </article>

          <article
            className="work-card"
            onMouseEnter={() => setCursorPosition('Ln 58, Col 1')}
          >
            <div className="card-header-block">
              <div className="card-header-row1">
                <Link to="/projects/faceless-shorts" className="card-title-link">
                  <h2 className="card-title">FACELESS SHORTS ↗</h2>
                </Link>
                <div className="card-external-links">
                  <a
                    href="https://github.com/visheshmalik6/faceless-shorts"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
              <div className="card-header-row2">
                <div className="card-view-tabs" role="tablist">
                  <button
                    type="button"
                    className={`card-subtab ${cardViews['faceless-shorts'] === 'overview' ? 'active' : ''}`}
                    onClick={() => toggleCardView('faceless-shorts', 'overview')}
                  >
                    overview.md
                  </button>
                  <button
                    type="button"
                    className={`card-subtab ${cardViews['faceless-shorts'] === 'specs' ? 'active' : ''}`}
                    onClick={() => toggleCardView('faceless-shorts', 'specs')}
                  >
                    specs.json
                  </button>
                </div>
                <button
                  type="button"
                  className="copy-repo-btn"
                  onClick={() => handleCopyRepo('https://github.com/visheshmalik6/faceless-shorts', 'faceless-shorts')}
                  title="Copy Repo URL"
                >
                  <span>⎘</span>
                  <span>{copiedRepo === 'faceless-shorts' ? 'Copied ✓' : 'Copy Repo'}</span>
                </button>
              </div>
            </div>

            {cardViews['faceless-shorts'] === 'overview' ? (
              <>
                <div className="card-subtitle">Local-First Video Synthesis Engine</div>
                <ul className="card-bullets">
                  <li className="card-bullet-item">Local-first video pipeline combining Ollama/template scripting, 2 TTS engines (Kokoro ONNX, Edge-TTS), and <code>faster-whisper</code> word-level alignment with zero cloud API costs.</li>
                  <li className="card-bullet-item">HTML5 2D Canvas animation engine featuring equirectangular GeoJSON map projections, 0.5s loop crossfades, and NumPy/SciPy procedural sound effects.</li>
                  <li className="card-bullet-item">PowerShell CLI orchestrating headless Chromium frame capture and NVIDIA NVENC encoding of 1080x1920 videos at 60 fps.</li>
                </ul>
                <div className="card-stack">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">JavaScript</span>
                  <span className="tech-tag">HTML5 Canvas</span>
                  <span className="tech-tag">FFmpeg</span>
                  <span className="tech-tag">PowerShell</span>
                </div>
                <Link to="/projects/faceless-shorts" className="project-details-btn">
                  Inspect Docs →
                </Link>
              </>
            ) : (
              <pre className="specs-pre"><code>{`{
  "architecture": "Local-first synthesis (zero cloud API cost)",
  "scripting": "Ollama local LLM + structured templates",
  "voice_engines": ["Kokoro ONNX", "Edge-TTS"],
  "alignment": "faster-whisper word-level timestamp sync",
  "graphics": "HTML5 2D Canvas + GeoJSON projections + 0.5s loop crossfades",
  "audio_fx": "NumPy + SciPy procedural waveform synthesis",
  "rendering": "Headless Chromium + NVIDIA NVENC @ 1080x1920 60fps",
  "stack": ["Python", "JavaScript", "HTML5 Canvas", "FFmpeg", "PowerShell"]
}`}</code></pre>
            )}
          </article>
        </div>

        <details className="archive-accordion">
          <summary className="archive-summary">Archive: CineScope · Flappy Bird</summary>
          <div className="archive-content">
            <div className="archive-item">
              <div className="archive-item-header">
                <span className="archive-item-title">CineScope — Full-Stack Movie Discovery App</span>
                <div className="card-links">
                  <a href="https://cine-scope-peach.vercel.app/" target="_blank" rel="noopener noreferrer" className="card-link">Live ↗</a>
                  <a href="https://github.com/visheshmalik6/CineScope" target="_blank" rel="noopener noreferrer" className="card-link">GitHub ↗</a>
                </div>
              </div>
              <p className="archive-item-desc">Full-stack movie discovery platform built with React.js, Firebase Authentication, and TMDB REST API integration for real-time trending titles.</p>
            </div>
            <div className="archive-item">
              <div className="archive-item-header">
                <span className="archive-item-title">Flappy Bird — Canvas Game Engine</span>
                <span className="tech-tag">JavaScript</span>
              </div>
              <p className="archive-item-desc">Interactive browser game utilizing HTML5 Canvas 2D rendering, custom physics step calculations, and collision detection algorithms.</p>
            </div>
          </div>
        </details>
      </section>

      <section id="experience">
        <div className="section-label">02 / EXPERIENCE &amp; LEADERSHIP</div>
        <div className="timeline-list">
          <div
            className="timeline-item"
            onMouseEnter={() => setCursorPosition('Ln 78, Col 1')}
          >
            <div className="timeline-left">
              <div className="timeline-date">2026 – Present</div>
              <div className="timeline-location">Hybrid</div>
            </div>
            <div className="timeline-right">
              <div className="timeline-title-row">
                <h3 className="timeline-role">Frontend Developer (Freelance / Independent Build)</h3>
                <div className="card-links">
                  <a href="https://salt-cafe-react.vercel.app/" target="_blank" rel="noopener noreferrer" className="timeline-link">Live Prototype ↗</a>
                  <a href="https://github.com/visheshmalik6/salt-cafe-react" target="_blank" rel="noopener noreferrer" className="timeline-link">Repo ↗</a>
                </div>
              </div>
              <ul className="timeline-bullets">
                <li className="timeline-bullet">Designed and built a responsive React.js web prototype for The Salt Cafe (covering 3 city locations), featuring modular menu layouts, interactive table-booking/inquiry flows, and mobile-first navigation.</li>
                <li className="timeline-bullet">Optimized asset loading, component reusability, and cross-browser rendering, deploying live preview builds via Vercel CI/CD for stakeholder evaluation.</li>
              </ul>
            </div>
          </div>

          <div
            className="timeline-item"
            onMouseEnter={() => setCursorPosition('Ln 92, Col 1')}
          >
            <div className="timeline-left">
              <div className="timeline-date">2025 – June 2026</div>
              <div className="timeline-location">Greater Noida, India</div>
            </div>
            <div className="timeline-right">
              <div className="timeline-title-row">
                <h3 className="timeline-role">Vice President — Innovation Club (Avishkar Club), IIMT University</h3>
              </div>
              <ul className="timeline-bullets">
                <li className="timeline-bullet">Planned, hosted, and judged campus coding hackathons, authoring algorithmic problem statements and technical evaluation rubrics.</li>
                <li className="timeline-bullet">Mentored students in full-stack web development, DSA, and IoT, and led hands-on engineering workshops.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="stack">
        <div className="section-label">03 / TECHNICAL MATRIX &amp; CREDENTIALS</div>
        <div className="matrix-table">
          <div
            className="matrix-row"
            onMouseEnter={() => setCursorPosition('Ln 110, Col 1')}
          >
            <div className="matrix-key">Languages</div>
            <div className="matrix-val">Java · Python · C · C++ · JavaScript (ES6+) · TypeScript · SQL · HTML5 · CSS3</div>
          </div>
          <div
            className="matrix-row"
            onMouseEnter={() => setCursorPosition('Ln 115, Col 1')}
          >
            <div className="matrix-key">Frameworks & Libraries</div>
            <div className="matrix-val">React.js · Next.js · Tailwind CSS · NextAuth · Prisma · Firebase · OpenCV · NumPy · SciPy · faster-whisper</div>
          </div>
          <div
            className="matrix-row"
            onMouseEnter={() => setCursorPosition('Ln 120, Col 1')}
          >
            <div className="matrix-key">Tools & Databases</div>
            <div className="matrix-val">Git · GitHub · PostgreSQL · MySQL · FFmpeg · PowerShell · Vercel · Oracle Cloud (OCI) · Figma</div>
          </div>
          <div
            className="matrix-row"
            onMouseEnter={() => setCursorPosition('Ln 124, Col 1')}
          >
            <div className="matrix-key">Fundamentals</div>
            <div className="matrix-val">Data Structures &amp; Algorithms · OOP · DBMS · REST APIs · OAuth 2.0 · JWT · Unit Testing</div>
          </div>
          <div
            className="matrix-row"
            onMouseEnter={() => setCursorPosition('Ln 128, Col 1')}
          >
            <div className="matrix-key">Certifications</div>
            <div className="matrix-val">Forward Program — McKinsey &amp; Company · OCI Foundations Associate — Oracle · Face Recognition Application Development — GUVI</div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="section-label">04 / CONTACT</div>
        <div className="contact-strip">
          <a
            href="mailto:visheshmalik.dev@gmail.com"
            className="contact-card"
            onMouseEnter={() => setCursorPosition('Ln 136, Col 1')}
          >
            <div className="contact-card-top">
              <Mail size={16} className="contact-icon" />
              <span className="contact-label">Email</span>
            </div>
            <span className="contact-value">visheshmalik.dev@gmail.com</span>
          </a>
          <a
            href="https://github.com/visheshmalik6"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            onMouseEnter={() => setCursorPosition('Ln 140, Col 1')}
          >
            <div className="contact-card-top">
              <Github size={16} className="contact-icon" />
              <span className="contact-label">GitHub</span>
            </div>
            <span className="contact-value">github.com/visheshmalik6</span>
          </a>
          <a
            href="https://www.linkedin.com/in/vishesh-malik6/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            onMouseEnter={() => setCursorPosition('Ln 144, Col 1')}
          >
            <div className="contact-card-top">
              <Linkedin size={16} className="contact-icon" />
              <span className="contact-label">LinkedIn</span>
            </div>
            <span className="contact-value">linkedin.com/in/vishesh-malik6</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <span className="footer-text">© 2026 Vishesh Malik</span>
          <span className="footer-text">Workspace: main* · 0 errors</span>
        </div>
      </footer>
    </div>
  );
};
