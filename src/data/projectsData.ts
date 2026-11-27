export interface ProjectFile {
  name: string;
  type: 'markdown' | 'json';
  rawUrl?: string;
  content: string;
}

export interface ProjectConfig {
  slug: string;
  title: string;
  subtitle: string;
  github: string;
  live?: string;
  tags: string[];
  files: ProjectFile[];
}

export const projectsRegistry: Record<string, ProjectConfig> = {
  'stream-clips': {
    slug: 'stream-clips',
    title: 'STREAM CLIPS',
    subtitle: 'Automated Livestream Clipper & Multi-Platform Publisher',
    github: 'https://github.com/visheshmalik6/Stream-Clipper',
    tags: ['Python', 'FFmpeg', 'OpenCV', 'faster-whisper', 'OAuth 2.0'],
    files: [
      {
        name: 'README.md',
        type: 'markdown',
        rawUrl: 'https://raw.githubusercontent.com/visheshmalik6/Stream-Clipper/main/README.md',
        content: `# Stream Clips

Automated livestream clipper and multi-platform publishing engine.

## Overview

Stream Clips monitors, downloads, and processes livestreams across 3 platforms (YouTube, Twitch, Kick) into captioned vertical 9:16 shorts mastered at -14 LUFS.

## Pipeline Architecture

1. **Ingestion & Detection:**
   - Audio and chat spike detection to isolate highlight moments.
   - OpenCV YuNet for real-time facial landmark detection and subject-centered 9:16 crop framing.
2. **Audio Alignment & Mastering:**
   - Speech-to-text powered by \`faster-whisper\` with word-level alignment.
   - Automated audio normalization to -14 LUFS compliant with broadcast specifications.
3. **Multi-Threaded Dashboard:**
   - Custom \`ThreadingHTTPServer\` with HTTP 206 Range video seeking for scrub previews.
   - Atomic JSON storage with automated \`.bak\` rollbacks.
   - CSRF and DNS-rebinding security protections.
   - 28 unit and integration test functions across 4 test modules.
4. **Publishing Integrations:**
   - YouTube Data API v3 with OAuth 2.0 and 1 MB resumable upload chunks.
   - Meta Graph API v22.0 for Instagram Reels via a temporary Cloudflare tunnel secured by a 32-byte token.`
      },
      {
        name: 'ARCHITECTURE.md',
        type: 'markdown',
        rawUrl: 'https://raw.githubusercontent.com/visheshmalik6/Stream-Clipper/main/docs/ARCHITECTURE.md',
        content: `# Stream Clips Architecture

\`\`\`
+------------------+     +-----------------------+     +-------------------+
|  Livestream VOD  | --> | Audio / Chat Spikes   | --> | OpenCV YuNet      |
| (YT/Twitch/Kick) |     | Threshold Classifier  |     | 9:16 Auto-Crop    |
+------------------+     +-----------------------+     +-------------------+
                                                                 |
                                                                 v
+------------------+     +-----------------------+     +-------------------+
| Multi-Platform   | <-- | ThreadingHTTPServer   | <-- | faster-whisper    |
| Publisher (APIs) |     | HTTP 206 Seeking      |     | -14 LUFS Normal.  |
+------------------+     +-----------------------+     +-------------------+
\`\`\`

## Component Breakdown

| Component | Responsibility | Tech / Metrics |
| :--- | :--- | :--- |
| Audio Classifier | Detect spikes in decibel energy | SciPy, NumPy |
| Computer Vision | Face tracking and dynamic crop | OpenCV YuNet |
| Transcriber | Word-level subtitle generation | faster-whisper |
| Local Server | Multi-threaded preview server | ThreadingHTTPServer (Range 206) |
| Rollback Store | State persistence with .bak defense | Atomic File I/O |
| Cloud Gateway | Secure endpoint for Meta Graph API | Cloudflare Tunnel (32-byte key) |`
      },
      {
        name: 'specs.json',
        type: 'json',
        content: `{
  "project": "STREAM CLIPS",
  "category": "Automated Media Automation & Publishing",
  "supported_platforms": ["YouTube", "Twitch", "Kick"],
  "audio_mastering": "-14 LUFS EBU R128 compliance",
  "video_format": "1080x1920 (9:16 vertical)",
  "face_tracking": "OpenCV YuNet real-time dynamic bounding",
  "transcription": "faster-whisper word-level timestamp alignment",
  "server": "Python ThreadingHTTPServer with HTTP 206 Range video seeking",
  "storage": "Atomic JSON file system writes with automatic .bak fallback",
  "security": "CSRF + DNS-rebinding protection + 32-byte tunnel auth token",
  "testing": "28 test functions across 4 test modules",
  "apis": {
    "youtube": "YouTube Data API v3 (OAuth 2.0, 1 MB chunk resumable uploads)",
    "meta": "Meta Graph API v22.0 (Instagram Reels via Cloudflare Quick Tunnel)"
  }
}`
      }
    ]
  },
  'devlog': {
    slug: 'devlog',
    title: 'DEVLOG',
    subtitle: 'Developer Social Platform',
    github: 'https://github.com/visheshmalik6/devlog',
    live: 'https://devlog-sand.vercel.app/',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    files: [
      {
        name: 'README.md',
        type: 'markdown',
        rawUrl: 'https://raw.githubusercontent.com/visheshmalik6/devlog/main/README.md',
        content: `# DevLog

Full-stack developer social platform architected with Next.js App Router and Prisma.

## Key Highlights

- **Database Modeling:** 8 PostgreSQL relational tables modeling user follow graphs, likes, public/private logs, and self-referential nested comment trees.
- **API Surface:** 18 REST API handlers across 13 route files covering feeds, search, social actions, and authentication.
- **Authentication:** Dual-mode authentication using NextAuth (Google OAuth 2.0 and bcrypt-hashed credentials) plus JWT-based mobile session login.
- **External Integration:** GitHub REST API integration to showcase developer repositories and trending projects.
- **Deployment:** Zero-downtime automated deployment on Vercel.`
      },
      {
        name: 'SCHEMA_AND_API.md',
        type: 'markdown',
        rawUrl: 'https://raw.githubusercontent.com/visheshmalik6/devlog/main/docs/SCHEMA_AND_API.md',
        content: `# DevLog Schema & API Specification

## Relational Models (PostgreSQL via Prisma ORM)

| Model | Key Fields | Relationships |
| :--- | :--- | :--- |
| \`User\` | id, email, username, passwordHash, avatarUrl | 1:M Logs, 1:M Comments, 1:M Follows |
| \`Log\` | id, title, content, isPublic, authorId, createdAt | M:1 User, 1:M Comments, 1:M Likes |
| \`Comment\` | id, text, logId, authorId, parentId | Self-referential nested replies (\`parentId\`) |
| \`Like\` | id, userId, logId | Unique composite \`[userId, logId]\` |
| \`Follow\` | id, followerId, followingId | Unique composite \`[followerId, followingId]\` |
| \`Account\` | id, userId, provider, providerAccountId | NextAuth OAuth provider credentials |
| \`Session\` | id, sessionToken, userId, expires | Web session management |
| \`VerificationToken\` | identifier, token, expires | Email magic links |

## API Routes (18 Handlers across 13 Route Files)

\`\`\`
/api
  /auth/[...nextauth]   --> Google OAuth & Credentials Provider
  /auth/jwt             --> JWT token generation for mobile clients
  /users
    /[username]         --> Profile, followers, following counts
    /follow             --> Follow/unfollow toggle
  /logs
    /feed               --> Paginated public feed & timeline
    /create             --> Markdown log authoring
    /[id]               --> Log detail, public/private toggle
    /[id]/like          --> Atomic like toggle
    /[id]/comments      --> Nested comment query & authoring
  /github
    /repos              --> GitHub REST API repository sync
    /trending           --> Trending project aggregation
\`\`\``
      },
      {
        name: 'specs.json',
        type: 'json',
        content: `{
  "project": "DEVLOG",
  "category": "Full-Stack Social Platform",
  "framework": "Next.js App Router (TypeScript)",
  "database": "PostgreSQL via Prisma ORM",
  "table_count": 8,
  "tables": [
    "User",
    "Log",
    "Comment (self-referential)",
    "Like",
    "Follow",
    "Account",
    "Session",
    "VerificationToken"
  ],
  "api_handlers": 18,
  "route_files": 13,
  "auth_strategies": [
    "NextAuth Google OAuth 2.0",
    "NextAuth Credentials (bcrypt)",
    "JWT Mobile Token Engine"
  ],
  "external_apis": ["GitHub REST API (v3)"],
  "hosting": "Vercel Edge Network"
}`
      }
    ]
  },
  'faceless-shorts': {
    slug: 'faceless-shorts',
    title: 'FACELESS SHORTS',
    subtitle: 'Local-First Video Synthesis Engine',
    github: 'https://github.com/visheshmalik6/faceless-shorts',
    tags: ['Python', 'JavaScript', 'HTML5 Canvas', 'FFmpeg', 'PowerShell'],
    files: [
      {
        name: 'README.md',
        type: 'markdown',
        rawUrl: 'https://raw.githubusercontent.com/visheshmalik6/faceless-shorts/main/README.md',
        content: `# Faceless Shorts

Local-first video synthesis engine producing automated 1080x1920 60 fps videos with zero cloud API costs.

## Technical Highlights

- **Local Synthesis Pipeline:** Script generation combining local Ollama LLMs and template scripts.
- **Dual TTS Engine:** Support for Kokoro ONNX and Edge-TTS for high-fidelity speech synthesis without cloud subscriptions.
- **Word-Level Alignment:** \`faster-whisper\` audio-to-text alignment generating millisecond-accurate subtitle timings.
- **Graphics & Audio FX:** HTML5 2D Canvas engine with equirectangular GeoJSON map projections, 0.5s loop crossfades, and procedural audio synthesis with NumPy and SciPy.
- **Hardware-Accelerated Rendering:** PowerShell CLI orchestrating headless Chromium frame capture and NVIDIA NVENC encoding at 1080x1920 60 fps.`
      },
      {
        name: 'STRUCTURE.md',
        type: 'markdown',
        rawUrl: 'https://raw.githubusercontent.com/visheshmalik6/faceless-shorts/main/STRUCTURE.md',
        content: `# Faceless Shorts Pipeline Structure

\`\`\`
+-----------------------+     +----------------------+     +-----------------------+
|  Ollama Script Engine | --> | Kokoro ONNX / EdgeTTS| --> | faster-whisper        |
|  Template Parser      |     | Audio Waveform Gen   |     | Word Timestamp Sync   |
+-----------------------+     +----------------------+     +-----------------------+
                                                                       |
                                                                       v
+-----------------------+     +----------------------+     +-----------------------+
| Final 1080x1920 60fps | <-- | Headless Chromium    | <-- | HTML5 Canvas 2D       |
| NVIDIA NVENC (FFmpeg) |     | Frame Capture Engine |     | GeoJSON Map Engine    |
+-----------------------+     +----------------------+     +-----------------------+
\`\`\`

## Synthesis Execution Steps

1. **\`faceless.ps1\`:** Main PowerShell orchestrator managing command-line inputs and runtime parameters.
2. **Audio Generation:** Synthesizes narration audio and procedural audio cues via NumPy and SciPy.
3. **Canvas Animation:** Renders responsive vector map paths and animated kinetic typography in HTML5 Canvas.
4. **Encoding Pass:** Pipe headless Chromium raw frames directly into \`ffmpeg -c:v h264_nvenc\` for fast GPU encoding.`
      },
      {
        name: 'specs.json',
        type: 'json',
        content: `{
  "project": "FACELESS SHORTS",
  "category": "Local-First Video Synthesis Engine",
  "cloud_api_cost": "$0.00 (100% Local Inference)",
  "script_engine": "Ollama local LLM + structured prompt templates",
  "tts_engines": ["Kokoro ONNX", "Edge-TTS"],
  "timestamp_alignment": "faster-whisper word-level alignment",
  "canvas_engine": "HTML5 2D Canvas + GeoJSON equirectangular projections",
  "loop_transitions": "0.5s crossfade step calculations",
  "sound_effects": "NumPy + SciPy procedural waveform synthesis",
  "orchestrator": "PowerShell CLI (faceless.ps1)",
  "capture": "Headless Chromium frame-by-frame renderer",
  "encoder": "NVIDIA NVENC (h264_nvenc) 1080x1920 @ 60 fps"
}`
      }
    ]
  }
};
