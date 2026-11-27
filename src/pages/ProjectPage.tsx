import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { projectsRegistry } from '../data/projectsData';
import { fetchDocContent, DocFetchResult } from '../utils/githubDocs';
import { useIde } from '../context/IdeContext';

export const ProjectPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { setActiveProjectFile, setActiveFileLanguage, setCursorPosition } = useIde();
  const project = slug ? projectsRegistry[slug] : null;

  const fileParam = searchParams.get('file');
  const validFileName =
    project && fileParam && project.files.some((f) => f.name === fileParam)
      ? fileParam
      : 'README.md';

  const [docData, setDocData] = useState<DocFetchResult>({
    content: '',
    source: 'fallback'
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [copiedRaw, setCopiedRaw] = useState<boolean>(false);

  useEffect(() => {
    if (!project) return;
    const currentFile =
      project.files.find((f) => f.name === validFileName) || project.files[0];
    if (!currentFile) return;

    setActiveProjectFile(currentFile.name);
    setActiveFileLanguage(currentFile.type === 'json' ? 'JSON' : 'Markdown');
    setCursorPosition(`Ln 1, Col 1 (${currentFile.name})`);

    let isMounted = true;
    setLoading(true);

    if (currentFile.type === 'json') {
      setDocData({ content: currentFile.content, source: 'fallback' });
      setLoading(false);
      return;
    }

    const cacheKey = `${project.slug}_${currentFile.name}`;
    fetchDocContent(currentFile.rawUrl, currentFile.content, cacheKey).then(
      (res) => {
        if (isMounted) {
          setDocData(res);
          setLoading(false);
        }
      }
    );

    return () => {
      isMounted = false;
    };
  }, [project, validFileName, setActiveProjectFile, setActiveFileLanguage, setCursorPosition]);

  const handleSelectFile = (fileName: string) => {
    setSearchParams({ file: fileName }, { replace: true });
  };

  const handleCopyRaw = () => {
    if (!docData.content) return;
    navigator.clipboard?.writeText(docData.content);
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  if (!project) {
    return (
      <div className="enoent-container">
        <div className="enoent-header">
          <span className="enoent-code">ENOENT: 404_NOT_FOUND</span>
        </div>
        <h1 className="enoent-title">Error: Project module not found</h1>
        <p className="enoent-message">
          The requested path could not be resolved in the workspace registry.
        </p>
        <Link to="/" className="btn-primary-cta enoent-back-btn">
          ← cd .. / return to workspace
        </Link>
      </div>
    );
  }

  const allSlugs = Object.keys(projectsRegistry);
  const otherProjects = allSlugs.filter((s) => s !== project.slug);
  const currentFile =
    project.files.find((f) => f.name === validFileName) || project.files[0];

  return (
    <div className="project-docs-layout">
      <header className="project-action-header">
        <div className="action-header-left">
          <Link to="/" className="project-back-breadcrumb">
            ← cd .. / portfolio
          </Link>
          <div className="project-title-row">
            <h1 className="project-heading">{project.title}</h1>
            <span className="project-badge">ACTIVE REPO</span>
          </div>
          <p className="project-subtitle-text">{project.subtitle}</p>
          <div className="project-tags-row">
            {project.tags.map((t) => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="action-header-right">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-cta"
            >
              Live Demo ↗
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            View Source on GitHub ↗
          </a>
        </div>
      </header>

      <div className="project-ide-split">
        <aside className="ide-file-tree">
          <div className="file-tree-header">
            <span className="tree-header-label">EXPLORER</span>
            <span className="tree-header-slug">/{project.slug}</span>
          </div>

          <div className="file-tree-items">
            {project.files.map((file) => {
              const isActive = file.name === validFileName;
              return (
                <button
                  key={file.name}
                  type="button"
                  className={`file-tree-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectFile(file.name)}
                >
                  <span className="tree-file-icon">
                    {file.type === 'json' ? '{ }' : 'M↓'}
                  </span>
                  <span className="tree-file-name">{file.name}</span>
                </button>
              );
            })}
          </div>

          <div className="file-tree-quick-switch desktop-only-quick-switch">
            <span className="quick-switch-title">OTHER PROJECTS</span>
            {otherProjects.map((s) => {
              const other = projectsRegistry[s];
              return (
                <Link
                  key={s}
                  to={`/projects/${s}?file=README.md`}
                  className="quick-switch-link"
                >
                  <span className="quick-switch-icon">↳</span>
                  <span>{other.title}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        <section className="ide-document-pane">
          <div className="document-pane-toolbar">
            <div className="toolbar-left">
              <span className="toolbar-filename">{currentFile.name}</span>
              <div className="sync-status-badge">
                <span
                  className={`sync-dot ${
                    docData.source === 'live' || docData.source === 'cache'
                      ? 'online'
                      : 'fallback'
                  }`}
                ></span>
                <span className="sync-label">
                  {docData.source === 'live' || docData.source === 'cache'
                    ? 'Synced from GitHub'
                    : 'Bundled Snapshot'}
                </span>
              </div>
            </div>

            <div className="toolbar-right">
              <button
                type="button"
                className="toolbar-action-btn"
                onClick={handleCopyRaw}
              >
                <span>{copiedRaw ? 'Copied ✓' : 'Copy Raw Markdown'}</span>
              </button>
            </div>
          </div>

          <div className="document-content-area">
            {loading ? (
              <div className="document-loading">
                <span className="loading-mono">Loading documentation stream...</span>
              </div>
            ) : currentFile.type === 'json' ? (
              <div className="json-viewer-wrapper">
                <pre className="specs-pre">
                  <code>{docData.content}</code>
                </pre>
              </div>
            ) : (
              <div className="markdown-viewer">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {docData.content}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </section>
      </div>

      <nav className="project-bottom-nav" aria-label="Other Projects">
        <span className="bottom-nav-title">OTHER PROJECTS</span>
        <div className="bottom-nav-links">
          {otherProjects.map((s) => (
            <Link key={s} to={`/projects/${s}?file=README.md`} className="bottom-nav-link">
              <span>{projectsRegistry[s].title}</span>
              <span>→</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
};
