/**
 * Whiteboard-style diagrams drawn in SVG: boxes and arrows with a slight hand
 * wobble, labels in Virgil — the only place the site uses it. Each diagram is
 * drawn from a project's real architecture, so it is data here, not a picture.
 */

type Box = {
  id: string;
  x: number;
  y: number;
  label: string;
  note?: string;
  /** Taller than one row, to take arrows from several rows head on. */
  h?: number;
  tone?: "plain" | "blue" | "red";
};

type Diagram = {
  width: number;
  height: number;
  /** Box width; wider where the labels are longer. */
  boxW: number;
  boxes: Box[];
  edges: [string, string][];
};

const BOX_H = 58;

// A deterministic wobble, so the server and the browser draw the same lines.
function wobble(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return (x - Math.floor(x) - 0.5) * 3;
}

/** A rectangle drawn twice, slightly off, the way a marker goes round a box. */
function sketchRect(cx: number, cy: number, w: number, h: number, seed: number) {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const t = cy - h / 2;
  const b = cy + h / 2;
  return [0, 1]
    .map((pass) => {
      const j = (k: number) => wobble(seed * 7 + pass * 31 + k);
      return `M${l + j(1)} ${t + j(2)} L${r + j(3)} ${t + j(4)} L${r + j(5)} ${b + j(6)} L${l + j(7)} ${b + j(8)} Z`;
    })
    .join(" ");
}

function arrow(from: Box, to: Box, w: number, seed: number) {
  const down = to.y > from.y;
  // Same column: straight up or down, edge to edge.
  if (Math.abs(from.x - to.x) < 1) {
    const fh = (from.h ?? BOX_H) / 2 + 6;
    const th = (to.h ?? BOX_H) / 2 + 8;
    const y1 = from.y + (down ? fh : -fh);
    const y2 = to.y + (down ? -th : th);
    const x = from.x + wobble(seed);
    const head = (dx: number) => `${x + dx} ${y2 + (down ? -10 : 10)}`;
    return { line: `M${x} ${y1} L${x} ${y2}`, head: `M${head(-6)} L${x} ${y2} L${head(6)}` };
  }
  // Level neighbours join side to side; a target well above or below is left
  // from the source's top or bottom edge, so the arrow never runs steeply
  // across the gap between two columns.
  const tall = (to.h ?? BOX_H) > BOX_H * 1.5;
  const steep = !tall && Math.abs(to.y - from.y) > 40;
  const x1 = steep ? from.x + w / 4 : from.x + w / 2 + 6;
  const y1 = steep ? from.y + (down ? BOX_H / 2 + 6 : -BOX_H / 2 - 6) : from.y;
  const x2 = to.x - w / 2 - 8;
  // Arrows from several rows meet one box at different heights, not one point.
  const y2 = tall ? from.y : to.y + Math.max(-BOX_H / 3, Math.min(BOX_H / 3, (from.y - to.y) * 0.2));
  // Bend towards the corner, the way a marker swings round to the next box.
  const mx = steep ? x1 + wobble(seed) * 2 : (x1 + x2) / 2 + wobble(seed) * 2;
  const my = steep ? y2 + wobble(seed + 1) * 2 : (y1 + y2) / 2 + wobble(seed + 1) * 2;
  const angle = Math.atan2(y2 - my, x2 - mx);
  const head = (da: number) => `${x2 - 11 * Math.cos(angle + da)} ${y2 - 11 * Math.sin(angle + da)}`;
  return {
    line: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`,
    head: `M${head(0.45)} L${x2} ${y2} L${head(-0.45)}`,
  };
}

const FILL = {
  plain: "transparent",
  blue: "color-mix(in oklch, var(--ink-blue) 12%, transparent)",
  red: "color-mix(in oklch, var(--ink-red) 12%, transparent)",
};

const STROKE = {
  plain: "currentColor",
  blue: "var(--ink-blue)",
  red: "var(--ink-red)",
};

const diagrams: Record<string, Diagram> = {
  // From the RiffNode README: the board, and what can set its knobs.
  "riffnode-signal-chain": {
    width: 1000,
    height: 300,
    boxW: 160,
    boxes: [
      { id: "guitar", x: 90, y: 60, label: "guitar & cable", note: "a resonant low-pass" },
      { id: "input", x: 280, y: 60, label: "input stage", note: "buffer · gate" },
      { id: "pedals", x: 470, y: 60, label: "pedals", note: "11 types · Audio Unit", tone: "blue" },
      { id: "amp", x: 660, y: 60, label: "amp", note: "5 classics · NAM", tone: "blue" },
      { id: "cab", x: 850, y: 60, label: "cabinet", note: "speaker or IR", tone: "blue" },
      { id: "ask", x: 90, y: 240, label: "“surf rock”", note: "a described sound" },
      { id: "assistant", x: 280, y: 240, label: "tone assistant", note: "Foundation Models" },
      { id: "clamp", x: 470, y: 240, label: "clamped", note: "every value in range", tone: "red" },
      { id: "lab", x: 660, y: 240, label: "signal lab", note: "a pedal's in vs out" },
    ],
    edges: [
      ["guitar", "input"],
      ["input", "pedals"],
      ["pedals", "amp"],
      ["amp", "cab"],
      ["ask", "assistant"],
      ["assistant", "clamp"],
      ["clamp", "pedals"],
      ["pedals", "lab"],
    ],
  },
  // From the Soredemo README and docs/PRODUCT.md: one take, two records, and what is made from them.
  "soredemo-flow": {
    width: 1000,
    height: 300,
    boxW: 160,
    boxes: [
      { id: "take", x: 90, y: 150, label: "a take", note: "notch · menu bar" },
      { id: "video", x: 470, y: 60, label: "video", note: "ScreenCaptureKit" },
      { id: "log", x: 280, y: 240, label: "observation log", note: "clicks · AX element" },
      { id: "derived", x: 470, y: 240, label: "derived", note: "cursor · zooms · steps", tone: "blue" },
      { id: "agent", x: 470, y: 150, label: "your agent", note: "Claude Code · Codex", tone: "blue" },
      { id: "editor", x: 660, y: 150, h: 238, label: "editor", note: "every edit undoable", tone: "red" },
      { id: "out", x: 850, y: 150, label: "export", note: "video · guide · FCP XML" },
    ],
    edges: [
      ["take", "video"],
      ["take", "log"],
      ["log", "derived"],
      ["derived", "agent"],
      ["video", "editor"],
      ["agent", "editor"],
      ["derived", "editor"],
      ["editor", "out"],
    ],
  },
  // From the ToneLeak README: the representation audit, then the trained model.
  "toneleak-design": {
    width: 1000,
    height: 300,
    boxW: 160,
    boxes: [
      { id: "contents", x: 90, y: 150, label: "340 contents", note: "Guitar-TECHS" },
      { id: "di", x: 280, y: 150, label: "680 DI clips", note: "2 source combinations" },
      { id: "clean", x: 470, y: 60, label: "clean", note: "OpenAmp", tone: "blue" },
      { id: "crunch", x: 470, y: 150, label: "crunch", note: "OpenAmp", tone: "blue" },
      { id: "high", x: 470, y: 240, label: "high gain", note: "OpenAmp", tone: "blue" },
      { id: "emb", x: 660, y: 150, label: "embeddings", note: "2,040 Fx · 64-dim" },
      { id: "probe", x: 850, y: 60, label: "probes", note: "linear and MLP", tone: "red" },
      { id: "model", x: 850, y: 240, label: "FiLM-GCN", note: "removal · swaps", tone: "red" },
    ],
    edges: [
      ["contents", "di"],
      ["di", "clean"],
      ["di", "crunch"],
      ["di", "high"],
      ["clean", "emb"],
      ["crunch", "emb"],
      ["high", "emb"],
      ["emb", "probe"],
      ["emb", "model"],
    ],
  },
  // From the volleyball-analysis README's pipeline.
  "volleyball-pipeline": {
    width: 1000,
    height: 300,
    boxW: 140,
    boxes: [
      { id: "video", x: 78, y: 150, label: "video", note: "one camera" },
      { id: "decode", x: 238, y: 150, label: "decode", note: "shots · motion" },
      { id: "court", x: 408, y: 60, label: "court", note: "follows the camera", tone: "blue" },
      { id: "ball", x: 408, y: 240, label: "ball", note: "VballNet", tone: "blue" },
      { id: "players", x: 584, y: 60, label: "players", note: "YOLO26s · BoT-SORT", tone: "blue" },
      { id: "flight", x: 760, y: 240, label: "3D flights", note: "ballistic fit", tone: "blue" },
      { id: "actions", x: 760, y: 60, label: "actions", note: "per player", tone: "blue" },
      { id: "rallies", x: 760, y: 150, label: "rallies", note: "own cues", tone: "blue" },
      { id: "review", x: 922, y: 150, h: 238, label: "review app", note: "React · FastAPI", tone: "red" },
    ],
    // A simplified reading of the README's graph: no edge is drawn that is not there.
    edges: [
      ["video", "decode"],
      ["decode", "court"],
      ["decode", "ball"],
      ["court", "players"],
      ["court", "flight"],
      ["ball", "flight"],
      ["players", "actions"],
      ["players", "rallies"],
      ["actions", "review"],
      ["rallies", "review"],
      ["flight", "review"],
    ],
  },
};

export default function SketchDiagram({ name, caption }: { name: string; caption: string }) {
  const d = diagrams[name];
  if (!d) return null;
  const byId = Object.fromEntries(d.boxes.map((b) => [b.id, b]));

  return (
    <figure className="text-foreground">
      {/* On a phone the drawing keeps a readable size and scrolls sideways. */}
      <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${d.width} ${d.height}`} role="img" aria-label={caption} className="w-full min-w-[640px] h-auto"
        style={{ fontFamily: "var(--font-virgil), cursive" }}>
        {d.edges.map(([a, b], i) => {
          const { line, head } = arrow(byId[a], byId[b], d.boxW, i + 3);
          return (
            <g key={`${a}-${b}`} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" opacity={0.75}>
              <path d={line} />
              <path d={head} />
            </g>
          );
        })}
        {d.boxes.map((box, i) => {
          const tone = box.tone ?? "plain";
          return (
            <g key={box.id}>
              <path
                d={sketchRect(box.x, box.y, d.boxW, box.h ?? BOX_H, i + 1)}
                fill={FILL[tone]}
                stroke={STROKE[tone]}
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
              <text x={box.x} y={box.note ? box.y - 2 : box.y + 6} textAnchor="middle" fontSize={19} fill="currentColor">
                {box.label}
              </text>
              {box.note && (
                <text x={box.x} y={box.y + 18} textAnchor="middle" fontSize={11.5} fill="currentColor" opacity={0.6}>
                  {box.note}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      </div>
      <figcaption className="mt-2 text-sm text-muted-foreground leading-relaxed">{caption}</figcaption>
    </figure>
  );
}
