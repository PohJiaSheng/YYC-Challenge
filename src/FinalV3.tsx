import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { verifiedCueList, verifiedCues, verifiedDurationInFrames } from "./timingV3Verified";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const captions = [
  { start: verifiedCues.CASE_START, end: verifiedCues.RM120K_ADVANCE, text: ["Imagine this."] },
  {
    start: verifiedCues.RM120K_ADVANCE,
    end: verifiedCues.RETAINED_EARNINGS,
    text: ["ABC Sendirian Berhad gives its director, Mr Lee,", "an interest-free advance of RM120,000"],
  },
  {
    start: verifiedCues.RETAINED_EARNINGS,
    end: verifiedCues.THREE_QUESTIONS,
    text: ["from retained earnings. It looks simple, but Malaysian tax law", "may still require ABC to recognise interest income."],
  },
  { start: verifiedCues.THREE_QUESTIONS, end: verifiedCues.FIRST, text: ["To decide, ask three questions."] },
  {
    start: verifiedCues.FIRST,
    end: verifiedCues.SECOND,
    text: ["First: is Mr Lee a qualifying director?", "He holds forty percent of ABC and meets the definition under our case assumptions."],
  },
  {
    start: verifiedCues.SECOND,
    end: verifiedCues.THIRD,
    text: ["Second: where did the money come from?", "Retained earnings are internal funds, and ABC used internal funds entirely."],
  },
  { start: verifiedCues.THIRD, end: verifiedCues.SECTION_140B, text: ["Third: was interest charged?", "No."] },
  {
    start: verifiedCues.SECTION_140B,
    end: verifiedCues.CALCULATION_START,
    text: ["Therefore, section one-forty-B", "deems interest income to ABC."],
  },
  { start: verifiedCues.CALCULATION_START, end: verifiedCues.ALR_FIVE_PERCENT, text: ["Now, the calculation."] },
  {
    start: verifiedCues.ALR_FIVE_PERCENT,
    end: verifiedCues.ACTUAL_BNM_RATES,
    text: ["I will use an illustrative Average Lending Rate", "of five percent."],
  },
  {
    start: verifiedCues.ACTUAL_BNM_RATES,
    end: verifiedCues.AUGUST_TO_OCTOBER,
    text: ["In practice, ABC must use the actual monthly rates", "published by Bank Negara Malaysia."],
  },
  {
    start: verifiedCues.AUGUST_TO_OCTOBER,
    end: verifiedCues["120K_BALANCE"],
    text: ["The rule uses the outstanding balance", "at each month end."],
  },
  {
    start: verifiedCues["120K_BALANCE"],
    end: verifiedCues.FORMULA1_RM120K,
    text: ["From August to October, the balance is", "one hundred and twenty thousand ringgit."],
  },
  {
    start: verifiedCues.FORMULA1_RM120K,
    end: verifiedCues.FORMULA1_THREE_MONTHS,
    text: ["One hundred and twenty thousand, multiplied by five percent,", "multiplied by one twelfth,"],
  },
  {
    start: verifiedCues.FORMULA1_THREE_MONTHS,
    end: verifiedCues.FORMULA1_RESULT_RM1500,
    text: ["for three months,"],
  },
  {
    start: verifiedCues.FORMULA1_RESULT_RM1500,
    end: verifiedCues.REPAYMENT_RM20K,
    text: ["equals one thousand five hundred ringgit."],
  },
  {
    start: verifiedCues.REPAYMENT_RM20K,
    end: verifiedCues.NOVEMBER_AND_DECEMBER,
    text: ["Mr Lee repays twenty thousand ringgit", "on the fifteenth of November."],
  },
  {
    start: verifiedCues.NOVEMBER_AND_DECEMBER,
    end: verifiedCues["100THOUSAND"],
    text: ["The November and December balance therefore becomes", "one hundred thousand ringgit."],
  },
  {
    start: verifiedCues["100THOUSAND"],
    end: verifiedCues.FORMULA2_TWO_MONTHS,
    text: ["One hundred thousand, multiplied by five percent,", "multiplied by one twelfth,"],
  },
  {
    start: verifiedCues.FORMULA2_TWO_MONTHS,
    end: verifiedCues.FORMULA2_RESULT_RM833,
    text: ["for two months,"],
  },
  {
    start: verifiedCues.FORMULA2_RESULT_RM833,
    end: verifiedCues.TOTAL_RM2333,
    text: ["equals eight hundred and thirty-three ringgit", "and thirty-three sen."],
  },
  {
    start: verifiedCues.TOTAL_RM2333,
    end: verifiedCues.LATER_MONTHS_ONLY,
    text: ["The total illustrative deemed interest is", "two thousand three hundred and thirty-three ringgit and thirty-three sen."],
  },
  {
    start: verifiedCues.LATER_MONTHS_ONLY,
    end: verifiedCues.CONSEQUENCES,
    text: ["The repayment affects only the later month-end balances.", "It does not change the earlier calculation."],
  },
  { start: verifiedCues.CONSEQUENCES, end: verifiedCues.ABC, text: ["What are the consequences?"] },
  {
    start: verifiedCues.ABC,
    end: verifiedCues.SUPPORTING_RECORDS,
    text: ["ABC includes the deemed interest in its", "Year of Assessment Twenty Twenty-Six company tax computation"],
  },
  {
    start: verifiedCues.SUPPORTING_RECORDS,
    end: verifiedCues.MR_LEE_BASE_CASE,
    text: ["and keeps the agreement, approvals, bank records", "and monthly loan schedule."],
  },
  {
    start: verifiedCues.MR_LEE_BASE_CASE,
    end: verifiedCues.EXTERNAL_FUNDS,
    text: ["For Mr Lee, no taxable loan-interest employment benefit arises", "because ABC used internal funds."],
  },
  {
    start: verifiedCues.EXTERNAL_FUNDS,
    end: verifiedCues.WAIVER,
    text: ["With external borrowing, a taxable employment perquisite", "and payroll reporting could arise."],
  },
  { start: verifiedCues.WAIVER, end: verifiedCues.COMPLIANCE_CHECKLIST, text: ["A later employment-related waiver", "could also be taxable."] },
  { start: verifiedCues.COMPLIANCE_CHECKLIST, end: verifiedCues.TRACE_T, text: ["My compliance checklist is TRACE:"] },
  { start: verifiedCues.TRACE_T, end: verifiedCues.TRACE_A, text: ["T: Trace the funds.", "R: Review the borrower."] },
  { start: verifiedCues.TRACE_A, end: verifiedCues.TRACE_E, text: ["A: Apply the monthly calculation.", "C: Confirm employee-side issues."] },
  { start: verifiedCues.TRACE_E, end: verifiedCues.FINAL_CONCLUSION, text: ["E: Evidence and report the treatment."] },
  {
    start: verifiedCues.FINAL_CONCLUSION,
    end: verifiedDurationInFrames,
    text: ["A director's loan may look simple, but its tax result depends", "on who borrowed, where the money came from, and the balance at each month end."],
  },
];

const progress = (frame: number, start: number, end = start + 18) =>
  interpolate(frame, [start, end], [0, 1], clamp);

const important = (cue: number) => Math.max(0, cue - 3);
const support = (cue: number) => Math.max(0, cue - 8);

const SceneShell: React.FC<{
  heading: string;
  children: React.ReactNode;
}> = ({ heading, children }) => {
  return (
    <AbsoluteFill className="final-shell">
      <div className="final-safe">
        <div className="final-heading">{heading}</div>
        <div className="final-stage">{children}</div>
      </div>
    </AbsoluteFill>
  );
};

const OpeningCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 25, stiffness: 95 } });

  return (
    <SceneShell heading="Opening case">
      <div className="final-case-grid">
        <Entity title="ABC Sdn. Bhd." label="Company" tone="company" progress={enter} />
        <div className="final-transfer">
          <div className="final-pill" style={{ opacity: frame >= important(verifiedCues.RM120K_ADVANCE) ? 1 : 0 }}>
            RM120,000
          </div>
          <div className="final-arrow" />
          <div
            className="final-funding"
            style={{
              opacity: frame >= important(verifiedCues.RETAINED_EARNINGS) ? 1 : 0,
              transform: `translateY(${frame >= important(verifiedCues.RETAINED_EARNINGS) ? 0 : 20}px)`,
            }}
          >
            Retained earnings
          </div>
        </div>
        <Entity title="Mr Lee" label="Director" tone="person" progress={enter} />
      </div>
    </SceneShell>
  );
};

const ThreeStepIntro: React.FC = () => (
  <SceneShell heading="Three questions">
    <div className="final-step-row">
      <StepCard index="1" label="Borrower" active />
      <StepCard index="2" label="Funds" />
      <StepCard index="3" label="Interest" />
    </div>
  </SceneShell>
);

const QualifyingDirector: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.FIRST;
  const ring = interpolate(frame, [20, 120], [0, 40], clamp);
  return (
    <SceneShell heading="Borrower test">
      <div className="final-test-grid">
        <div className="final-ring" style={{ "--ring": `${ring}%` } as React.CSSProperties}>
          <strong>40%</strong>
          <span>holding</span>
        </div>
        <div
          className="final-result-card"
          style={{ opacity: frame >= important(verifiedCues.QUALIFYING_DIRECTOR) - sceneStart ? 1 : 0 }}
        >
          <span>Step 1</span>
          <strong>Qualifying director</strong>
          <p>40% holding shown in this case</p>
        </div>
      </div>
    </SceneShell>
  );
};

const InternalFunds: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.SECOND;
  return (
    <SceneShell heading="Funds test">
      <div className="final-flow">
        <StepCard index="2A" label="Retained earnings" active />
        <div className="final-flow-line">
          <span style={{ width: `${progress(frame, support(verifiedCues.INTERNAL_FUNDS) - sceneStart, verifiedCues.INTERNAL_FUNDS - sceneStart) * 100}%` }} />
        </div>
        <div style={{ opacity: frame >= important(verifiedCues.INTERNAL_FUNDS) - sceneStart ? 1 : 0 }}>
          <StepCard index="2B" label="Internal funds" active />
        </div>
      </div>
    </SceneShell>
  );
};

const Section140B: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.THIRD;
  return (
    <SceneShell heading="Interest test">
      <div className="final-conclusion">
        <div className="final-no-card" style={{ opacity: frame >= important(verifiedCues.NO_INTEREST) - sceneStart ? 1 : 0 }}>
          <span>Interest charged?</span>
          <strong>No</strong>
        </div>
        <div className="final-ledger" style={{ opacity: frame >= support(verifiedCues.SECTION_140B) - sceneStart ? 1 : 0 }}>
          <span>ABC tax computation</span>
          <strong>Deemed interest income</strong>
        </div>
        <div className="final-banner" style={{ opacity: frame >= important(verifiedCues.SECTION_140B) - sceneStart ? 1 : 0 }}>
          Section 140B deems interest income to ABC
        </div>
      </div>
    </SceneShell>
  );
};

const RateWarning: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.CALCULATION_START;
  return (
    <SceneShell heading="Illustrative rate">
      <div className="final-rate-card">
        <strong style={{ opacity: frame >= important(verifiedCues.ALR_FIVE_PERCENT) - sceneStart ? 1 : 0 }}>Illustrative ALR: 5%</strong>
        <span style={{ opacity: frame >= important(verifiedCues.ACTUAL_BNM_RATES) - sceneStart ? 1 : 0 }}>Actual monthly BNM rates must be used</span>
      </div>
    </SceneShell>
  );
};

const AugustCalculation: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.AUGUST_TO_OCTOBER;
  return (
    <SceneShell heading="August to October">
      <AlrBadge />
      <Formula
        parts={[
          ["RM120,000", important(verifiedCues.FORMULA1_RM120K) - sceneStart],
          ["× 5%", important(verifiedCues.FORMULA1_FIVE_PERCENT) - sceneStart],
          ["× 1/12", important(verifiedCues.FORMULA1_ONE_TWELFTH) - sceneStart],
          ["× 3", important(verifiedCues.FORMULA1_THREE_MONTHS) - sceneStart],
        ]}
        result="RM1,500"
        resultStart={verifiedCues.FORMULA1_RESULT_RM1500 - sceneStart}
        frame={frame}
      />
    </SceneShell>
  );
};

const NovemberCalculation: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.REPAYMENT_RM20K;
  return (
    <SceneShell heading="November repayment">
      <AlrBadge />
      <div className="final-repayment-row">
        <div className="final-balance-card">
          <span>Before repayment</span>
          <strong>RM120,000</strong>
        </div>
        <div className="final-repay-pill" style={{ opacity: frame >= verifiedCues.REPAYMENT_RM20K - sceneStart ? 1 : 0 }}>
          15 Nov repayment: RM20,000
        </div>
        <div className="final-balance-card active" style={{ opacity: frame >= important(verifiedCues.BALANCE_RM100K) - sceneStart ? 1 : 0 }}>
          <span>Month-end balance</span>
          <strong>RM100,000</strong>
        </div>
      </div>
      <Formula
        compact
        parts={[
          ["RM100,000", important(verifiedCues["100THOUSAND"]) - sceneStart],
          ["× 5%", important(verifiedCues.FORMULA2_FIVE_PERCENT) - sceneStart],
          ["× 1/12", important(verifiedCues.FORMULA2_ONE_TWELFTH) - sceneStart],
          ["× 2", important(verifiedCues.FORMULA2_TWO_MONTHS) - sceneStart],
        ]}
        result="RM833.33"
        resultStart={verifiedCues.FORMULA2_RESULT_RM833 - sceneStart}
        frame={frame}
      />
    </SceneShell>
  );
};

const TotalLogic: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.TOTAL_RM2333;
  return (
    <SceneShell heading="Total deemed interest">
      <AlrBadge />
      <div className="final-total">
        <div>RM1,500</div>
        <span>+</span>
        <div>RM833.33</div>
        <span>=</span>
        <strong>RM2,333.33</strong>
      </div>
      <div className="final-later-months" style={{ opacity: frame >= important(verifiedCues.LATER_MONTHS_ONLY) - sceneStart ? 1 : 0 }}>
        Repayment affects later month-end balances only
      </div>
    </SceneShell>
  );
};

const CompanyTreatment: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.CONSEQUENCES;
  const docs = [
    ["Loan agreement", important(verifiedCues.SUPPORTING_RECORDS) - sceneStart],
    ["Board approval", important(verifiedCues.SUPPORTING_RECORDS) - sceneStart + 10],
    ["Bank records", important(verifiedCues.SUPPORTING_RECORDS) - sceneStart + 20],
    ["Monthly loan schedule", important(verifiedCues.SUPPORTING_RECORDS) - sceneStart + 30],
  ] as const;
  return (
    <SceneShell heading="ABC company treatment">
      <div className="final-company-grid">
        {docs.map(([item, start]) => (
          <div className="final-doc" key={item} style={{ opacity: progress(frame, start) }}>
            <span />
            <strong>{item}</strong>
          </div>
        ))}
        <div className="final-tax-computation" style={{ opacity: frame >= important(verifiedCues["2026_TAX_COMPUTATIONS"]) - sceneStart ? 1 : 0 }}>
          <span>YA 2026 tax computation</span>
          <strong>Include deemed interest</strong>
        </div>
      </div>
    </SceneShell>
  );
};

const MrLeeTreatment: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.MR_LEE_BASE_CASE;
  return (
    <SceneShell heading="Mr Lee treatment">
      <div className="final-treatment-grid">
        <div className="final-base-case" style={{ opacity: frame >= verifiedCues.MR_LEE_BASE_CASE - sceneStart ? 1 : 0 }}>
          <span>Base case</span>
          <strong>Internal funds — no taxable loan-interest employment benefit</strong>
        </div>
        <div className="final-variation" style={{ opacity: frame >= important(verifiedCues.EXTERNAL_FUNDS) - sceneStart ? 1 : 0 }}>
          <span>External-fund variation</span>
          <strong>Possible taxable employment perquisite and payroll reporting</strong>
        </div>
        <div className="final-variation" style={{ opacity: frame >= important(verifiedCues.WAIVER) - sceneStart ? 1 : 0 }}>
          <span>Waiver variation</span>
          <strong>Employment-related waiver: potentially taxable in the year of waiver</strong>
        </div>
      </div>
    </SceneShell>
  );
};

const TraceConclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.COMPLIANCE_CHECKLIST;
  const closing = progress(frame, verifiedCues.FINAL_CONCLUSION - sceneStart, verifiedCues.FINAL_CONCLUSION - sceneStart + 12);
  const cardReveal = (start: number) => progress(frame, start, start + 8);
  return (
    <SceneShell heading="TRACE checklist">
      <div className="final-trace-heading-accent" />
      <div
        className="final-trace-list"
        style={{
          left: `${50 - closing * 21}%`,
          opacity: 1 - closing * 0.42,
          transform: `translateX(-50%) scale(${1 - closing * 0.04})`,
        }}
      >
        {[
          ["T", "Trace the funds", verifiedCues.TRACE_T - sceneStart],
          ["R", "Review the borrower", verifiedCues.TRACE_R - sceneStart],
          ["A", "Apply the monthly calculation", verifiedCues.TRACE_A - sceneStart],
          ["C", "Confirm employee-side issues", verifiedCues.TRACE_C - sceneStart],
          ["E", "Evidence and report", verifiedCues.TRACE_E - sceneStart],
        ].map(([letter, label, start]) => (
          <div
            className="final-trace-item"
            key={letter}
            style={{
              opacity: cardReveal(Number(start)),
              transform: `translateY(${(1 - cardReveal(Number(start))) * 10}px)`,
            }}
          >
            <span>{letter}</span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>
      <div
        className="final-closing"
        style={{
          opacity: closing,
          transform: `translateY(${(1 - closing) * 14}px)`,
        }}
      >
        <strong>A director's loan may look simple, but its tax result depends on:</strong>
        <div className="final-closing-points">
          <span>Who borrowed</span>
          <span>Where the money came from</span>
          <span>The balance at each month end</span>
        </div>
      </div>
    </SceneShell>
  );
};

const Entity: React.FC<{ title: string; label: string; tone: "company" | "person"; progress: number }> = ({
  title,
  label,
  tone,
  progress: value,
}) => (
  <div className={`final-entity ${tone}`} style={{ opacity: value, transform: `translateY(${22 - value * 22}px)` }}>
    <div />
    <strong>{title}</strong>
    <span>{label}</span>
  </div>
);

const StepCard: React.FC<{ index: string; label: string; active?: boolean }> = ({ index, label, active = false }) => (
  <div className={active ? "final-step-card active" : "final-step-card"}>
    <span>{index}</span>
    <strong>{label}</strong>
  </div>
);

const AlrBadge: React.FC = () => (
  <div className="final-alr-badge">
    <strong>Illustrative ALR: 5%</strong>
    <span>Actual monthly BNM rates must be used</span>
  </div>
);

const Formula: React.FC<{
  parts: Array<[string, number]>;
  result: string;
  resultStart: number;
  frame: number;
  compact?: boolean;
}> = ({ parts, result, resultStart, frame, compact = false }) => (
  <div className={compact ? "final-formula compact" : "final-formula"}>
    <div className="final-formula-row">
      {parts.map(([part, start]) => (
        <div className="final-formula-part" key={part} style={{ opacity: frame >= start ? 1 : 0 }}>
          {part}
        </div>
      ))}
    </div>
    <div className="final-formula-result" style={{ opacity: frame >= resultStart ? 1 : 0 }}>
      {result}
    </div>
  </div>
);

const SubtitleLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const active = captions.find((caption) => frame >= caption.start && frame < caption.end);
  if (!active) {
    return null;
  }
  return (
    <div className="final-subtitle">
      {active.text.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  );
};

const DebugOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const previous = [...verifiedCueList].reverse().find((cue) => cue.frame <= frame);
  const next = verifiedCueList.find((cue) => cue.frame > frame);
  const hit = verifiedCueList.find((cue) => cue.frame === frame);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
      <div
        style={{
          background: "rgba(9, 20, 35, 0.82)",
          borderRadius: 6,
          color: "white",
          fontFamily: "Arial, sans-serif",
          fontSize: 18,
          left: 24,
          lineHeight: 1.35,
          padding: "12px 14px",
          position: "absolute",
          top: 24,
          width: 430,
        }}
      >
        <div>time: {(frame / 30).toFixed(3)}s</div>
        <div>frame: {frame}</div>
        <div>recent: {previous ? `${previous.name} (${previous.frame})` : "none"}</div>
        <div>next: {next ? `${next.name} (${next.frame})` : "none"}</div>
        <div>countdown: {next ? `${next.frame - frame} frames` : "none"}</div>
      </div>
      {hit ? (
        <div
          style={{
            background: "#e11d48",
            borderRadius: 999,
            boxShadow: "0 0 0 8px rgba(225, 29, 72, 0.22)",
            color: "white",
            fontFamily: "Arial, sans-serif",
            fontSize: 20,
            fontWeight: 700,
            padding: "14px 22px",
            position: "absolute",
            right: 28,
            top: 28,
          }}
        >
          CUE {hit.name}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const FinalV3Timeline: React.FC<{ debug?: boolean }> = ({ debug = false }) => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("audio/narration-v3.wav")} />
      <Sequence durationInFrames={verifiedCues.THREE_QUESTIONS}>
        <OpeningCase />
      </Sequence>
      <Sequence from={verifiedCues.THREE_QUESTIONS} durationInFrames={verifiedCues.FIRST - verifiedCues.THREE_QUESTIONS}>
        <ThreeStepIntro />
      </Sequence>
      <Sequence from={verifiedCues.FIRST} durationInFrames={verifiedCues.SECOND - verifiedCues.FIRST}>
        <QualifyingDirector />
      </Sequence>
      <Sequence from={verifiedCues.SECOND} durationInFrames={verifiedCues.THIRD - verifiedCues.SECOND}>
        <InternalFunds />
      </Sequence>
      <Sequence from={verifiedCues.THIRD} durationInFrames={verifiedCues.CALCULATION_START - verifiedCues.THIRD}>
        <Section140B />
      </Sequence>
      <Sequence from={verifiedCues.CALCULATION_START} durationInFrames={verifiedCues.AUGUST_TO_OCTOBER - verifiedCues.CALCULATION_START}>
        <RateWarning />
      </Sequence>
      <Sequence from={verifiedCues.AUGUST_TO_OCTOBER} durationInFrames={verifiedCues.REPAYMENT_RM20K - verifiedCues.AUGUST_TO_OCTOBER}>
        <AugustCalculation />
      </Sequence>
      <Sequence from={verifiedCues.REPAYMENT_RM20K} durationInFrames={verifiedCues.TOTAL_RM2333 - verifiedCues.REPAYMENT_RM20K}>
        <NovemberCalculation />
      </Sequence>
      <Sequence from={verifiedCues.TOTAL_RM2333} durationInFrames={verifiedCues.CONSEQUENCES - verifiedCues.TOTAL_RM2333}>
        <TotalLogic />
      </Sequence>
      <Sequence from={verifiedCues.CONSEQUENCES} durationInFrames={verifiedCues.MR_LEE_BASE_CASE - verifiedCues.CONSEQUENCES}>
        <CompanyTreatment />
      </Sequence>
      <Sequence from={verifiedCues.MR_LEE_BASE_CASE} durationInFrames={verifiedCues.COMPLIANCE_CHECKLIST - verifiedCues.MR_LEE_BASE_CASE}>
        <MrLeeTreatment />
      </Sequence>
      <Sequence from={verifiedCues.COMPLIANCE_CHECKLIST} durationInFrames={verifiedDurationInFrames - verifiedCues.COMPLIANCE_CHECKLIST}>
        <TraceConclusion />
      </Sequence>
      <SubtitleLayer />
      {debug ? <DebugOverlay /> : null}
    </AbsoluteFill>
  );
};

export const FinalV3Composition: React.FC = () => <FinalV3Timeline />;

export const FinalV3DebugComposition: React.FC = () => <FinalV3Timeline debug />;
