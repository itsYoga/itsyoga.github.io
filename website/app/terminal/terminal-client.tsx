"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Folder, GitBranch, Maximize2, Minimize2, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { projects as projectData, type Project } from "@/data/projects";
import { awards, education, experience, languages } from "@/data/profile";
import { skills as skillData } from "@/data/skills";
import { pages as sitePages, site, socials as siteSocials } from "@/data/site";
import { joinEmail } from "@/lib/email";

type Cwd = "~" | "~/projects";
type Line = { id: number; content: React.ReactNode };

const projectMap: Record<string, Project> = Object.fromEntries(
  projectData.map((p) => [p.id, p])
);

const socials: Record<string, string> = {
  github: siteSocials.github,
  linkedin: siteSocials.linkedin,
  instagram: siteSocials.instagram,
  spotify: siteSocials.spotify,
  resume: site.resume,
};

const pageMap: Record<string, string> = Object.fromEntries(
  sitePages.map((p) => [p.label.toLowerCase(), p.href])
);

const ROOT_FILES = ["about.txt", "experience.txt", "contact.txt", "resume.pdf"] as const;

const COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cd",
  "pwd",
  "cat",
  "open",
  "skills",
  "experience",
  "wwdc",
  "neofetch",
  "fastfetch",
  "contact",
  "resume",
  "history",
  "date",
  "uname",
  "echo",
  "clear",
  "exit",
  "sudo",
];

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "ls projects",
  "cat riffnode",
  "skills",
  "experience",
  "wwdc",
  "neofetch",
  "contact",
  "open resume",
];

const ANSI_SWATCHES = [
  "bg-zinc-700",
  "bg-rose-400",
  "bg-emerald-400",
  "bg-amber-400",
  "bg-sky-400",
  "bg-violet-400",
  "bg-cyan-400",
  "bg-zinc-200",
];

function formatLoginDate() {
  return new Date().toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function PromptLabel({ cwd, ok }: { cwd: Cwd; ok: boolean }) {
  const displayPath = cwd === "~" ? "~/portfolio" : "~/portfolio/projects";
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap select-none shrink-0">
      <span className="text-sky-400 font-medium">{displayPath}</span>
      <span className="hidden sm:inline-flex items-center gap-1 text-zinc-500 text-xs">
        <GitBranch className="w-3 h-3 text-violet-400/80" aria-hidden="true" />
        <span className="text-violet-300/80">main</span>
      </span>
      <span className={ok ? "text-emerald-400 font-semibold" : "text-rose-400 font-semibold"}>
        ❯
      </span>
    </span>
  );
}

export default function Terminal() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState<Cwd>("~");
  const [lastOk, setLastOk] = useState(true);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [expanded, setExpanded] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const cwdRef = useRef<Cwd>("~");
  const lastOkRef = useRef(true);
  const historyRef = useRef<string[]>([]);

  const print = useCallback((content: React.ReactNode) => {
    setLines((prev) => [...prev, { id: idRef.current++, content }]);
  }, []);

  const link = (href: string, label: string) => (
    <a
      href={href}
      target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-300 hover:decoration-sky-300 transition-colors !min-h-0 !min-w-0"
    >
      {label}
    </a>
  );

  // Ref for recursive clickable triggers inside rendered terminal output
  const runRef = useRef<(cmd: string) => void>(() => {});

  const cmdButton = (cmd: string, label?: string, className = "") => (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        runRef.current(cmd);
      }}
      className={`text-left hover:underline underline-offset-4 cursor-pointer !min-h-0 !min-w-0 ${className}`}
    >
      {label ?? cmd}
    </button>
  );

  const renderProjectCard = (p: Project) => (
    <div className="my-1.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 sm:p-4 space-y-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-zinc-100 font-semibold text-[15px]">{p.title}</span>
          {p.award && (
            <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-400/10 text-amber-300 border border-amber-400/25">
              {p.award}
            </span>
          )}
        </div>
        {p.period && <span className="text-xs text-zinc-500 tabular-nums">{p.period}</span>}
      </div>

      <p className="text-zinc-300 leading-relaxed">{p.overview}</p>

      {p.metrics && p.metrics.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {p.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-2"
            >
              <span className="text-emerald-400 font-semibold">{m.value}</span>
              <span className="block text-xs text-zinc-400 mt-0.5 leading-snug">{m.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 pt-0.5">
        {p.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-[11px] rounded-md bg-white/[0.05] text-zinc-300 border border-white/[0.06]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs border-t border-white/[0.06]">
        {cmdButton(`open ${p.id}`, "→ open case study", "text-emerald-400")}
        {p.github && link(p.github, "github")}
        {p.demo && link(p.demo, p.demoLabel ?? "live demo")}
        {p.links?.map((l) => (
          <span key={l.href}>{link(l.href, l.label.toLowerCase())}</span>
        ))}
      </div>
    </div>
  );

  const renderWelcome = useCallback(() => {
    return (
      <div className="mb-4 space-y-3">
        <p className="text-xs text-zinc-500 tabular-nums">
          Last login: {formatLoginDate()} on ttys001
        </p>
        <div className="border-l-2 border-emerald-400/70 pl-3.5 py-0.5 space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-zinc-100 font-semibold tracking-tight">YuJia Liang</span>
            <span className="text-xs text-zinc-500">Taipei, Taiwan</span>
          </div>
          <p className="text-xs sm:text-[13px] text-zinc-400">
            ML &amp; Systems Engineer · Apple Platforms · Computer Vision &amp; Audio
          </p>
        </div>
        <p className="text-xs sm:text-[13px] text-zinc-500">
          Type{" "}
          {cmdButton("help", "help", "text-amber-300")}
          {" "}to explore, press{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[11px] text-zinc-300">
            Tab
          </kbd>
          {" "}to autocomplete, or click any suggestion below.
        </p>
      </div>
    );
  }, []);

  useEffect(() => {
    print(renderWelcome());
  }, [print, renderWelcome]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  // Inline zsh-autosuggestions style ghost completion
  const suggestion = useMemo(() => {
    if (!input) return "";
    const hasTrailingSpace = /\s$/.test(input);
    const trimmed = input.trimStart();
    const parts = trimmed.split(/\s+/);

    if (parts.length === 1 && !hasTrailingSpace) {
      const prefix = parts[0].toLowerCase();
      const match = COMMANDS.find((c) => c.startsWith(prefix) && c !== prefix);
      return match ? match.slice(prefix.length) : "";
    }

    const cmd = parts[0].toLowerCase();
    const partial = hasTrailingSpace ? "" : parts[parts.length - 1].toLowerCase();
    let pool: string[] = [];

    if (cmd === "open") {
      pool = [...Object.keys(projectMap), ...Object.keys(socials), ...Object.keys(pageMap)];
    } else if (cmd === "cat") {
      pool =
        cwd === "~/projects"
          ? Object.keys(projectMap)
          : [...Object.keys(projectMap), ...ROOT_FILES];
    } else if (cmd === "cd") {
      pool = cwd === "~" ? ["projects"] : ["..", "~"];
    } else if (cmd === "ls") {
      pool = cwd === "~" ? ["projects", "-la"] : ["-la"];
    } else if (cmd === "sudo") {
      pool = ["hire-me"];
    }

    if (!partial) return "";
    const match = pool.find((p) => p.toLowerCase().startsWith(partial) && p.toLowerCase() !== partial);
    return match ? match.slice(partial.length) : "";
  }, [input, cwd]);

  const execute = (raw: string): { ok: boolean; output: React.ReactNode } => {
    const trimmed = raw.trim();
    if (!trimmed) return { ok: true, output: null };

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(" ");
    const currentCwd = cwdRef.current;

    switch (cmd) {
      case "help":
        return {
          ok: true,
          output: (
            <div className="space-y-1.5 py-0.5">
              {[
                ["whoami", "profile overview"],
                ["ls [-la | projects]", "list files or projects"],
                ["cd <dir>", "change directory (projects, .., ~)"],
                ["cat <file|project>", "read a file or project case study (e.g. cat riffnode)"],
                ["open <target>", "navigate to a project, page, resume, or profile"],
                ["skills", "technical stack (synced with /about)"],
                ["experience", "work & teaching experience"],
                ["wwdc", "WWDC26 Swift Student Challenge & press"],
                ["neofetch", "system & profile summary"],
                ["contact", "email and social links"],
                ["sudo hire-me", "try it"],
                ["clear / exit", "clear screen (^L) or return home"],
              ].map(([c, desc]) => {
                const clickable = c.split(" ")[0];
                const isDirect = !c.includes("<") && !c.includes("[") && clickable !== "clear";
                return (
                  <div key={c} className="grid grid-cols-[12rem_1fr] sm:grid-cols-[13.5rem_1fr] gap-2">
                    <span className="text-amber-300">
                      {isDirect
                        ? cmdButton(c === "sudo hire-me" ? "sudo hire-me" : clickable, c, "text-amber-300")
                        : c}
                    </span>
                    <span className="text-zinc-400">{desc}</span>
                  </div>
                );
              })}
            </div>
          ),
        };

      case "whoami":
        return {
          ok: true,
          output: (
            <div className="space-y-1.5 py-0.5">
              <p className="text-zinc-100">
                <span className="font-semibold">YuJia Liang</span> — ML &amp; Systems Engineer · Apple Platforms · Computer Vision &amp; Audio
              </p>
              <p className="text-zinc-300">
                Incoming M.S. in CSIE, National Cheng Kung University (starting Sep. 2027) · B.S. in CSE, National Taiwan Ocean University (Class of 2026).
              </p>
              <p className="text-zinc-400">
                Apple WWDC26 Swift Student Challenge Winner · former ITRI AI Research Intern · iOS Teaching Assistant.
              </p>
              <p className="text-zinc-500 text-xs pt-0.5">
                Next: {cmdButton("ls projects", "ls projects", "text-amber-300")} ·{" "}
                {cmdButton("cat experience.txt", "cat experience.txt", "text-amber-300")} ·{" "}
                {cmdButton("open resume", "open resume", "text-amber-300")}
              </p>
            </div>
          ),
        };

      case "pwd":
        return {
          ok: true,
          output: (
            <p className="text-zinc-300">
              {currentCwd === "~" ? "/Users/yujia/portfolio" : "/Users/yujia/portfolio/projects"}
            </p>
          ),
        };

      case "cd": {
        const target = arg.replace(/\/$/, "");
        if (!target || target === "~" || target === "/Users/yujia/portfolio") {
          cwdRef.current = "~";
          setCwd("~");
          return { ok: true, output: null };
        }
        if (target === "projects" || target === "~/projects" || target === "./projects") {
          cwdRef.current = "~/projects";
          setCwd("~/projects");
          return { ok: true, output: null };
        }
        if (target === ".." && currentCwd === "~/projects") {
          cwdRef.current = "~";
          setCwd("~");
          return { ok: true, output: null };
        }
        if (target === ".." || target === ".") {
          return { ok: true, output: null };
        }
        return {
          ok: false,
          output: <p className="text-rose-400">cd: no such directory: {arg}</p>,
        };
      }

      case "ls": {
        const showLong = args.includes("-la") || args.includes("-l") || args.includes("-a");
        const listProjects =
          currentCwd === "~/projects" ||
          args.some((a) => a === "projects" || a === "projects/");

        if (listProjects) {
          return {
            ok: true,
            output: (
              <div className="space-y-1.5 py-0.5">
                {projectData.map((p) => (
                  <div
                    key={p.id}
                    className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] gap-2 items-baseline"
                  >
                    <span className="text-amber-300 font-medium">
                      {cmdButton(`cat ${p.id}`, p.id, "text-amber-300")}
                    </span>
                    <span className="text-zinc-400">
                      {p.shortDesc}
                      {p.award && (
                        <span className="ml-2 text-xs text-emerald-400">[{p.award}]</span>
                      )}
                    </span>
                  </div>
                ))}
                <p className="text-zinc-500 text-xs pt-1">
                  click a project to inspect, or run{" "}
                  {cmdButton("cat riffnode", "cat riffnode", "text-amber-300")} /{" "}
                  {cmdButton("open riffnode", "open riffnode", "text-sky-400")}
                </p>
              </div>
            ),
          };
        }

        if (showLong) {
          return {
            ok: true,
            output: (
              <div className="space-y-0.5 text-xs sm:text-[13px] tabular-nums">
                <p className="text-zinc-500">total 5</p>
                <p>
                  <span className="text-zinc-500">drwxr-xr-x  yujia  </span>
                  {cmdButton("ls projects", "projects/", "text-sky-400 font-medium")}
                </p>
                {ROOT_FILES.map((file) => (
                  <p key={file}>
                    <span className="text-zinc-500">-rw-r--r--  yujia  </span>
                    {cmdButton(
                      file === "resume.pdf" ? "open resume" : `cat ${file}`,
                      file,
                      "text-zinc-200"
                    )}
                  </p>
                ))}
              </div>
            ),
          };
        }

        return {
          ok: true,
          output: (
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {cmdButton("ls projects", "projects/", "text-sky-400 font-medium")}
              {ROOT_FILES.map((file) => (
                <span key={file}>
                  {cmdButton(
                    file === "resume.pdf" ? "open resume" : `cat ${file}`,
                    file,
                    "text-zinc-200"
                  )}
                </span>
              ))}
            </div>
          ),
        };
      }

      case "cat": {
        if (!arg) {
          return { ok: false, output: <p className="text-rose-400">cat: missing file operand</p> };
        }
        const normalized = arg.replace(/^projects\//, "").replace(/\.md$/, "").toLowerCase();

        if (projectMap[normalized]) {
          return { ok: true, output: renderProjectCard(projectMap[normalized]) };
        }

        if (normalized === "about.txt" || normalized === "about") {
          const universityEdu = education.slice(0, 2);
          return {
            ok: true,
            output: (
              <div className="space-y-2 py-0.5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Education</p>
                  {universityEdu.map((edu) => (
                    <p key={edu.school} className="text-zinc-200">
                      {edu.school} — {edu.degree} ({edu.period})
                    </p>
                  ))}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Awards</p>
                  {awards.map((a) => (
                    <p key={a.title} className="text-zinc-300">
                      <span className="text-amber-300">{a.date}</span> · {a.title}
                    </p>
                  ))}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Languages</p>
                  <p className="text-zinc-300">
                    {languages
                      .map((l) => `${l.name} (${l.note ? `${l.level}, ${l.note}` : l.level})`)
                      .join(" · ")}
                  </p>
                </div>
              </div>
            ),
          };
        }

        if (normalized === "experience.txt" || normalized === "experience") {
          return {
            ok: true,
            output: (
              <div className="space-y-3 py-0.5">
                {experience.map((exp) => (
                  <div key={`${exp.company}-${exp.period}`} className="border-l border-white/15 pl-3 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-zinc-100 font-medium">{exp.role}</span>
                      <span className="text-xs text-zinc-500 tabular-nums">{exp.period}</span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      {exp.company}
                      {exp.department ? ` · ${exp.department}` : ""} ({exp.location})
                    </p>
                    {exp.highlights.length > 0 && (
                      <ul className="space-y-1 pt-0.5 text-zinc-300 text-xs sm:text-[13px]">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-emerald-400/80 select-none">–</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ),
          };
        }

        if (normalized === "contact.txt" || normalized === "contact") {
          const email = joinEmail();
          return {
            ok: true,
            output: (
              <div className="space-y-1 py-0.5">
                {[
                  ["email", link(`mailto:${email}`, email)],
                  ["website", link(site.url, "yujialiang.com")],
                  ["github", link(socials.github, "github.com/itsYoga")],
                  ["linkedin", link(socials.linkedin, "linkedin.com/in/yujia-liang")],
                  ["instagram", link(socials.instagram, "@yogaliang0702")],
                  ["location", <span key="loc" className="text-zinc-300">Taipei, Taiwan</span>],
                ].map(([k, v]) => (
                  <div key={String(k)} className="grid grid-cols-[6.5rem_1fr] gap-2">
                    <span className="text-zinc-500">{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            ),
          };
        }

        if (normalized === "resume.pdf" || normalized === "resume") {
          return {
            ok: true,
            output: (
              <p className="text-zinc-400">
                resume.pdf is a binary PDF —{" "}
                {cmdButton("open resume", "open resume", "text-amber-300")} or{" "}
                {link(site.resume, "download YuJia_resume.pdf")}
              </p>
            ),
          };
        }

        if (normalized === "projects" || normalized === "projects/") {
          return {
            ok: false,
            output: (
              <p className="text-zinc-400">
                cat: projects: is a directory — try{" "}
                {cmdButton("ls projects", "ls projects", "text-amber-300")}
              </p>
            ),
          };
        }

        return {
          ok: false,
          output: <p className="text-rose-400">cat: {arg}: no such file or project</p>,
        };
      }

      case "experience":
      case "exp":
        return execute("cat experience.txt");

      case "skills":
        return {
          ok: true,
          output: (
            <div className="space-y-1.5 py-0.5">
              {Object.entries(skillData).map(([category, items]) => (
                <div
                  key={category}
                  className="grid grid-cols-1 sm:grid-cols-[10.5rem_1fr] gap-0.5 sm:gap-2"
                >
                  <span className="text-amber-300 text-xs sm:text-[13px]">{category}</span>
                  <span className="text-zinc-300 text-xs sm:text-[13px] leading-relaxed">
                    {items.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          ),
        };

      case "open": {
        if (!arg) {
          return {
            ok: false,
            output: <p className="text-rose-400">open: missing target — try open riffnode</p>,
          };
        }
        const key = arg.toLowerCase();
        if (projectMap[key]) {
          router.push(`/portfolio/${key}`);
          return { ok: true, output: <p className="text-zinc-400">opening /portfolio/{key}…</p> };
        }
        if (socials[key]) {
          window.open(socials[key], "_blank", "noopener,noreferrer");
          return { ok: true, output: <p className="text-zinc-400">opening {key}…</p> };
        }
        if (pageMap[key]) {
          router.push(pageMap[key]);
          return { ok: true, output: <p className="text-zinc-400">opening {pageMap[key]}…</p> };
        }
        return {
          ok: false,
          output: (
            <p className="text-rose-400">
              open: {arg}: not found — try{" "}
              {cmdButton("ls projects", "ls projects", "text-amber-300")}
            </p>
          ),
        };
      }

      case "wwdc": {
        const riffnode = projectMap.riffnode;
        return {
          ok: true,
          output: (
            <div className="space-y-2 py-0.5">
              <p className="text-emerald-400 font-medium">
                Apple WWDC26 Swift Student Challenge — Winner
              </p>
              <p className="text-zinc-300 leading-relaxed">
                Selected as one of 350 winners worldwide for RiffNode, an on-device guitar effects
                studio built natively with Swift 6, AVAudioEngine, Accelerate/vDSP, and Apple
                Foundation Models.
              </p>
              {riffnode?.news && riffnode.news.length > 0 && (
                <div className="text-xs text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-zinc-500">press ({riffnode.news.length}):</span>
                  {riffnode.news.map((n, i) => (
                    <span key={n.href}>
                      {link(n.href, n.label)}
                      {i < riffnode.news!.length - 1 && (
                        <span className="ml-2 text-zinc-600">·</span>
                      )}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs text-zinc-500">
                inspect: {cmdButton("cat riffnode", "cat riffnode", "text-amber-300")} ·{" "}
                {cmdButton("open riffnode", "open riffnode", "text-sky-400")}
              </p>
            </div>
          ),
        };
      }

      case "neofetch":
      case "fastfetch":
        return {
          ok: true,
          output: (
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-7 py-1">
              <pre
                aria-hidden="true"
                className="text-sky-400/90 text-xs leading-snug select-none hidden sm:block"
              >{`   ╭───────────╮
   │  ❯_       │
   │  YuJia    │
   │  NTOU '26 │
   ╰───────────╯
   WWDC26 Winner`}</pre>
              <div className="space-y-1 text-xs sm:text-[13px]">
                <p className="font-semibold text-zinc-100">
                  yujia<span className="text-zinc-500">@</span>yujialiang.com
                </p>
                <p className="text-zinc-700 select-none">──────────────────────────</p>
                {[
                  ["role", "ML & Systems Engineer · Apple Platforms"],
                  ["edu", "Incoming M.S. @ NCKU CSIE (Sep. 2027) · B.S. @ NTOU CS '26"],
                  ["award", "Apple WWDC26 Swift Student Challenge Winner"],
                  ["exp", "iOS TA @ NTOU · AI Research Intern @ ITRI"],
                  ["langs", "Mandarin · English (TOEFL 110 / TOEIC 920) · 日本語 (N3)"],
                  ["projects", `${projectData.length} featured (${projectData.map((p) => p.id).join(", ")})`],
                  ["shell", "zsh · PortfolioOS"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-2">
                    <span className="text-amber-300 font-medium">{k}</span>
                    <span className="text-zinc-300">{v}</span>
                  </div>
                ))}
                <div className="flex items-center gap-1.5 pt-2" aria-hidden="true">
                  {ANSI_SWATCHES.map((cls) => (
                    <span key={cls} className={`w-4 h-2.5 rounded-[3px] ${cls}`} />
                  ))}
                </div>
              </div>
            </div>
          ),
        };

      case "contact":
        return execute("cat contact.txt");

      case "resume":
        return execute("open resume");

      case "date":
        return { ok: true, output: <p className="text-zinc-300">{new Date().toString()}</p> };

      case "uname":
        return {
          ok: true,
          output: (
            <p className="text-zinc-300">
              PortfolioOS · Next.js 16 · static export · handcrafted in Taipei
            </p>
          ),
        };

      case "echo":
        return { ok: true, output: <p className="text-zinc-200">{arg}</p> };

      case "history":
        return {
          ok: true,
          output: (
            <div className="space-y-0.5 tabular-nums">
              {historyRef.current.map((h, i) => (
                <p key={i} className="text-zinc-400">
                  <span className="text-zinc-600 inline-block w-8 text-right mr-3">{i + 1}</span>
                  {h}
                </p>
              ))}
            </div>
          ),
        };

      case "sudo":
        if (arg.toLowerCase() === "hire-me" || arg.toLowerCase() === "hire me") {
          const email = joinEmail();
          return {
            ok: true,
            output: (
              <div className="space-y-1">
                <p className="text-emerald-400">[sudo] permission granted ✓</p>
                <p className="text-zinc-200">
                  Reach me at {link(`mailto:${email}`, email)} or{" "}
                  {link(socials.linkedin, "LinkedIn")}.
                </p>
              </div>
            ),
          };
        }
        return {
          ok: false,
          output: (
            <p className="text-rose-400">
              yujia is not in the sudoers file. This incident will be reported.
            </p>
          ),
        };

      case "clear":
        setLines([]);
        return { ok: true, output: null };

      case "exit":
        router.push("/");
        return { ok: true, output: <p className="text-zinc-400">logout</p> };

      default:
        return {
          ok: false,
          output: (
            <p className="text-rose-400">
              zsh: command not found: {cmdRaw} — type{" "}
              {cmdButton("help", "help", "text-amber-300")}
            </p>
          ),
        };
    }
  };

  const runCommand = (raw: string) => {
    const promptCwd = cwdRef.current;
    const promptOk = lastOkRef.current;
    const trimmed = raw.trim();

    if (trimmed === "clear") {
      setLines([]);
      lastOkRef.current = true;
      setLastOk(true);
      setInput("");
      setHistoryIndex(-1);
      return;
    }

    print(
      <div className="flex items-baseline gap-2.5 leading-relaxed">
        <PromptLabel cwd={promptCwd} ok={promptOk} />
        <span className="text-zinc-100 break-all">{raw}</span>
      </div>
    );

    if (trimmed) {
      const nextHistory = [...historyRef.current, trimmed];
      historyRef.current = nextHistory;
      setHistory(nextHistory);
    }
    setHistoryIndex(-1);

    const { ok, output } = execute(raw);
    lastOkRef.current = ok;
    setLastOk(ok);
    if (output) {
      print(<div className="mt-1.5 mb-3.5 pl-0 sm:pl-1">{output}</div>);
    }
    setInput("");
    inputRef.current?.focus();
  };

  useEffect(() => {
    runRef.current = runCommand;
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const idx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(idx);
      setInput(history[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const idx = historyIndex + 1;
      if (idx >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(idx);
        setInput(history[idx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (suggestion) {
        setInput(input + suggestion);
      }
    } else if (e.key === "ArrowRight") {
      const el = inputRef.current;
      if (suggestion && el && el.selectionStart === input.length && el.selectionEnd === input.length) {
        e.preventDefault();
        setInput(input + suggestion);
      }
    } else if (e.key === "c" && e.ctrlKey) {
      e.preventDefault();
      print(
        <div className="flex items-baseline gap-2.5 mb-1">
          <PromptLabel cwd={cwdRef.current} ok={lastOkRef.current} />
          <span className="text-zinc-100">{input}</span>
          <span className="text-zinc-500">^C</span>
        </div>
      );
      lastOkRef.current = false;
      setLastOk(false);
      setInput("");
      setHistoryIndex(-1);
    } else if (e.key === "u" && e.ctrlKey) {
      e.preventDefault();
      setInput("");
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    } else if (e.key === "Escape" && expanded) {
      e.preventDefault();
      setExpanded(false);
    }
  };

  if (minimized) {
    return (
      <main className="min-h-[calc(100svh-2.75rem)] px-4 py-10 flex flex-col items-center justify-center gap-4">
        <p className="text-sm text-muted-foreground">Terminal minimized to dock.</p>
        <button
          type="button"
          onClick={() => {
            setMinimized(false);
            setTimeout(() => inputRef.current?.focus(), 50);
          }}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-white/10 bg-[#0d1117] text-zinc-100 shadow-2xl hover:border-white/25 transition-all cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <TerminalIcon className="w-4 h-4 text-zinc-400" />
          <span className="font-mono text-xs">
            yujia — {cwd === "~" ? "~/portfolio" : "~/portfolio/projects"} — zsh
          </span>
        </button>
      </main>
    );
  }

  return (
    <main
      className={`min-h-[calc(100svh-2.75rem)] flex items-center justify-center transition-all duration-300 ${
        expanded ? "p-2 sm:p-4" : "px-3 sm:px-6 py-6 sm:py-10"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full flex flex-col rounded-2xl border border-zinc-800/90 ring-1 ring-white/[0.06] bg-[#0b0f16]/95 backdrop-blur-2xl shadow-[0_28px_90px_-20px_rgba(0,0,0,0.65)] overflow-hidden transition-[max-width,height] duration-300 ${
          expanded
            ? "max-w-6xl h-[calc(100svh-4.5rem)]"
            : "max-w-4xl h-[min(76svh,640px)] min-h-[460px]"
        }`}
      >
        {/* macOS Window Titlebar */}
        <div className="relative flex items-center justify-between px-3.5 sm:px-4 h-11 bg-white/[0.03] border-b border-white/[0.07] select-none shrink-0">
          {/* Traffic lights */}
          <div className="group/lights flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/")}
              aria-label="Close terminal and return home"
              title="Close (back to Home)"
              className="w-3 h-3 rounded-full bg-[#ff5f56] ring-1 ring-black/25 grid place-items-center text-[9px] font-bold leading-none text-black/0 group-hover/lights:text-black/70 transition-colors cursor-pointer !min-h-0 !min-w-0"
            >
              ×
            </button>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize terminal"
              title="Minimize"
              className="w-3 h-3 rounded-full bg-[#ffbd2e] ring-1 ring-black/25 grid place-items-center text-[9px] font-bold leading-none text-black/0 group-hover/lights:text-black/70 transition-colors cursor-pointer !min-h-0 !min-w-0"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-label={expanded ? "Restore window size" : "Expand terminal"}
              title={expanded ? "Restore size" : "Expand window"}
              className="w-3 h-3 rounded-full bg-[#27c93f] ring-1 ring-black/25 grid place-items-center text-[9px] font-bold leading-none text-black/0 group-hover/lights:text-black/70 transition-colors cursor-pointer !min-h-0 !min-w-0"
            >
              +
            </button>
          </div>

          {/* Centered macOS path title */}
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-xs font-mono text-zinc-400 max-w-[58%] truncate">
            <Folder className="w-3.5 h-3.5 text-sky-400/80 shrink-0" aria-hidden="true" />
            <span className="truncate">
              yujia — {cwd === "~" ? "~/portfolio" : "~/portfolio/projects"} — zsh
            </span>
          </div>

          {/* Right titlebar actions */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setLines([
                  { id: idRef.current++, content: renderWelcome() },
                ]);
                lastOkRef.current = true;
                setLastOk(true);
                inputRef.current?.focus();
              }}
              aria-label="Reset terminal"
              title="Clear & reset"
              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer !min-h-0 !min-w-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-label={expanded ? "Restore window" : "Expand window"}
              title={expanded ? "Restore size (Esc)" : "Expand"}
              className="hidden sm:grid place-items-center p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer !min-h-0 !min-w-0"
            >
              {expanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Terminal Viewport */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          onClick={() => {
            if (window.getSelection()?.toString()) return;
            inputRef.current?.focus();
          }}
          className="terminal-scroll flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 font-mono text-[13px] sm:text-sm text-zinc-200 cursor-text leading-relaxed"
        >
          {lines.map((line) => (
            <div key={line.id}>{line.content}</div>
          ))}

          {/* Active Prompt + Ghost Autosuggestion */}
          <div className="flex items-center gap-2.5 pt-0.5">
            <PromptLabel cwd={cwd} ok={lastOk} />
            <div className="relative flex-1 min-w-0">
              {suggestion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center overflow-hidden text-[16px] sm:text-sm"
                >
                  <span className="invisible whitespace-pre">{input}</span>
                  <span className="text-zinc-600 whitespace-pre">{suggestion}</span>
                </div>
              )}
              <input
                ref={inputRef}
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="relative w-full bg-transparent outline-none text-zinc-100 caret-emerald-400 text-[16px] sm:text-sm"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                aria-label="Terminal command input"
              />
            </div>
          </div>
        </div>

        {/* Quick-Command Footer Bar */}
        <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2 bg-white/[0.025] border-t border-white/[0.07] shrink-0">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="shrink-0 px-2.5 py-1 rounded-md font-mono text-[11px] text-zinc-400 bg-white/[0.03] border border-white/[0.06] hover:text-zinc-100 hover:bg-white/[0.08] hover:border-white/15 transition-colors cursor-pointer !min-h-0 !min-w-0"
              >
                {cmd}
              </button>
            ))}
          </div>
          <span className="hidden lg:inline shrink-0 font-mono text-[11px] text-zinc-500">
            Tab complete · ↑↓ history · ^L clear
          </span>
        </div>
      </motion.div>
    </main>
  );
}
