import React, { useEffect, useRef, useState } from "react"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import useBaseUrl from "@docusaurus/useBaseUrl"
import styles from "./index.module.css"

// The home page is told like a film: a cold open, a reveal, three chapters, a montage and the end credits.

const Icon = ({ d, className }) => (
  <svg viewBox="0 0 24 24" className={className || styles.icon} aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ICONS = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
  history: "M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2",
  sliders: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4",
  github: "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  split: "M3 5h18v14H3zM12 5v14",
  command: "M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z",
  update: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5",
  discord: "M8 12h.01M16 12h.01M7.5 7.5c3-1.3 6-1.3 9 0M7.5 16.5c3 1.3 6 1.3 9 0M5 17c-1.5-3-2-6.5-.5-10 1.5-.8 3-1.3 4.5-1.5l.8 1.6M19 17c1.5-3 2-6.5.5-10-1.5-.8-3-1.3-4.5-1.5l-.8 1.6M5 17c1.3 1 2.8 1.7 4.3 2l.9-1.7M19 17c-1.3 1-2.8 1.7-4.3 2l-.9-1.7",
  sparkle: "M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z",
  bolt: "M13 3L5 13.5h6L10 21l8-10.5h-6z",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v6M14 17h6",
  tag: "M3 12.6V4a1 1 0 0 1 1-1h8.6a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.6 8.6a1 1 0 0 1-1.4 0l-7.4-7.4a1 1 0 0 1-.3-.7zM8 8h.01",
  play: "M7 4v16l13-8z",
}

// The montage: two rows of features that drift past like film frames.
const MONTAGE = [
  [
    ["search", "Search & replace", "Every script at once, with regex. Replace All is one undo step."],
    ["history", "Script history", "Every version, a side-by-side diff and one-click restore."],
    ["play", "Play tests", "Play, Run and Stop in Bloxcode. Click an error to open the line."],
    ["sliders", "Properties", "Colors, sizes, attributes and tags without leaving the editor."],
    ["github", "GitHub", "Publish your scripts in one click. Works with Rojo too."],
    ["box", "Wally packages", "Knit, Fusion, Promise and thousands more with one click."],
  ],
  [
    ["bolt", "Remote map", "Every RemoteEvent and who fires it, with warnings for unchecked data."],
    ["grid", "Templates", "Shop, saving, checkpoints and rounds, ready to go."],
    ["sparkle", "12 themes", "Any accent color, your fonts, or import a VS Code theme."],
    ["split", "Split editor", "Two scripts side by side."],
    ["command", "Command palette", "Every action, one shortcut away."],
    ["tag", "Tags & attributes", "Every tag and attribute in your place, in one list."],
    ["discord", "Discord presence", "Show what you're building."],
    ["update", "Updates itself", "New versions install on startup."],
  ],
]

// Subtitles shown while the editor rolls into frame.
const SUBTITLES = [
  "This is your game.",
  "Every script. Live-synced with Studio.",
  "Typed, tested and versioned.",
  "In an editor that feels like VS Code.",
]

const CLAUDE_TOOLS = [
  "get_explorer · scripts",
  "read_scripts · Main, DataService",
  "create_tree · Workspace.Coins",
  "create_instance · ServerScriptService.CoinSpawner",
  "get_diagnostics · no problems",
  "start_playtest · 15 s · 0 errors",
]

const SCENES = [
  { title: "Install", text: "Run the installer. The Studio plugin sets itself up." },
  { title: "Code Mode", text: "In Studio, open Plugins → Bloxcode and turn on Code Mode." },
  { title: "Action", text: "Double-click a script. It opens in Bloxcode, and every keystroke lands in Studio." },
]

const CREDITS = [
  ["Directed by", "You"],
  ["Editor", "Monaco, the heart of VS Code"],
  ["Type checking", "luau-lsp"],
  ["Linting", "Selene"],
  ["Co-starring", "Claude"],
  ["Packages", "Wally"],
  ["Version control", "GitHub"],
  ["Studio plugin", "CodeBridge"],
  ["Hosted on", "Cloudflare Workers"],
  ["Docs built with", "Moonwave"],
  ["Price of admission", "Free and open source"],
]

const PLATFORMS = {
  windows: { label: "Windows", href: "/download/windows" },
  mac: { label: "macOS", href: "/download/mac" },
}

// Picks the right download for the visitor. Server render shows Windows, the browser corrects it.
function usePlatform() {
  const [platform, setPlatform] = useState("windows")
  useEffect(() => {
    const ua = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent
    if (/mac/i.test(ua)) setPlatform("mac")
  }, [])
  return platform
}

// True once the element has scrolled into view (stays true).
function useInView(threshold = 0.3) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return undefined
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [seen, threshold])
  return [ref, seen]
}

// Writes how far a tall section has been scrolled through (0..1) into its --p CSS variable.
function useScrollProgress(onProgress) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, total > 0 ? -r.top / total : 0))
      el.style.setProperty("--p", p.toFixed(4))
      if (onProgress) onProgress(p)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame) }
  }, [onProgress])
  return ref
}

const DOWNLOAD_ICON = (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 6.5L8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function Window({ src, alt, className }) {
  return (
    <div className={`${styles.window} ${className || ""}`}>
      <div className={styles.windowBar}><span /><span /><span /></div>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

function ColdOpen({ main }) {
  const logo = useBaseUrl("img/logo.png")
  return (
    <section className={styles.cold}>
      <div className={styles.flare} aria-hidden="true" />
      <div className={styles.coldInner}>
        <p className={`${styles.presents} ${styles.seq1}`}>Bloxcode presents</p>
        <img src={logo} alt="" className={`${styles.coldLogo} ${styles.seq2}`} />
        <h1 className={`${styles.coldTitle} ${styles.seq3}`}>
          Roblox code,
          <br />
          <span className={styles.red}>the way it should feel.</span>
        </h1>
        <p className={`${styles.coldSub} ${styles.seq4}`}>
          A modern editor for Roblox Studio. Live sync, real Luau type checking, play tests, GitHub and Claude built in.
        </p>
        <div className={`${styles.ctas} ${styles.seq5}`}>
          <a className={`${styles.btn} ${styles.btnPrimary}`} href={main.href}>{DOWNLOAD_ICON}Download for {main.label}</a>
          <Link className={`${styles.btn} ${styles.btnGhost}`} to="/changelog">
            <span className={styles.newDot} /> New in 2.3: a new look in red
          </Link>
        </div>
      </div>
      <div className={`${styles.scrollCue} ${styles.seq6}`} aria-hidden="true"><span>Scroll to begin</span><i /></div>
    </section>
  )
}

function Reveal() {
  const [sub, setSub] = useState(0)
  const ref = useScrollProgress(React.useCallback((p) => setSub(Math.min(SUBTITLES.length - 1, Math.floor(p * SUBTITLES.length * 1.05))), []))
  return (
    <section ref={ref} className={styles.reveal}>
      <div className={styles.revealStage}>
        <div className={styles.revealFrame}>
          <Window src={useBaseUrl("img/editor.png")} alt="Bloxcode with a script, the Explorer and the Output panel" />
        </div>
        <p className={styles.subtitle} key={sub}>{SUBTITLES[sub]}</p>
      </div>
    </section>
  )
}

function Chapter({ n, time, label, title, children, media, flip }) {
  const [ref, seen] = useInView(0.25)
  return (
    <section ref={ref} className={`${styles.chapter} ${flip ? styles.flip : ""} ${seen ? styles.in : ""}`}>
      <div className={styles.chapterText}>
        <div className={styles.slate}><span className={styles.slateNum}>Chapter {n}</span><span className={styles.timecode}>{time}</span></div>
        <p className={styles.chapterLabel}>{label}</p>
        <h2 className={styles.chapterTitle}>{title}</h2>
        {children}
      </div>
      <div className={styles.chapterMedia}>{media}</div>
    </section>
  )
}

function ClaudeScene() {
  const [ref, seen] = useInView(0.35)
  return (
    <div ref={ref} className={`${styles.chat} ${seen ? styles.playing : ""}`} aria-label="Example chat with Claude">
      <div className={styles.chatUser}>Add a coin system: coins spawn on the map and the count shows in the leaderboard.</div>
      <div className={styles.chatTools}>
        {CLAUDE_TOOLS.map((t, i) => <span key={t} style={{ "--i": i }}>{t}</span>)}
      </div>
      <div className={styles.chatClaude}>Done. Coins spawn every 5 seconds and add 1 to <code>leaderstats.Coins</code>. I ran a play test: no errors.</div>
    </div>
  )
}

function Montage() {
  const [ref, seen] = useInView(0.2)
  return (
    <section ref={ref} className={`${styles.montage} ${seen ? styles.in : ""}`}>
      <div className={styles.titleCard}>
        <p className={styles.chapterLabel}>Also starring</p>
        <h2 className={styles.bigTitle}>Everything the Studio editor can't do.</h2>
      </div>
      {MONTAGE.map((row, r) => (
        <div key={r} className={`${styles.reel} ${r ? styles.reelBack : ""}`}>
          <div className={styles.reelTrack}>
            {[...row, ...row].map(([icon, title, text], i) => (
              <div key={i} className={styles.frame} aria-hidden={i >= row.length}>
                <Icon d={ICONS[icon]} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className={styles.stats}>
        <div><b>38</b><span>tools for Claude</span></div>
        <div><b>12</b><span>color themes</span></div>
        <div><b>1 click</b><span>play tests and GitHub</span></div>
        <div><b>0 €</b><span>free and open source</span></div>
      </div>
    </section>
  )
}

function Setup() {
  const [ref, seen] = useInView(0.3)
  return (
    <section ref={ref} className={`${styles.setup} ${seen ? styles.in : ""}`}>
      <div className={styles.titleCard}>
        <p className={styles.chapterLabel}>Setup</p>
        <h2 className={styles.bigTitle}>Three scenes to your first take.</h2>
      </div>
      <div className={styles.strip}>
        {SCENES.map((s, i) => (
          <div key={s.title} className={styles.scene} style={{ "--i": i }}>
            <span className={styles.sceneNum}>Scene {i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Credits({ main }) {
  const [ref, seen] = useInView(0.3)
  const logo = useBaseUrl("img/logo.png")
  return (
    <section ref={ref} className={`${styles.credits} ${seen ? styles.rolling : ""}`}>
      <div className={styles.roll} aria-label="Credits">
        <div className={styles.rollTrack}>
          {CREDITS.map(([role, name]) => (
            <div key={role} className={styles.credit}><span>{role}</span><b>{name}</b></div>
          ))}
        </div>
      </div>
      <div className={styles.finale}>
        <img src={logo} alt="" className={styles.finaleLogo} />
        <h2 className={styles.bigTitle}>Your next scene starts here.</h2>
        <p>Install, turn on Code Mode, done. Free, open source, and it keeps itself up to date.</p>
        <div className={styles.ctas}>
          <a className={`${styles.btn} ${styles.btnPrimary}`} href={main.href}>{DOWNLOAD_ICON}Download for {main.label}</a>
          <Link className={`${styles.btn} ${styles.btnGhost}`} to="/docs/intro">Read the docs</Link>
        </div>
        <p className={styles.fine}>{main.label === "macOS" ? <a href="/download/windows">Also for Windows</a> : <a href="/download/mac">Also for Mac</a>} · Not affiliated with Roblox Corporation</p>
      </div>
    </section>
  )
}

export default function Home() {
  const platform = usePlatform()
  const main = PLATFORMS[platform]
  const [js, setJs] = useState(false)
  useEffect(() => setJs(true), [])
  return (
    <Layout title="The modern code editor for Roblox Studio" description="Bloxcode is a modern editor for Roblox Studio: live sync, real Luau type checking, play tests, search across all scripts, GitHub and Claude built in.">
      <main className={`${styles.page} ${js ? styles.js : ""}`}>
        <div className={styles.grain} aria-hidden="true" />
        <ColdOpen main={main} />
        <Reveal />

        <Chapter
          n="01" time="00:01:12:08" label="Luau type checking" title="Catch the bug before the take."
          media={<Window src={useBaseUrl("img/problems.png")} alt="A type error and the Problems panel" />}
        >
          <p className={styles.chapterBody}>Errors while you type, hover docs for the whole Roblox API, autocomplete that knows your Explorer, Go to Definition and Rename across scripts.</p>
          <Link to="/docs/luau" className={styles.more}>How it works →</Link>
        </Chapter>

        <Chapter
          n="02" time="00:02:47:19" label="Claude" title="Your co-star writes code, too." flip
          media={<ClaudeScene />}
        >
          <p className={styles.chapterBody}>Chat with Claude inside Bloxcode. It reads your game, writes the scripts, builds GUIs, runs play tests and fixes its own errors while you watch every change. Each change is one undo step in Studio.</p>
          <Link to="/docs/claude" className={styles.more}>How it works →</Link>
        </Chapter>

        <Chapter
          n="03" time="00:04:03:02" label="Explorer" title="Your whole game. One right-click."
          media={<Window src={useBaseUrl("img/explorer.png")} alt="Context menu in the Bloxcode Explorer" />}
        >
          <p className={styles.chapterBody}>The same structure as Studio. Create scripts, RemoteEvents or folders here and they appear in Studio instantly. Drag and drop to move, error counts next to every script.</p>
          <Link to="/docs/explorer" className={styles.more}>How it works →</Link>
        </Chapter>

        <Montage />
        <Setup />
        <Credits main={main} />
      </main>
    </Layout>
  )
}
