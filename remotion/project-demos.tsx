import {
  AbsoluteFill,
  Composition,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const WIDTH = 1280;
const HEIGHT = 800;
const FPS = 30;
const INTRO_FRAMES = 60;
const OUTRO_FRAMES = 60;

type DemoProps = {
  project: "Aptiv Quiz" | "Inspire Environment";
  eyebrow: string;
  headline: string;
  summary: string;
  accent: string;
  video: string;
  videoFrames: number;
  screenshots: [string, string];
  chapters: [string, string, string];
  closingTitle: string;
  closingSummary: string;
  openingFooter: string;
};

const aptiv: DemoProps = {
  project: "Aptiv Quiz",
  eyebrow: "INTERNAL ASSESSMENT PLATFORM",
  headline: "From question\nto result.",
  summary: "A three-question candidate flow, with scoring ready on submission.",
  accent: "#ff5a1f",
  video: "demos/aptiv-demo.mp4",
  videoFrames: 446,
  screenshots: ["projects/aptiv-question.webp", "projects/aptiv-dashboard.webp"],
  chapters: ["Answer a single-choice question", "Apply exact multi-answer scoring", "Submit and review the result"],
  closingTitle: "A clear result.\nReady to review.",
  closingSummary: "Candidates take the assessment. Admins manage questions and review results.",
  openingFooter: "CANDIDATE FLOW  →  ADMIN VIEW",
};

const inspire: DemoProps = {
  project: "Inspire Environment",
  eyebrow: "PRESENCE & ACTIVITY ATTENDANCE",
  headline: "Know who’s\non site.",
  summary: "Find a student, review an activity, and correct attendance in place.",
  accent: "#e4522c",
  video: "demos/inspire-demo.mp4",
  videoFrames: 408,
  screenshots: ["projects/inspire-presence.webp", "projects/inspire-attendance.webp"],
  chapters: ["Find a student in the register", "Review activity attendance", "Update a status and save"],
  closingTitle: "Presence and\nattendance, clear.",
  closingSummary: "Site check-ins and activity attendance stay distinct and easy to review.",
  openingFooter: "PRESENCE REGISTER  →  ACTIVITY ATTENDANCE",
};

const clip = { border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, overflow: "hidden" as const };
const font = "Arial, Helvetica, sans-serif";

function Opening({ data }: { data: DemoProps }) {
  const frame = useCurrentFrame();
  const titleY = interpolate(frame, [0, 18], [18, 0], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  const imageScale = interpolate(frame, [0, INTRO_FRAMES], [1.025, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#101114", color: "#f6f4f1", fontFamily: font, padding: "52px 72px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #37373b", paddingBottom: 18 }}>
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".18em" }}>{data.project.toUpperCase()}</span>
        <span style={{ color: "#a5a3a0", fontSize: 12, letterSpacing: ".1em" }}>PROJECT WALKTHROUGH&nbsp;&nbsp; / &nbsp;&nbsp;01</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "0.94fr 1.06fr", gap: 56, alignItems: "center", height: 620 }}>
        <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
          <span style={{ color: data.accent, fontSize: 13, fontWeight: 700, letterSpacing: ".13em" }}>{data.eyebrow}</span>
          <h1 style={{ whiteSpace: "pre-line", fontSize: 74, lineHeight: .98, letterSpacing: "-.065em", fontWeight: 650, margin: "22px 0 24px" }}>{data.headline}</h1>
          <p style={{ maxWidth: 420, color: "#b5b4b2", fontSize: 19, lineHeight: 1.5 }}>{data.summary}</p>
          <div style={{ width: 74, height: 4, background: data.accent, marginTop: 34 }} />
          <p style={{ marginTop: 19, color: "#88878a", fontSize: 12, letterSpacing: ".12em" }}>REAL PROJECT FOOTAGE&nbsp;&nbsp; · &nbsp;&nbsp;NO AUDIO</p>
        </div>
        <div style={{ position: "relative", height: 500 }}>
          <div style={{ ...clip, position: "absolute", width: 470, height: 294, top: 20, left: 12, transform: `rotate(-2deg) scale(${imageScale})`, boxShadow: "0 28px 80px rgba(0,0,0,.42)" }}>
            <Img src={staticFile(data.screenshots[0])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ ...clip, position: "absolute", width: 400, height: 250, right: 0, bottom: 16, transform: `rotate(2deg) scale(${imageScale})`, boxShadow: "0 28px 80px rgba(0,0,0,.5)" }}>
            <Img src={staticFile(data.screenshots[1])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <span style={{ position: "absolute", left: 0, bottom: -2, color: data.accent, fontSize: 12, fontWeight: 700, letterSpacing: ".12em" }}>{data.openingFooter}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 30, left: 72, right: 72, display: "flex", justifyContent: "space-between", color: "#77767a", fontSize: 11, letterSpacing: ".1em" }}>
        <span>HARIT ENNAIR&nbsp; / &nbsp;SELECTED WORK</span><span>01 — 03</span>
      </div>
    </AbsoluteFill>
  );
}

function Footage({ data }: { data: DemoProps }) {
  const frame = useCurrentFrame();
  const progress = frame / data.videoFrames;
  const chapterIndex = frame < data.videoFrames * .27 ? 0 : frame < data.videoFrames * .57 ? 1 : 2;

  return (
    <AbsoluteFill style={{ background: "#101114", color: "#f6f4f1", fontFamily: font }}>
      <div style={{ position: "absolute", left: 64, right: 64, top: 24, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: ".16em" }}>{data.project.toUpperCase()}</span>
        <span style={{ color: "#a5a3a0", fontSize: 12, letterSpacing: ".1em" }}>LIVE FLOW&nbsp;&nbsp; / &nbsp;&nbsp;02</span>
      </div>
      <div style={{ position: "absolute", left: 64, top: 58, width: 1152, height: 720, ...clip, boxShadow: "0 24px 65px rgba(0,0,0,.42)" }}>
        <OffthreadVideo src={staticFile(data.video)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: "auto 0 0", height: 112, background: "linear-gradient(transparent, rgba(7,8,11,.88))" }} />
        <div style={{ position: "absolute", left: 30, bottom: 26, display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ width: 4, height: 34, background: data.accent }} />
          <div>
            <span style={{ display: "block", color: "#c8c6c2", fontSize: 10, fontWeight: 700, letterSpacing: ".14em" }}>STEP 0{chapterIndex + 1}</span>
            <span style={{ display: "block", marginTop: 5, fontSize: 20, fontWeight: 600 }}>{data.chapters[chapterIndex]}</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: "rgba(255,255,255,.2)" }}>
          <div style={{ height: "100%", width: `${Math.min(100, progress * 100)}%`, background: data.accent }} />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 22, left: 64, right: 64, display: "flex", justifyContent: "space-between", color: "#77767a", fontSize: 11, letterSpacing: ".1em" }}>
        <span>SCREEN RECORDING&nbsp; / &nbsp;DEMO DATA</span><span>02 — 03</span>
      </div>
    </AbsoluteFill>
  );
}

function Closing({ data }: { data: DemoProps }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(frame, [0, 18], [14, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#101114", color: "#f6f4f1", fontFamily: font, padding: "52px 72px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #37373b", paddingBottom: 18 }}>
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: ".18em" }}>{data.project.toUpperCase()}</span>
        <span style={{ color: "#a5a3a0", fontSize: 12, letterSpacing: ".1em" }}>BUILT END TO END&nbsp;&nbsp; / &nbsp;&nbsp;03</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 56, alignItems: "center", height: 620, opacity, transform: `translateY(${y}px)` }}>
        <div>
          <span style={{ color: data.accent, fontSize: 13, fontWeight: 700, letterSpacing: ".13em" }}>THE OUTCOME</span>
          <h2 style={{ whiteSpace: "pre-line", fontSize: 62, lineHeight: 1, letterSpacing: "-.06em", fontWeight: 650, margin: "20px 0" }}>{data.closingTitle}</h2>
          <p style={{ maxWidth: 390, color: "#b5b4b2", fontSize: 18, lineHeight: 1.5 }}>{data.closingSummary}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 30, color: "#929195", fontSize: 12, letterSpacing: ".08em" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: data.accent }} />
            <span>REAL APPLICATION SCREENS</span>
          </div>
        </div>
        <div style={{ ...clip, boxShadow: "0 28px 80px rgba(0,0,0,.44)" }}>
          <Img src={staticFile(data.screenshots[1])} style={{ display: "block", width: "100%", height: "auto" }} />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 30, left: 72, right: 72, display: "flex", justifyContent: "space-between", color: "#77767a", fontSize: 11, letterSpacing: ".1em" }}>
        <span>HARIT ENNAIR&nbsp; / &nbsp;SELECTED WORK</span><span>03 — 03</span>
      </div>
    </AbsoluteFill>
  );
}

function ProjectDemo({ data }: { data: DemoProps }) {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}><Opening data={data} /></Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={data.videoFrames}><Footage data={data} /></Sequence>
      <Sequence from={INTRO_FRAMES + data.videoFrames} durationInFrames={OUTRO_FRAMES}><Closing data={data} /></Sequence>
    </AbsoluteFill>
  );
}

export function ProjectDemoCompositions() {
  return (
    <>
      <Composition id="AptivDemo" component={ProjectDemo} durationInFrames={INTRO_FRAMES + aptiv.videoFrames + OUTRO_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ data: aptiv }} />
      <Composition id="InspireDemo" component={ProjectDemo} durationInFrames={INTRO_FRAMES + inspire.videoFrames + OUTRO_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ data: inspire }} />
    </>
  );
}
