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
  warning: "#b7791f",
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const subtitles = {
  question:
    "The tax question is: is this just a loan, or does Malaysian tax law still care?",
  facts:
    "ABC Sdn. Bhd. has a 31 December 2026 year end. On 1 August 2026, ABC gives Mr Lee an interest-free RM120,000 advance from retained earnings.",
  role: "Mr Lee is a director, an executive director employee, and holds 40% of ABC.",
  documents:
    "The loan agreement is signed, and the board resolution was prepared the day before. The case assumes all Companies Act approvals and requirements were satisfied.",
  retained:
    "Second, where did the money come from? PR 8/2015 says internal funds include retained earnings. ABC used retained earnings entirely.",
  qualifying:
    "First, is the borrower within the director-loan rule? Mr Lee holds 40%, and under the case assumptions he is a qualifying director under the Malaysian tax definition.",
  internalFunds:
    "ABC used retained earnings entirely.",
  conclusion:
    "Third, was interest charged? No. For this case, section 140B deems interest income to the company.",
};

const PrototypeShell: React.FC<{
  heading: string;
  subtitle: string;
  source?: string;
  children: React.ReactNode;
}> = ({ heading, subtitle, source, children }) => {
  return (
    <AbsoluteFill className="prototype-shell">
      <div className="prototype-safe">
        <div className="prototype-heading">{heading}</div>
        <div className="prototype-stage">{children}</div>
        <div className="prototype-subtitle">{subtitle}</div>
        {source ? <div className="prototype-source">{source}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

const useEntrance = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping: 24,
      stiffness: 105,
      mass: 0.9,
    },
  });
};

const QuestionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const entrance = useEntrance();
  const line = interpolate(frame, [26, 92], [0, 1], clamp);

  return (
    <PrototypeShell heading="Director Loan Question" subtitle={subtitles.question}>
      <div
        className="prototype-question"
        style={{
          opacity: entrance,
          transform: `translateY(${interpolate(entrance, [0, 1], [30, 0], clamp)}px)`,
        }}
      >
        <div className="prototype-eyebrow">Malaysian tax explainer</div>
        <h1>Can a company lend money to its director?</h1>
        <div className="prototype-question-line">
          <span style={{ width: `${line * 100}%` }} />
        </div>
      </div>
    </PrototypeShell>
  );
};

const CaseIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const card = useEntrance(4);
  const documentOpacity = interpolate(frame, [126, 158], [0, 1], clamp);

  return (
    <PrototypeShell
      heading="The Case"
      subtitle={
        frame < 126
          ? `${subtitles.facts} ${subtitles.role}`
          : subtitles.documents
      }
      source="Case facts; HASiL PR 8/2015, para. 4.2.1"
    >
      <div className="prototype-case-grid">
        <EntityPanel
          title="ABC Sdn. Bhd."
          meta="31 Dec 2026 year end"
          tone={palette.company}
          progress={card}
        />
        <div className="prototype-case-center">
          <div className="prototype-date-pill">1 August 2026</div>
          <div className="prototype-case-arrow" />
          <div
            className="prototype-doc-strip"
            style={{
              opacity: documentOpacity,
              transform: `translateY(${interpolate(documentOpacity, [0, 1], [18, 0], clamp)}px)`,
            }}
          >
            <span>Loan agreement signed</span>
            <span>Board resolution prepared</span>
          </div>
        </div>
        <EntityPanel
          title="Mr Lee"
          meta="Executive director, 40%"
          tone={palette.person}
          progress={card}
        />
      </div>
    </PrototypeShell>
  );
};

const AdvanceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = useEntrance();
  const transfer = interpolate(frame, [28, 146], [0, 1], clamp);
  const pulse = Math.sin((frame / fps) * Math.PI * 2) * 0.5 + 0.5;

  return (
    <PrototypeShell
      heading="Interest-Free Advance"
      subtitle={subtitles.facts}
      source="Case facts; HASiL PR 8/2015, para. 4.2.1"
    >
      <div className="prototype-transfer-grid">
        <MiniEntity label="ABC Sdn. Bhd." tone={palette.company} progress={entrance} />
        <div className="prototype-transfer-track">
          <div className="prototype-track-line" />
          <div
            className="prototype-money"
            style={{
              opacity: interpolate(frame, [12, 32], [0, 1], clamp),
              transform: `translateX(${interpolate(transfer, [0, 1], [-340, 340], clamp)}px) scale(${interpolate(pulse, [0, 1], [0.99, 1.02], clamp)})`,
            }}
          >
            RM120,000
          </div>
        </div>
        <MiniEntity label="Mr Lee" tone={palette.person} progress={entrance} />
      </div>
      <div className="prototype-note-row">
        <span>Interest-free advance</span>
        <span>From retained earnings</span>
      </div>
    </PrototypeShell>
  );
};

const SourceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const reserve = interpolate(frame, [20, 72], [0, 1], clamp);
  const label = interpolate(frame, [48, 76], [0, 1], clamp);

  return (
    <PrototypeShell
      heading="Source of Funds"
      subtitle={subtitles.retained}
      source="HASiL PR 8/2015, para. 4.2.1"
    >
      <div className="prototype-source-layout">
        <div className="prototype-company-reserve">
          <div className="prototype-building">
            <span />
            <span />
            <span />
          </div>
          <div className="prototype-reserve-box">
            <div
              className="prototype-reserve-fill"
              style={{ height: `${reserve * 100}%` }}
            />
            <strong>Retained earnings</strong>
          </div>
        </div>
        <div
          className="prototype-source-result"
          style={{
            opacity: label,
            transform: `translateY(${interpolate(label, [0, 1], [20, 0], clamp)}px)`,
          }}
        >
          Internal funds
        </div>
      </div>
    </PrototypeShell>
  );
};

const QualifyingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [18, 112], [0, 0.4], clamp);
  const check = interpolate(frame, [70, 96], [0, 1], clamp);

  return (
    <PrototypeShell
      heading="Borrower Test"
      subtitle={subtitles.qualifying}
      source="HASiL PR 8/2015, para. 3.5; source map notes subsection 75A(2)"
    >
      <div className="prototype-test-layout">
        <div
          className="prototype-ring"
          style={
            { "--ring-progress": `${progress * 100}%` } as React.CSSProperties
          }
        >
          <div>
            <strong>40%</strong>
            <span>holding</span>
          </div>
        </div>
        <div
          className="prototype-test-card"
          style={{
            opacity: check,
            transform: `translateY(${interpolate(check, [0, 1], [22, 0], clamp)}px)`,
          }}
        >
          <span>Step 1</span>
          <strong>Qualifying director under the Malaysian tax definition</strong>
        </div>
      </div>
    </PrototypeShell>
  );
};

const InternalFundsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const stepOne = interpolate(frame, [18, 48], [0, 1], clamp);
  const stepTwo = interpolate(frame, [36, 56], [0, 1], clamp);
  const stepThree = interpolate(frame, [58, 78], [0, 1], clamp);

  return (
    <PrototypeShell
      heading="Funds Test"
      subtitle={subtitles.internalFunds}
      source="HASiL PR 8/2015, para. 4.2.1"
    >
      <div className="prototype-flow-horizontal">
        <FlowCard label="Retained earnings" index="1" progress={stepOne} />
        <FlowConnector progress={stepTwo} />
        <FlowCard label="Internal funds" index="2" progress={stepThree} emphasized />
      </div>
    </PrototypeShell>
  );
};

const ConclusionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const ledger = interpolate(frame, [24, 54], [0, 1], clamp);
  const conclusion = interpolate(frame, [62, 92], [0, 1], clamp);

  return (
    <PrototypeShell
      heading="Company Tax Conclusion"
      subtitle={subtitles.conclusion}
      source="HASiL PR 8/2015, paras. 4.1 and 5.1"
    >
      <div className="prototype-conclusion-grid">
        <div className="prototype-interest-toggle">
          <span>Interest charged?</span>
          <strong>No</strong>
        </div>
        <div
          className="prototype-ledger-result"
          style={{
            opacity: ledger,
            transform: `translateY(${interpolate(ledger, [0, 1], [22, 0], clamp)}px)`,
          }}
        >
          <span>ABC tax computation</span>
          <strong>Deemed interest income</strong>
        </div>
        <div
          className="prototype-section-result"
          style={{
            opacity: conclusion,
            transform: `translateY(${interpolate(conclusion, [0, 1], [22, 0], clamp)}px)`,
          }}
        >
          Section 140B may apply
        </div>
      </div>
    </PrototypeShell>
  );
};

const EntityPanel: React.FC<{
  title: string;
  meta: string;
  tone: string;
  progress: number;
}> = ({ title, meta, tone, progress }) => {
  return (
    <div
      className="prototype-entity-panel"
      style={{
        borderTopColor: tone,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [28, 0], clamp)}px)`,
      }}
    >
      <div className="prototype-entity-icon" style={{ backgroundColor: tone }} />
      <strong>{title}</strong>
      <span>{meta}</span>
    </div>
  );
};

const MiniEntity: React.FC<{
  label: string;
  tone: string;
  progress: number;
}> = ({ label, tone, progress }) => {
  return (
    <div
      className="prototype-mini-entity"
      style={{
        borderTopColor: tone,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [24, 0], clamp)}px)`,
      }}
    >
      <div style={{ backgroundColor: tone }} />
      <strong>{label}</strong>
    </div>
  );
};

const FlowCard: React.FC<{
  index: string;
  label: string;
  progress: number;
  emphasized?: boolean;
}> = ({ index, label, progress, emphasized = false }) => {
  return (
    <div
      className={emphasized ? "prototype-flow-card emphasized" : "prototype-flow-card"}
      style={{
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [24, 0], clamp)}px)`,
      }}
    >
      <span>{index}</span>
      <strong>{label}</strong>
    </div>
  );
};

const FlowConnector: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <div className="prototype-flow-connector" style={{ opacity: progress }}>
      <span style={{ width: `${progress * 100}%` }} />
    </div>
  );
};

export const PrototypeComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <QuestionScene />
      </Sequence>
      <Sequence from={150} durationInFrames={240}>
        <CaseIntroScene />
      </Sequence>
      <Sequence from={390} durationInFrames={210}>
        <AdvanceScene />
      </Sequence>
      <Sequence from={600} durationInFrames={180}>
        <SourceScene />
      </Sequence>
      <Sequence from={780} durationInFrames={210}>
        <QualifyingScene />
      </Sequence>
      <Sequence from={990} durationInFrames={180}>
        <InternalFundsScene />
      </Sequence>
      <Sequence from={1170} durationInFrames={180}>
        <ConclusionScene />
      </Sequence>
    </AbsoluteFill>
  );
};
