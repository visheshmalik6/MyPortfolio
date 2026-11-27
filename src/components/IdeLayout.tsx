import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useIde } from '../context/IdeContext';
import { ChatDrawer } from './ChatDrawer';

interface CommandItem {
  id: string;
  label: string;
  group: 'NAVIGATION' | 'PROJECT DOCS' | 'ACTIONS';
  tag: string;
  action: () => void;
}

export const IdeLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    cursorPosition,
    activeSection,
    setChatOpen,
    activeProjectFile,
    activeFileLanguage
  } = useIde();

  const [cmdOpen, setCmdOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedItemRef = useRef<HTMLDivElement>(null);

  const isHome = location.pathname === '/';
  const isProject = location.pathname.startsWith('/projects/');
  const currentSlug = isProject ? location.pathname.split('/')[2] : '';

  const totalLines = 150;
  const gutterLines = Array.from({ length: totalLines }, (_, i) => i + 1);

  const commandItems: CommandItem[] = [
    {
      id: 'nav-home',
      label: 'Go to: Home / Overview (README.md)',
      group: 'NAVIGATION',
      tag: 'Workspace',
      action: () => navigate('/')
    },
    {
      id: 'nav-projects',
      label: 'Go to: Selected Projects (projects.ts)',
      group: 'NAVIGATION',
      tag: 'Section',
      action: () => {
        navigate('/');
        setTimeout(() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      id: 'nav-experience',
      label: 'Go to: Experience & Leadership (experience.log)',
      group: 'NAVIGATION',
      tag: 'Section',
      action: () => {
        navigate('/');
        setTimeout(() => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      id: 'nav-stack',
      label: 'Go to: Technical Matrix & Credentials (stack.json)',
      group: 'NAVIGATION',
      tag: 'Section',
      action: () => {
        navigate('/');
        setTimeout(() => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      id: 'nav-contact',
      label: 'Go to: Contact (contact.sh)',
      group: 'NAVIGATION',
      tag: 'Section',
      action: () => {
        navigate('/');
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      id: 'doc-sc-readme',
      label: 'Docs: Stream Clips — README.md',
      group: 'PROJECT DOCS',
      tag: 'Stream Clips',
      action: () => navigate('/projects/stream-clips?file=README.md')
    },
    {
      id: 'doc-sc-arch',
      label: 'Docs: Stream Clips — ARCHITECTURE.md',
      group: 'PROJECT DOCS',
      tag: 'Stream Clips',
      action: () => navigate('/projects/stream-clips?file=ARCHITECTURE.md')
    },
    {
      id: 'doc-sc-specs',
      label: 'Docs: Stream Clips — specs.json',
      group: 'PROJECT DOCS',
      tag: 'Stream Clips',
      action: () => navigate('/projects/stream-clips?file=specs.json')
    },
    {
      id: 'doc-dl-readme',
      label: 'Docs: DevLog — README.md',
      group: 'PROJECT DOCS',
      tag: 'DevLog',
      action: () => navigate('/projects/devlog?file=README.md')
    },
    {
      id: 'doc-dl-schema',
      label: 'Docs: DevLog — SCHEMA_AND_API.md',
      group: 'PROJECT DOCS',
      tag: 'DevLog',
      action: () => navigate('/projects/devlog?file=SCHEMA_AND_API.md')
    },
    {
      id: 'doc-dl-specs',
      label: 'Docs: DevLog — specs.json',
      group: 'PROJECT DOCS',
      tag: 'DevLog',
      action: () => navigate('/projects/devlog?file=specs.json')
    },
    {
      id: 'doc-fs-readme',
      label: 'Docs: Faceless Shorts — README.md',
      group: 'PROJECT DOCS',
      tag: 'Faceless Shorts',
      action: () => navigate('/projects/faceless-shorts?file=README.md')
    },
    {
      id: 'doc-fs-struct',
      label: 'Docs: Faceless Shorts — STRUCTURE.md',
      group: 'PROJECT DOCS',
      tag: 'Faceless Shorts',
      action: () => navigate('/projects/faceless-shorts?file=STRUCTURE.md')
    },
    {
      id: 'doc-fs-specs',
      label: 'Docs: Faceless Shorts — specs.json',
      group: 'PROJECT DOCS',
      tag: 'Faceless Shorts',
      action: () => navigate('/projects/faceless-shorts?file=specs.json')
    },
    {
      id: 'act-resume',
      label: 'Action: Download Resume (Vishesh_Malik_SDE.pdf)',
      group: 'ACTIONS',
      tag: 'Download',
      action: () => {
        const a = document.createElement('a');
        a.href = '/Vishesh_Malik_SDE.pdf';
        a.download = 'Vishesh_Malik_SDE.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    },
    {
      id: 'act-email',
      label: 'Action: Copy Email (visheshmalik.dev@gmail.com)',
      group: 'ACTIONS',
      tag: 'Clipboard',
      action: () => {
        navigator.clipboard?.writeText('visheshmalik.dev@gmail.com');
      }
    },
    {
      id: 'act-ai',
      label: 'Action: Toggle AI Assistant Drawer',
      group: 'ACTIONS',
      tag: 'Utility',
      action: () => setChatOpen((prev) => !prev)
    },
    {
      id: 'ext-dl',
      label: 'External: DevLog Live Deployment ↗',
      group: 'ACTIONS',
      tag: 'External',
      action: () => window.open('https://devlog-sand.vercel.app/', '_blank')
    },
    {
      id: 'ext-salt',
      label: 'External: The Salt Cafe Prototype ↗',
      group: 'ACTIONS',
      tag: 'External',
      action: () => window.open('https://salt-cafe-react.vercel.app/', '_blank')
    },
    {
      id: 'ext-github',
      label: 'External: GitHub Profile (@visheshmalik6) ↗',
      group: 'ACTIONS',
      tag: 'External',
      action: () => window.open('https://github.com/visheshmalik6', '_blank')
    },
    {
      id: 'ext-linkedin',
      label: 'External: LinkedIn Profile ↗',
      group: 'ACTIONS',
      tag: 'External',
      action: () => window.open('https://www.linkedin.com/in/vishesh-malik6/', '_blank')
    }
  ];

  const filteredCommands = commandItems.filter(
    (c) =>
      c.label.toLowerCase().includes(search.toLowerCase().trim()) ||
      c.tag.toLowerCase().includes(search.toLowerCase().trim()) ||
      c.group.toLowerCase().includes(search.toLowerCase().trim())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape' && cmdOpen) {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cmdOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  useEffect(() => {
    if (selectedItemRef.current) {
      selectedItemRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const groups: Array<'NAVIGATION' | 'PROJECT DOCS' | 'ACTIONS'> = [
    'NAVIGATION',
    'PROJECT DOCS',
    'ACTIONS'
  ];

  let flatIndexCounter = -1;

  return (
    <div className="ide-layout">
      <header className="window-bar">
        <div className="window-left">
          <div className="window-controls" aria-hidden="true">
            <span className="win-dot close"></span>
            <span className="win-dot min"></span>
            <span className="win-dot max"></span>
          </div>
          <div className="workspace-breadcrumb">
            <Link to="/" className="breadcrumb-link">vishesh-malik</Link>
            <span className="crumb-slash">/</span>
            {isHome ? (
              <span className="breadcrumb-active">portfolio</span>
            ) : (
              <>
                <Link to="/" className="breadcrumb-link">projects</Link>
                <span className="crumb-slash">/</span>
                <span className="breadcrumb-active">{currentSlug}</span>
              </>
            )}
          </div>
        </div>

        <div className="window-center">
          <button
            type="button"
            className="cmd-trigger-btn"
            onClick={() => setCmdOpen(true)}
            aria-label="Open Command Palette"
          >
            <span className="cmd-trigger-icon">⌘</span>
            <span className="cmd-trigger-text">Command Palette</span>
            <span className="cmd-trigger-shortcut">Ctrl+K</span>
          </button>
        </div>

        <div className="window-right">
          <a
            href="/Vishesh_Malik_SDE.pdf"
            download="Vishesh_Malik_SDE.pdf"
            className="window-action-btn"
          >
            <span>Resume.pdf</span>
            <span className="action-symbol">↓</span>
          </a>
        </div>
      </header>

      <nav className="file-tabs-bar" aria-label="Editor File Tabs">
        <div className="tabs-scroll-container">
          {isHome ? (
            <>
              <button
                type="button"
                onClick={() => scrollToId('readme')}
                className={`file-tab ${activeSection === 'readme' ? 'active' : ''}`}
              >
                <span className="tab-indicator md">M↓</span>
                <span>README.md</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToId('projects')}
                className={`file-tab ${activeSection === 'projects' ? 'active' : ''}`}
              >
                <span className="tab-indicator ts">TS</span>
                <span>projects.ts</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToId('experience')}
                className={`file-tab ${activeSection === 'experience' ? 'active' : ''}`}
              >
                <span className="tab-indicator log">LOG</span>
                <span>experience.log</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToId('stack')}
                className={`file-tab ${activeSection === 'stack' ? 'active' : ''}`}
              >
                <span className="tab-indicator json">&#123;&#125;</span>
                <span>stack.json</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className={`file-tab ${activeSection === 'contact' ? 'active' : ''}`}
              >
                <span className="tab-indicator sh">&gt;_</span>
                <span>contact.sh</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="file-tab">
                <span className="tab-indicator md">←</span>
                <span>portfolio</span>
              </Link>
              <Link
                to="/projects/stream-clips?file=README.md"
                className={`file-tab ${currentSlug === 'stream-clips' ? 'active' : ''}`}
              >
                <span className="tab-indicator project">TS</span>
                <span>stream-clips.ts</span>
              </Link>
              <Link
                to="/projects/devlog?file=README.md"
                className={`file-tab ${currentSlug === 'devlog' ? 'active' : ''}`}
              >
                <span className="tab-indicator project">TS</span>
                <span>devlog.ts</span>
              </Link>
              <Link
                to="/projects/faceless-shorts?file=README.md"
                className={`file-tab ${currentSlug === 'faceless-shorts' ? 'active' : ''}`}
              >
                <span className="tab-indicator project">TS</span>
                <span>faceless-shorts.ts</span>
              </Link>
            </>
          )}
        </div>
      </nav>

      <div className="ide-main-area">
        <aside className="ide-gutter" aria-hidden="true">
          {gutterLines.map((num) => (
            <span key={num} className="gutter-num">
              {num < 10 ? `0${num}` : num}
            </span>
          ))}
        </aside>

        <main className="ide-viewport">
          <Outlet />
        </main>
      </div>

      <footer className="ide-status-bar" role="contentinfo">
        <div className="status-bar-left">
          <span className="status-item">
            <span className="status-dot-green"></span>
            <span className="branch-name">main*</span>
          </span>
          <span className="status-item status-hide-mobile">
            <span className="status-diag-icon">✓</span>
            <span>0 errors, 0 warnings</span>
          </span>
          {isProject && (
            <span className="status-item status-file-pill status-hide-mobile">
              <span>{activeProjectFile}</span>
            </span>
          )}
        </div>

        <div className="status-bar-right">
          <span className="status-item status-mono status-hide-mobile">{cursorPosition}</span>
          <span className="status-item status-mono status-hide-mobile">UTF-8</span>
          <span className="status-item status-mono">
            {isProject ? activeFileLanguage : 'React + TS'}
          </span>
        </div>
      </footer>

      <ChatDrawer />

      {cmdOpen && (
        <div
          className="cmd-palette-backdrop"
          onClick={() => setCmdOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="cmd-palette-window"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-palette-input-wrap">
              <span className="cmd-input-prompt">&gt;</span>
              <input
                type="text"
                className="cmd-palette-input"
                placeholder="Type a command or search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (filteredCommands.length > 0) {
                      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
                    }
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (filteredCommands.length > 0) {
                      setSelectedIndex(
                        (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
                      );
                    }
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (filteredCommands[selectedIndex]) {
                      setCmdOpen(false);
                      filteredCommands[selectedIndex].action();
                    }
                  }
                }}
              />
              <span className="cmd-esc-hint">ESC</span>
            </div>

            <div className="cmd-palette-results" role="listbox">
              {filteredCommands.length === 0 ? (
                <div className="cmd-item" style={{ color: 'var(--text-muted)' }}>
                  No matching commands found.
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filteredCommands.filter((c) => c.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="cmd-group-section">
                      <div className="cmd-group-header">{group}</div>
                      {groupItems.map((cmd) => {
                        flatIndexCounter++;
                        const isSelected = flatIndexCounter === selectedIndex;
                        const thisIndex = flatIndexCounter;

                        return (
                          <div
                            key={cmd.id}
                            ref={isSelected ? selectedItemRef : null}
                            className={`cmd-item ${isSelected ? 'selected' : ''}`}
                            onClick={() => {
                              setCmdOpen(false);
                              cmd.action();
                            }}
                            onMouseEnter={() => setSelectedIndex(thisIndex)}
                            role="option"
                            aria-selected={isSelected}
                          >
                            <div className="cmd-item-label">
                              <span className="cmd-item-tag">[{cmd.tag}]</span>
                              <span>{cmd.label}</span>
                            </div>
                            <span className="cmd-item-action">↵ execute</span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
