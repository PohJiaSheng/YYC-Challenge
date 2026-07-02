import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const palette = {
  background: "#f6f3ee",
  ink: "#18212f",
  muted: "#667085",
  line: "#d7dbe0",
  panel: "#ffffff",
  company: "#245a74",
  person: "#7c5f2d",
  accent: "#1f8a70",
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const SceneShell: React.FC<{
  kicker: string;
  children: React.ReactNode;
}> = ({ kicker, children }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        color: palette.ink,
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div className="scene-safe">
        <div className="scene-kicker">{kicker}</div>
        {children}
      </div>
    </AbsoluteFill>
  );
};

const SceneOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 26,
      stiffness: 90,
      mass: 0.9,
    },
  });
  const lineProgress = interpolate(frame, [24, 82], [0, 1], clamp);

  return (
    <SceneShell kicker="Director Loan Technical Test">
      <div className="title-grid">
        <div
          className="title-block"
          style={{
            opacity: interpolate(titleSpring, [0, 1], [0, 1], clamp),
            transform: `translateY(${interpolate(titleSpring, [0, 1], [42, 0], clamp)}px)`,
          }}
        >
          <div className="eyebrow">Companies Act explainer</div>
          <h1>Can a company lend money to its director?</h1>
        </div>
        <div
          className="ledger-panel"
          style={{
            opacity: interpolate(frame, [28, 72], [0, 1], clamp),
            transform: `translateY(${interpolate(frame, [28, 72], [28, 0], clamp)}px)`,
          }}
        >
          <div className="ledger-row">
            <span>Company funds</span>
            <strong>Available</strong>
          </div>
          <div className="ledger-row">
            <span>Director advance</span>
            <strong>Review</strong>
          </div>
          <div className="ledger-row">
            <span>Tax position</span>
            <strong>Assess</strong>
          </div>
          <div className="ledger-line">
            <span style={{ width: `${lineProgress * 100}%` }} />
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

const SceneTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame;
  const cardSpring = spring({
    frame: Math.max(0, localFrame - 5),
    fps,
    config: {
      damping: 24,
      stiffness: 110,
      mass: 0.85,
    },
  });
  const transfer = interpolate(localFrame, [34, 104], [0, 1], clamp);
  const pulse = Math.sin((localFrame / fps) * Math.PI * 2) * 0.5 + 0.5;

  return (
    <SceneShell kicker="Scene 2 / Advance">
      <div className="transfer-layout">
        <EntityCard
          label="ABC Sdn. Bhd."
          sublabel="Company"
          tone={palette.company}
          progress={cardSpring}
        />
        <div className="transfer-track" aria-hidden="true">
          <div className="track-line" />
          <div
            className="money-pill"
            style={{
              opacity: interpolate(
                localFrame,
                [18, 36, 140],
                [0, 1, 1],
                clamp,
              ),
              transform: `translateX(${interpolate(transfer, [0, 1], [-330, 330], clamp)}px) scale(${interpolate(pulse, [0, 1], [0.98, 1.02], clamp)})`,
            }}
          >
            RM120,000
          </div>
        </div>
        <EntityCard
          label="Mr Lee"
          sublabel="Director"
          tone={palette.person}
          progress={cardSpring}
        />
      </div>
      <div
        className="note-stack"
        style={{
          opacity: interpolate(localFrame, [48, 66, 140], [0, 1, 1], clamp),
          transform: `translateY(${interpolate(localFrame, [48, 66], [24, 0], clamp)}px)`,
        }}
      >
        <div className="info-note">Interest-free advance</div>
        <div className="info-note muted">Source: Retained earnings</div>
      </div>
    </SceneShell>
  );
};

const EntityCard: React.FC<{
  label: string;
  sublabel: string;
  tone: string;
  progress: number;
}> = ({ label, sublabel, tone, progress }) => {
  return (
    <div
      className="entity-card"
      style={{
        borderTopColor: tone,
        opacity: interpolate(progress, [0, 1], [0, 1], clamp),
        transform: `translateY(${interpolate(progress, [0, 1], [24, 0], clamp)}px)`,
      }}
    >
      <div className="entity-icon" style={{ backgroundColor: tone }} />
      <div className="entity-label">{label}</div>
      <div className="entity-sub">{sublabel}</div>
    </div>
  );
};

const SceneThree: React.FC = () => {
  const frame = useCurrentFrame();
  const localFrame = frame;

  return (
    <SceneShell kicker="Scene 3 / Decision Flow">
      <div className="flow-wrap">
        <FlowStep
          index={1}
          text="Qualifying director?"
          frame={localFrame}
          start={6}
        />
        <FlowArrow frame={localFrame} start={26} />
        <FlowStep
          index={2}
          text="Internal funds?"
          frame={localFrame}
          start={34}
        />
        <FlowArrow frame={localFrame} start={50} />
        <FlowStep
          index={3}
          text="Section 140B may apply"
          frame={localFrame}
          start={58}
          emphasized
        />
      </div>
    </SceneShell>
  );
};

const FlowStep: React.FC<{
  index: number;
  text: string;
  frame: number;
  start: number;
  emphasized?: boolean;
}> = ({ index, text, frame, start, emphasized = false }) => {
  const progress = interpolate(frame, [start, start + 16], [0, 1], clamp);

  return (
    <div
      className={emphasized ? "flow-step emphasized" : "flow-step"}
      style={{
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [18, 0], clamp)}px)`,
      }}
    >
      <span>{index}</span>
      <strong>{text}</strong>
    </div>
  );
};

const FlowArrow: React.FC<{
  frame: number;
  start: number;
}> = ({ frame, start }) => {
  const progress = interpolate(frame, [start, start + 12], [0, 1], clamp);

  return (
    <div
      className="flow-arrow"
      style={{
        opacity: progress,
        transform: `scaleY(${interpolate(progress, [0, 1], [0.6, 1], clamp)})`,
      }}
    >
      ↓
    </div>
  );
};

export const MyComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <SceneOne />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <SceneTwo />
      </Sequence>
      <Sequence from={300} durationInFrames={150}>
        <SceneThree />
      </Sequence>
    </AbsoluteFill>
  );
};
