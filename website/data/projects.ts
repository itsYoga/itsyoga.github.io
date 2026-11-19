export interface Media {
  src: string;
  caption: string;
  kind?: "image" | "video";
  poster?: string;
}

export interface StorySection {
  title: string;
  summary?: string;
  points: { label: string; text: string }[];
  media?: Media[];
  /** A hand-drawn diagram from components/SketchDiagram, shown above the points. */
  diagram?: { name: string; caption: string };
}

export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  /** One or two sentences: what it is, before any detail. */
  overview: string;
  tech: string[];
  award?: string;
  github: string | null;
  demo: string | null;
  /** The demo button's text; "Live Demo" when omitted. */
  demoLabel?: string;
  /** Further reading: a report, a write-up, a project site. */
  links?: { label: string; href: string }[];
  news?: { label: string; href: string }[];
  video: string | null;
  thumb?: string;
  /** One line each: who did what, when, with whom. */
  role?: string;
  period?: string;
  team?: string;
  /** The few numbers a reader should leave with. Every one must be sourced. */
  metrics?: { value: string; label: string }[];
  /**
   * The case study, in short sections: a title, an optional one-line summary,
   * a few points that each lead with a bold label, and the pictures that show them.
   */
  story?: StorySection[];
  accent: string;
}

export const projects: Project[] = [
  {
    id: "riffnode",
    role: "Solo developer",
    period: "2026",
    team: "Individual",
    metrics: [
      { value: "1 of 350", label: "WWDC26 Swift Student Challenge winners worldwide (8 in Taiwan)" },
      { value: "20", label: "classic pedals voiced after their circuits, plus 5 amps" },
      { value: "132–135 dB", label: "SNR of the Neural Amp Modeler port against the reference renderer" },
      { value: "~59×", label: "real time for an 11-stage board; the 99.9th-percentile buffer under 0.5 ms of its 2.67 ms budget" },
    ],
    title: "RiffNode",
    shortDesc: "A visual guitar effects playground for iPad and Mac — on device, offline",
    overview: "A guitar effects studio built entirely from native Apple frameworks — an Apple WWDC26 Swift Student Challenge Winner, one of 8 in Taiwan and 350 worldwide.",
    story: [
      {
        title: "See your sound",
        summary: "Pedals drag into a chain laid out like a real board: guitar and cable, pedals, amp, cabinet.",
        points: [
          { label: "Signal Lab", text: "Each pedal’s input drawn against its output, live — distortion flattening the peaks, a flanger’s comb of notches." },
          { label: "Twenty classics", text: "Stompboxes and five amps voiced after how their circuits work, each explained in the Pedal Library." },
          { label: "Stage Mode", text: "A board for playing live: tuner first, patch cables, every pedal one tap to stomp." },
        ],
        media: [
          { src: "/images/projects/riffnode/stage.jpg", caption: "Stage Mode — a real board: tuner first, patch cables, one tap to stomp" },
          { src: "/images/projects/riffnode/learn.jpg", caption: "Pedal Library — twenty classics: see the circuit, hear it, put it on your board" },
        ],
      },
      {
        title: "Real-time audio",
        diagram: { name: "riffnode-signal-chain", caption: "The board as RiffNode lays it out, and the assistant’s way in: whatever the model proposes is clamped to each parameter’s range first" },
        summary: "Eleven effect types on AVAudioEngine, the waveshapers and modulation in a custom in-process Audio Unit.",
        points: [
          { label: "Headroom", text: "About 59× real time for an 11-stage board; even the 99.9th-percentile buffer takes under 0.5 ms of its 2.67 ms budget." },
          { label: "Neural Amp Modeler", text: "A Swift port of its WaveNet on Accelerate, matching the reference renderer at 132–135 dB SNR." },
          { label: "The cable, too", text: "Pickup and cable modelled as a resonant low-pass — a longer cable really does dull the highs." },
        ],
        media: [
          { src: "/images/projects/riffnode/amp.jpg", caption: "Amp & Cabinet — the speaker roll-off that tames fizzy distortion" },
        ],
      },
      {
        title: "On-device AI, hands-free",
        points: [
          { label: "Tone Assistant", text: "Describe a sound and Foundation Models builds the board — every value clamped to its range before it reaches the DSP." },
          { label: "Face control", text: "Vision tracking: nod to change presets, open your mouth for a wah." },
          { label: "Nothing leaves", text: "No account, no network — audio, camera frames and prompts stay on the device." },
        ],
        media: [
          { src: "/images/projects/riffnode/assistant.jpg", caption: "Tone Assistant — “surf rock”, answered on device by Apple Intelligence" },
        ],
      },
      {
        title: "Recognition",
        summary: "Selected as a WWDC26 Swift Student Challenge Winner and covered by nine Taiwanese outlets.",
        points: [
          { label: "Winners’ wall", text: "“Yu-Jia, Taiwan” on stage at Apple Park, Cupertino, on June 8, 2026." },
          { label: "Apple Taipei", text: "Demoed live with a guitar at Apple’s Taipei office." },
          { label: "Press", text: "CNA, UDN, Liberty Times, ETtoday, TechNews and others — linked above." },
        ],
        media: [
          { src: "/images/awards/wwdc26-apple-park.jpg", caption: "The full wall of 2026 winners on stage at Apple Park, June 8, 2026" },
          { src: "/images/awards/wwdc26-keynote.jpg", caption: "WWDC26, Apple Park, Cupertino — “Yu-Jia, Taiwan” on the Swift Student Challenge winners’ wall" },
          { src: "/images/projects/riffnode/demo-day.jpg", caption: "Demoing RiffNode live with a guitar at Apple’s Taipei office" },
          { src: "/images/projects/riffnode/interview.jpg", caption: "Interviewed about RiffNode after the WWDC26 announcement" },
        ],
      },
    ],
    tech: ["Swift 6", "SwiftUI", "AVFoundation", "Audio Unit", "Accelerate/vDSP", "Foundation Models", "Vision"],
    award: "WWDC26 Winner",
    github: "https://github.com/RiffNode/riffnode-wwdc2026",
    demo: null,
    news: [
      { label: "中央社 CNA", href: "https://www.cna.com.tw/postwrite/chi/432895" },
      { label: "聯合報 UDN", href: "https://udn.com/news/story/6928/9489917" },
      { label: "自由時報 LTN", href: "https://3c.ltn.com.tw/news/65700" },
      { label: "經濟日報", href: "https://money.udn.com/money/story/5648/9439456" },
      { label: "ETtoday", href: "https://www.ettoday.net/news/20260414/3148433.htm" },
      { label: "科技新報 TechNews", href: "https://technews.tw/2026/04/13/2026-wwdc-swift-student-challenge-taiwan/" },
      { label: "數位時代 BusinessNext", href: "https://www.bnext.com.tw/article/90716/swift-student-challenge" },
      { label: "T客邦 TechBang", href: "https://www.techbang.com/posts/128826-apple-wwdc26-taiwan-students-ai-ar-winners" },
      { label: "蕃新聞 yam", href: "https://n.yam.com/Article/20260508583843" },
    ],
    video: null,
    thumb: "/images/projects/riffnode/board.jpg",
    accent: "from-indigo-500 to-violet-500",
  },
  {
    id: "volleyball",
    role: "Team lead (capstone), then sole researcher",
    period: "Nov. 2024 – present",
    team: "3-person capstone team, then solo",
    metrics: [
      { value: "0.945", label: "validation mAP@0.5, capstone action detector" },
      { value: "0.10 m", label: "median court-position error on held-out broadcast clips" },
      { value: "0.303 → 0.678", label: "action macro F1 on 16 unseen matches" },
      { value: "0.742", label: "rally detection F1 on held-out broadcast matches" },
    ],
    title: "Volleyball Match Analysis",
    shortDesc: "One camera to a point-by-point match record: court, players, 3D ball flights and rallies",
    overview: "Turns one camera’s recording of a volleyball match into a reviewable, point-by-point record — the ball’s path, the court in metres, the players, rallies and the score.",
    story: [
      {
        title: "The capstone",
        summary: "My NTOU CSE senior project: a three-person team I led, with half of the work.",
        points: [
          { label: "Ball tracking", text: "VballNet, with in/out landing judgment." },
          { label: "Action detection", text: "A YOLOv11m detector for five actions — 0.945 validation mAP@0.5 over 24,806 images from two public datasets." },
          { label: "Two awards", text: "Silver in the Software Development Special Award and an Honorable Mention, among 42 teams." },
        ],
        media: [
          { src: "/videos/volleyball-demo.mp4", kind: "video", poster: "/images/projects/volleyball.jpg", caption: "The capstone version (2025): ball tracking and action recognition in the first web app" },
          { src: "/images/projects/volleyball/poster.jpg", caption: "Capstone poster" },
        ],
      },
      {
        title: "Rebuilt as research",
        diagram: { name: "volleyball-pipeline", caption: "The pipeline today: each stage versioned and cached, and later stages use only results marked reliable" },
        summary: "Continued on my own, stage by stage. Each stage is versioned and cached and says why it could not produce a result; every number comes from a script on a labelled split.",
        points: [
          { label: "Court", text: "Follows a panning, zooming camera — 0.10 m median position error on held-out broadcast clips." },
          { label: "Players", text: "YOLO26s + BoT-SORT — IDF1 0.690, HOTA 0.636 on SportsMOT volleyball." },
          { label: "Actions", text: "A per-player classifier weighted by the ball’s position — macro F1 from 0.303 to 0.678 on 16 unseen matches." },
          { label: "Ball in 3D", text: "Ballistic flights anchored to the player who touched it." },
          { label: "Rallies", text: "A classifier on the system’s own cues — F1 0.742 on held-out broadcast matches." },
          { label: "Shirt numbers", text: "Read per player and voted over time." },
        ],
      },
      {
        title: "The review app",
        summary: "React + FastAPI, for going through a match point by point.",
        points: [
          { label: "Play-by-play", text: "Filter by action and player, then play the chosen moments back to back." },
          { label: "Boards & stats", text: "2D and 3D tactics boards and per-player statistics." },
          { label: "Workers", text: "Leased jobs share one queue: four workers run 1.79× the jobs of one, and a killed job finishes elsewhere unchanged." },
        ],
        media: [
          { src: "/images/projects/volleyball/review-app.jpg", caption: "Match review on a fixed end-line camera — tracked players, the play-by-play list and the rally timeline" },
          { src: "/videos/volleyball-playlist.mp4", kind: "video", poster: "/images/projects/volleyball/playlist-poster.jpg", caption: "Play these — every attack in the match played in turn" },
          { src: "/images/projects/volleyball/boards-and-stats.jpg", caption: "2D and 3D tactics boards and the per-player statistics table" },
        ],
      },
    ],
    tech: ["Python", "PyTorch", "YOLO", "VballNet", "BoT-SORT", "OpenCV", "FastAPI", "React", "Docker"],
    award: "Capstone Silver Award",
    github: "https://github.com/DL-Volleyball-Analysis/volleyball-analysis",
    demo: "https://dl-volleyball-analysis.github.io/volleyvision-website/",
    demoLabel: "Project Website",
    links: [{ label: "Capstone Report", href: "https://github.com/DL-Volleyball-Analysis/capstone-report" }],
    video: "/videos/volleyball-analysis.mp4",
    thumb: "/images/projects/volleyball/analysis-poster.jpg",
    accent: "from-orange-500 to-red-500",
  },
  {
    id: "soredemo",
    role: "Solo developer",
    period: "Aug. 2026 – present",
    team: "Individual · open source (MIT)",
    metrics: [
      { value: "770", label: "commits since August 2026, about 136k lines of Swift" },
      { value: "0", label: "third-party dependencies" },
      { value: "1 undo", label: "takes back any edit, by a person or the agent, named with its reason" },
    ],
    title: "Soredemo",
    shortDesc: "Record a feature on your Mac; your own coding agent cuts it into a launch video",
    overview: "A Mac screen recorder that keeps its reasons — and hands the take to your own Claude Code or Codex to cut into a 20–40 second feature launch video.",
    story: [
      {
        title: "Edits from what happened",
        summary: "The recording is ground truth; the cursor, zooms and steps are derived from it.",
        points: [
          { label: "Observation log", text: "Pointer, clicks and the accessibility element under each, recorded beside the video." },
          { label: "Explained zooms", text: "The camera frames the control that was clicked, and every zoom says why — with Don’t zoom beside it." },
          { label: "Any source", text: "A display, a window followed as it moves, an area, or an iPhone or iPad by cable — from the notch or the menu bar." },
        ],
        media: [
          { src: "/images/projects/soredemo/steps-and-zooms.jpg", caption: "The editor on a real take: the Steps lane names what was pressed; the Zooms panel says why each click was framed" },
          { src: "/images/projects/soredemo/notch-open.jpg", caption: "The notch, opened: Screen, Window, Area or iPhone, then Record" },
        ],
      },
      {
        title: "Your agent cuts the video",
        diagram: { name: "soredemo-flow", caption: "One take keeps two records; the agent works from what was derived, and every edit it makes lands in the editor as one undo step" },
        points: [
          { label: "Agent tab", text: "Your own agent reads every step and word, then cuts scenes, layers, captions and a colour grade — and watches what it made." },
          { label: "Every edit undoable", text: "One undo step, named for whoever made it and why; a whole turn reverts at once." },
          { label: "CLI & MCP", text: "Read-only tools let an agent in a terminal read a project and propose cuts that a person accepts." },
        ],
      },
      {
        title: "Finishing",
        points: [
          { label: "Polish", text: "The camera bubble moves away from the cursor, music ducks under speech, silences cut themselves, captions are timed word by word on device." },
          { label: "Export", text: "H.264, HEVC, ProRes or GIF at 16:9, 9:16 or 1:1 — or a step-by-step guide, a walkthrough, a Final Cut Pro timeline." },
          { label: "Private, native", text: "No account, no upload, no key held. Swift and SwiftUI with zero dependencies, in public beta." },
        ],
        media: [
          { src: "/images/projects/soredemo/export-settings.jpg", caption: "Export settings, with the size and time estimated on this Mac before you commit" },
          { src: "/images/projects/soredemo/features.jpg", caption: "soredemo.dev, the project’s site" },
        ],
      },
    ],
    tech: ["Swift 6", "SwiftUI", "ScreenCaptureKit", "AVFoundation", "Core Image", "Metal", "SpeechAnalyzer", "MCP"],
    github: "https://github.com/soredemo-dev/soredemo",
    demo: "https://soredemo.dev",
    demoLabel: "soredemo.dev",
    video: null,
    thumb: "/images/projects/soredemo/zoom.jpg",
    accent: "from-slate-500 to-zinc-600",
  },
  {
    id: "toneleak",
    role: "Independent researcher",
    period: "Aug. 2026 – present",
    team: "Individual",
    metrics: [
      { value: "99.3%", label: "intended-tone balanced accuracy (chance 33.3%)" },
      { value: "87.3%", label: "source combination still decodable (chance 50%)" },
      { value: "2,040", label: "published Fx embeddings audited" },
    ],
    title: "ToneLeak",
    shortDesc: "Does guitar tone transfer steal your touch? — independent research",
    overview: "Ongoing independent research: do guitar-tone models change only the requested production tone — or also the playing that should stay the player’s own, like bends, vibrato, attack and dynamics?",
    story: [
      {
        title: "The method",
        diagram: { name: "toneleak-design", caption: "The pilot audit: the same playing through three amp models, then probes on the embeddings and a reference swap downstream" },
        points: [
          { label: "Counterfactual ground truth", text: "A deterministic effect applied to the exact same DI performance, so nothing about the playing can differ." },
          { label: "Public-model audit", text: "340 matched contents across two source combinations, 680 DI renders through three OpenAmp models, 2,040 published Fx embeddings." },
        ],
      },
      {
        title: "What the pilot found",
        points: [
          { label: "Tone-informative", text: "Intended tone decodes at 99.3% balanced accuracy (chance 33.3%)." },
          { label: "Not source-invariant", text: "The source combination stays decodable: 87.3% overall, 94.3–100% within a fixed tone." },
          { label: "Causal", text: "Swapping the reference, query and tone fixed, shifts RMS envelopes by 3.83 dB (95% CI 3.28–4.39)." },
        ],
      },
      {
        title: "A negative result",
        points: [
          { label: "Projection", text: "Removing five source-predictive dimensions cuts source accuracy from 82.6% to 47.3%." },
          { label: "Its cost", text: "Same-DI target error rises 53–78% — so it is not a mitigation, and is reported as one that failed." },
          { label: "Scope", text: "Player, guitar, pickup and session stay confounded; no claim of pure performer leakage." },
        ],
      },
    ],
    tech: ["Python", "PyTorch", "scikit-learn", "librosa", "NumPy"],
    github: "https://github.com/missing-fundamental/ToneLeak",
    demo: null,
    video: null,
    thumb: "/images/projects/toneleak.jpg",
    accent: "from-rose-500 to-orange-500",
  },
  {
    id: "oops",
    role: "Solo developer",
    period: "Jul. 2026",
    team: "Individual",
    metrics: [
      { value: "4", label: "verbs: run, diff, undo, commit" },
      { value: "O(1)", label: "undo on both backends" },
      { value: "2", label: "backends: Linux OverlayFS, macOS APFS" },
    ],
    title: "oops",
    shortDesc: "Any command can be undone — a sandbox layer for the AI-agent era",
    overview: "A command-line safety layer in Rust: any command runs in a copy-on-write sandbox, and nothing touches your files until you say so — so a coding agent can run at full speed without permission-prompt fatigue. Published on crates.io as oops-sh.",
    story: [
      {
        title: "Four verbs",
        points: [
          { label: "oops run", text: "Executes any command inside a lightweight copy-on-write sandbox." },
          { label: "oops diff", text: "Shows what it created, modified or deleted; --porcelain is a stable, sorted interface for scripts and agents." },
          { label: "oops undo · commit", text: "Throw it all away, or keep it." },
        ],
      },
      {
        title: "Two backends, honest guarantees",
        points: [
          { label: "Linux", text: "Rootless OverlayFS in a nested user namespace the command cannot dismantle — “it never happened”." },
          { label: "macOS", text: "APFS clonefile snapshot and restore — “it can always be put back”. O(1) undo on both." },
          { label: "Anywhere else", text: "It refuses to run rather than run unsandboxed." },
        ],
      },
    ],
    tech: ["Rust", "OverlayFS", "Linux namespaces", "APFS"],
    github: "https://github.com/itsYoga/oops",
    demo: null,
    links: [{ label: "crates.io", href: "https://crates.io/crates/oops-sh" }],
    video: null,
    thumb: "/images/projects/oops.jpg",
    accent: "from-zinc-600 to-slate-800",
  },
  {
    id: "ghote",
    period: "2025",
    title: "Ghote Notes",
    shortDesc: "Local-first, AI-powered note-taking for macOS",
    overview:
      "Privacy-focused note-taking app with Tauri 2.0 and React 19. Features Obsidian-compatible markdown, Gemini AI integration, Lexical editor with slash commands, D3.js knowledge graph, local RAG with Transformers.js, and real-time collaboration.",
    tech: ["Tauri", "React", "Rust", "D3.js", "Supabase"],
    github: "https://github.com/Ghote-notes",
    demo: "https://ghote.dev",
    video: "/videos/ghote-demo.mp4",
    thumb: "/images/projects/ghote.jpg",
    accent: "from-green-500 to-emerald-500",
  },
];
