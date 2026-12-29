import { AbsoluteFill, Audio, Composition, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import aptivTimeline from "./aptiv-timeline.json";
import inspireTimeline from "./inspire-timeline.json";
import supplyChainXTimeline from "./supplychainx-timeline.json";

// The footage fills the frame. The caption bar sits below it, so it never covers the interface.
const FPS = 30;
const WIDTH = 1920;
const FOOTAGE_HEIGHT = 1080;
const BAR_HEIGHT = 120;
const FOOTAGE_SCALE = 1.5; // recorded in a 1280 x 720 window at 1.5x
const END_HOLD_FRAMES = 30;
const CLICK_FRAMES = 14;

type Timeline = {
  footage: string;
  audio: string; // narration and music, already mixed
  frames: number;
  scenes: { frame: number; label: string; role: string }[];
  cursor: number[][]; // [frame, x, y]
  clicks: number[][];
};

type DemoProps = { project: string; accent: string; timeline: Timeline };

function lastIndexAt(points: number[][], frame: number) {
  let low = 0;
  let high = points.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (points[middle][0] <= frame) low = middle;
    else high = middle - 1;
  }
  return low;
}

function Cursor({ timeline, accent }: { timeline: Timeline; accent: string }) {
  const frame = useCurrentFrame();
  const index = lastIndexAt(timeline.cursor, frame);
  const from = timeline.cursor[index];
  const to = timeline.cursor[index + 1] ?? from;
  // Points are only logged while the pointer moves; a long gap means it stayed still.
  const progress = to[0] > from[0] && to[0] - from[0] < 4 ? Math.max(0, Math.min(1, (frame - from[0]) / (to[0] - from[0]))) : 0;
  const x = (from[1] + (to[1] - from[1]) * progress) * FOOTAGE_SCALE;
  const y = (from[2] + (to[2] - from[2]) * progress) * FOOTAGE_SCALE;
  const click = timeline.clicks.find(([at]) => frame >= at && frame < at + CLICK_FRAMES);
  const press = click ? interpolate(frame - click[0], [0, 3, CLICK_FRAMES], [1, 0.84, 1]) : 1;

  return (
    <>
      {click && (
        <div
          style={{
            position: "absolute",
            left: click[1] * FOOTAGE_SCALE - 44,
            top: click[2] * FOOTAGE_SCALE - 44,
            width: 88,
            height: 88,
            borderRadius: "50%",
            border: `5px solid ${accent}`,
            opacity: interpolate(frame - click[0], [0, CLICK_FRAMES], [0.95, 0]),
            transform: `scale(${interpolate(frame - click[0], [0, CLICK_FRAMES], [0.25, 1])})`,
          }}
        />
      )}
      <svg width={42} height={54} viewBox="0 0 28 36" style={{ position: "absolute", left: x - 3, top: y - 3, transform: `scale(${press})`, transformOrigin: "3px 3px", filter: "drop-shadow(0 3px 5px rgba(0,0,0,.35))" }}>
        <path d="M2 2v25l6.4-5.8 4.3 10 4.6-2-4.3-9.8 8.8-.6L2 2z" fill="#171717" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </>
  );
}

function CaptionBar({ project, accent, timeline }: DemoProps) {
  const frame = useCurrentFrame();
  const { scenes } = timeline;
  const end = timeline.frames;
  const current = Math.max(0, scenes.findLastIndex((scene) => scene.frame <= frame));
  const scene = scenes[current];
  const enter = interpolate(frame - scene.frame, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: BAR_HEIGHT, background: "#171717", color: "#f7f6f3", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div style={{ display: "flex", gap: 6, height: 8 }}>
        {scenes.map((item, index) => {
          const next = scenes[index + 1]?.frame ?? end;
          const fill = interpolate(frame, [item.frame, next], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={item.frame} style={{ flex: next - item.frame, background: "#3a3a3a" }}>
              <div style={{ width: `${fill}%`, height: "100%", background: accent }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 28, height: BAR_HEIGHT - 8, padding: "0 48px" }}>
        <span style={{ background: accent, color: "#171717", fontSize: 26, fontWeight: 700, padding: "9px 18px", whiteSpace: "nowrap" }}>{scene.role}</span>
        <span style={{ flex: 1, fontSize: 40, fontWeight: 700, letterSpacing: "-.015em", whiteSpace: "nowrap", opacity: enter, transform: `translateY(${(1 - enter) * 12}px)` }}>{scene.label}</span>
        <span style={{ color: "#bdbbb6", fontSize: 26, whiteSpace: "nowrap" }}>{project}</span>
        <span style={{ fontSize: 26, fontWeight: 700, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{current + 1} / {scenes.length}</span>
      </div>
    </div>
  );
}

function ProjectDemo(props: DemoProps) {
  const { timeline, accent } = props;
  return (
    <AbsoluteFill style={{ background: "#171717" }}>
      <div style={{ position: "absolute", inset: `0 0 ${BAR_HEIGHT}px`, overflow: "hidden" }}>
        <OffthreadVideo muted src={staticFile(timeline.footage)} style={{ width: WIDTH, height: FOOTAGE_HEIGHT }} />
        <Cursor timeline={timeline} accent={accent} />
      </div>
      <CaptionBar {...props} />
      <Audio src={staticFile(timeline.audio)} />
    </AbsoluteFill>
  );
}

const demos: { id: string; props: DemoProps }[] = [
  { id: "AptivDemo", props: { project: "Aptiv Quiz", accent: "#ff6a33", timeline: aptivTimeline } },
  { id: "InspireDemo", props: { project: "Inspire Environment", accent: "#ff6a33", timeline: inspireTimeline } },
  { id: "SupplyChainXDemo", props: { project: "SupplyChainX", accent: "#ff6a33", timeline: supplyChainXTimeline } },
];

export function ProjectDemoCompositions() {
  return (
    <>
      {demos.map(({ id, props }) => (
        <Composition key={id} id={id} component={ProjectDemo} durationInFrames={props.timeline.frames + END_HOLD_FRAMES} fps={FPS} width={WIDTH} height={FOOTAGE_HEIGHT + BAR_HEIGHT} defaultProps={props} />
      ))}
    </>
  );
}
