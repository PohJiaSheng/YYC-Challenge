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

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const captions = [
  { start: 0, end: 81, text: ["Imagine this."] },
  {
    start: 81,
    end: 285,
    text: [
      "ABC Sendirian Berhad gives its director, Mr Lee,",
      "an interest-free advance of one hundred and twenty thousand ringgit",
    ],
  },
  { start: 285, end: 390, text: ["from retained earnings."] },
  {
    start: 390,
    end: 600,
    text: [
      "It looks simple, but Malaysian tax law may still require",
      "ABC to recognise interest income.",
    ],
  },
  { start: 600, end: 690, text: ["To decide, ask three questions."] },
  { start: 690, end: 798, text: ["First: is Mr Lee a qualifying director?"] },
  {
    start: 798,
    end: 960,
    text: [
      "He holds forty percent of ABC",
      "and meets the definition under our case assumptions.",
    ],
  },
  { start: 960, end: 1065, text: ["Second: where did the money come from?"] },
  {
    start: 1065,
    end: 1260,
    text: ["Retained earnings are internal funds,", "and ABC used internal funds entirely."],
  },
  { start: 1260, end: 1350, text: ["Third: was interest charged?"] },
  { start: 1350, end: 1398, text: ["No."] },
  {
    start: 1398,
    end: 1500,
    text: ["Therefore, section one-forty-B", "deems interest income to ABC."],
  },
  { start: 1500, end: 1575, text: ["Now, the calculation."] },
  {
    start: 1575,
    end: 1737,
    text: ["I will use an illustrative Average Lending Rate", "of five percent."],
  },
  {
    start: 1737,
    end: 1890,
    text: [
      "In practice, ABC must use the actual monthly rates",
      "published by Bank Negara Malaysia.",
    ],
  },
  {
    start: 1890,
    end: 2010,
    text: ["The rule uses the outstanding balance", "at each month end."],
  },
  {
    start: 2010,
    end: 2145,
    text: [
      "From August to October, the balance is",
      "one hundred and twenty thousand ringgit.",
    ],
  },
  {
    start: 2145,
    end: 2334,
    text: [
      "One hundred and twenty thousand, multiplied by five percent,",
      "multiplied by one twelfth,",
    ],
  },
  {
    start: 2334,
    end: 2460,
    text: ["for three months,", "equals one thousand five hundred ringgit."],
  },
  {
    start: 2460,
    end: 2610,
    text: ["Mr Lee repays twenty thousand ringgit", "on the fifteenth of November."],
  },
  {
    start: 2610,
    end: 2775,
    text: [
      "The November and December balance therefore becomes",
      "one hundred thousand ringgit.",
    ],
  },
  {
    start: 2775,
    end: 2955,
    text: [
      "One hundred thousand, multiplied by five percent,",
      "multiplied by one twelfth,",
    ],
  },
  {
    start: 2955,
    end: 3060,
    text: [
      "for two months, equals eight hundred and thirty-three ringgit",
      "and thirty-three sen.",
    ],
  },
  {
    start: 3060,
    end: 3264,
    text: [
      "The total illustrative deemed interest is two thousand",
      "three hundred and thirty-three ringgit and thirty-three sen.",
    ],
  },
  {
    start: 3264,
    end: 3480,
    text: [
      "The repayment affects only the later month-end balances.",
      "It does not change the earlier calculation.",
    ],
  },
  { start: 3480, end: 3555, text: ["What are the consequences?"] },
  {
    start: 3555,
    end: 3720,
    text: [
      "ABC includes the deemed interest in its",
      "Year of Assessment Twenty Twenty-Six company tax computation",
    ],
  },
  {
    start: 3720,
    end: 3840,
    text: ["and keeps the agreement, approvals, bank records", "and monthly loan schedule."],
  },
  {
    start: 3840,
    end: 4035,
    text: [
      "For Mr Lee, no taxable loan-interest employment benefit arises",
      "because ABC used internal funds.",
    ],
  },
  {
    start: 4035,
    end: 4185,
    text: [
      "With external borrowing, a taxable employment perquisite",
      "and payroll reporting could arise.",
    ],
  },
  {
    start: 4185,
    end: 4260,
    text: ["A later employment-related waiver", "could also be taxable."],
  },
  { start: 4260, end: 4344, text: ["My compliance checklist is TRACE:"] },
  { start: 4344, end: 4425, text: ["T: Trace the funds.", "R: Review the borrower."] },
  {
    start: 4425,
    end: 4515,
    text: ["A: Apply the monthly calculation.", "C: Confirm employee-side issues."],
  },
  { start: 4515, end: 4590, text: ["E: Evidence and report the treatment."] },
  {
    start: 4590,
    end: 4875,
    text: [
      "A director's loan may look simple, but its tax result depends",
      "on who borrowed, where the money came from,",
    ],
  },
  { start: 4875, end: 4980, text: ["and the balance at each month end."] },
  {
    start: 4980,
    end: 5076,
    text: ["AI assisted with the structure", "and visual planning."],
  },
  {
    start: 5076,
    end: 5156,
    text: [
      "The tax conclusions were checked against",
      "the official HASiL public rulings shown on screen.",
    ],
  },
];

const progress = (frame: number, start: number, end = start + 18) =>
  interpolate(frame, [start, end], [0, 1], clamp);

const SceneShell: React.FC<{
  heading: string;
  source?: string;
  children: React.ReactNode;
}> = ({ heading, source, children }) => {
  return (
    <AbsoluteFill className="final-shell">
      <div className="final-safe">
        <div className="final-heading">{heading}</div>
        <div className="final-stage">{children}</div>
        {source ? <div className="final-source">{source}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

const OpeningCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 25, stiffness: 95 } });

  return (
    <SceneShell heading="Opening case" source="Case facts; HASiL PR 8/2015, para. 4.2.1">
      <div className="final-case-grid">
        <Entity title="ABC Sdn. Bhd." label="Company" tone="company" progress={enter} />
        <div className="final-transfer">
          <div className="final-pill">RM120,000</div>
          <div className="final-arrow" />
          <div
            className="final-funding"
            style={{ opacity: progress(frame, 120), transform: `translateY(${20 - progress(frame, 120) * 20}px)` }}
          >
            Source: retained earnings
          </div>
        </div>
        <Entity title="Mr Lee" label="Director" tone="person" progress={enter} />
      </div>
      <div
        className="final-assumption-note"
        style={{ opacity: progress(frame, 110), transform: `translateY(${18 - progress(frame, 110) * 18}px)` }}
      >
        Case assumption: All applicable Companies Act approvals and requirements were satisfied.
      </div>
    </SceneShell>
  );
};

const TaxQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = progress(frame, 8, 34);
  return (
    <SceneShell heading="Tax consequence">
      <div className="final-question-wrap">
        <div className="final-question-small">A loan may still create</div>
        <div className="final-question-big" style={{ opacity: enter }}>
          a tax consequence
        </div>
        <div className="final-question-line">
          <span style={{ width: `${progress(frame, 50, 135) * 100}%` }} />
        </div>
      </div>
    </SceneShell>
  );
};

const ThreeStepIntro: React.FC = () => (
  <SceneShell heading="Three questions" source="Presenter structure based on HASiL PR 8/2015">
    <div className="final-step-row">
      <StepCard index="1" label="Borrower" active />
      <StepCard index="2" label="Funds" />
      <StepCard index="3" label="Interest" />
    </div>
  </SceneShell>
);

const QualifyingDirector: React.FC = () => {
  const frame = useCurrentFrame();
  const ring = interpolate(frame, [20, 120], [0, 40], clamp);
  const check = progress(frame, 108, 150);
  return (
    <SceneShell heading="Borrower test" source="HASiL PR 8/2015, para. 3.5; Example 9">
      <div className="final-test-grid">
        <div className="final-ring" style={{ "--ring": `${ring}%` } as React.CSSProperties}>
          <strong>40%</strong>
          <span>holding</span>
        </div>
        <div className="final-result-card" style={{ opacity: check }}>
          <span>Step 1</span>
          <strong>Qualifying director</strong>
          <p>Meets the definition under the case assumptions</p>
        </div>
      </div>
    </SceneShell>
  );
};

const InternalFunds: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell heading="Funds test" source="HASiL PR 8/2015, para. 4.2.1">
      <div className="final-flow">
        <StepCard index="2A" label="Retained earnings" active />
        <div className="final-flow-line">
          <span style={{ width: `${progress(frame, 78, 138) * 100}%` }} />
        </div>
        <StepCard index="2B" label="Internal funds" active={progress(frame, 138) > 0.4} />
      </div>
    </SceneShell>
  );
};

const Section140B: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell heading="Interest test" source="HASiL PR 8/2015, paras. 4.1 and 5.1">
      <div className="final-conclusion">
        <div className="final-no-card">
          <span>Interest charged?</span>
          <strong>No</strong>
        </div>
        <div className="final-ledger" style={{ opacity: progress(frame, 88) }}>
          <span>ABC tax computation</span>
          <strong>Deemed interest income</strong>
        </div>
        <div className="final-banner" style={{ opacity: progress(frame, 142) }}>
          Section 140B deems interest income to ABC
        </div>
      </div>
    </SceneShell>
  );
};

const RateWarning: React.FC = () => (
  <SceneShell heading="Illustrative rate" source="HASiL PR 8/2015, para. 5.1; actual BNM rates required">
    <div className="final-rate-card">
      <strong>Illustrative ALR: 5%</strong>
      <span>Actual monthly BNM rates must be used</span>
    </div>
  </SceneShell>
);

const MonthEndMethod: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell heading="Month-end method" source="HASiL PR 8/2015, para. 5.1">
      <AlrBadge />
      <div className="final-month-row">
        {["Aug", "Sep", "Oct", "Nov", "Dec"].map((month, index) => (
          <div className="final-month-chip" key={month} style={{ opacity: progress(frame, index * 12) }}>
            <span>{month}</span>
            <strong>Month end</strong>
          </div>
        ))}
      </div>
    </SceneShell>
  );
};

const AugustCalculation: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell heading="August to October" source="HASiL PR 8/2015, para. 5.1; calculation-check.md">
      <AlrBadge />
      <Formula
        parts={[
          ["RM120,000", 130],
          ["× 5%", 220],
          ["× 1/12", 300],
          ["× 3", 350],
        ]}
        result="RM1,500"
        resultStart={385}
        frame={frame}
      />
      <div className="final-month-balance">Balance: RM120,000 for August, September and October</div>
    </SceneShell>
  );
};

const NovemberCalculation: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell heading="November repayment" source="HASiL PR 8/2015, para. 5.1; Example 15">
      <AlrBadge />
      <div className="final-repayment-row">
        <div className="final-balance-card">
          <span>Before repayment</span>
          <strong>RM120,000</strong>
        </div>
        <div className="final-repay-pill" style={{ opacity: progress(frame, 70) }}>
          15 Nov repayment: RM20,000
        </div>
        <div className="final-balance-card active" style={{ opacity: progress(frame, 150) }}>
          <span>Month-end balance</span>
          <strong>RM100,000</strong>
        </div>
      </div>
      <Formula
        compact
        parts={[
          ["RM100,000", 300],
          ["× 5%", 365],
          ["× 1/12", 430],
          ["× 2", 485],
        ]}
        result="RM833.33"
        resultStart={535}
        frame={frame}
      />
    </SceneShell>
  );
};

const TotalLogic: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell heading="Total deemed interest" source="HASiL PR 8/2015, para. 5.1; calculation-check.md">
      <AlrBadge />
      <div className="final-total">
        <div>RM1,500</div>
        <span>+</span>
        <div>RM833.33</div>
        <span>=</span>
        <strong>RM2,333.33</strong>
      </div>
      <div className="final-later-months" style={{ opacity: progress(frame, 160) }}>
        Repayment affects later month-end balances only
      </div>
    </SceneShell>
  );
};

const CompanyTreatment: React.FC = () => (
  <SceneShell heading="ABC company treatment" source="HASiL PR 8/2015, paras. 4.1 and 5.1">
    <div className="final-company-grid">
      {["Loan agreement", "Board approval", "Bank records", "Monthly loan schedule"].map((item) => (
        <div className="final-doc" key={item}>
          <span />
          <strong>{item}</strong>
        </div>
      ))}
      <div className="final-tax-computation">
        <span>YA 2026 tax computation</span>
        <strong>Include deemed interest</strong>
      </div>
    </div>
  </SceneShell>
);

const MrLeeTreatment: React.FC = () => (
  <SceneShell heading="Mr Lee treatment" source="HASiL PR 5/2019, paras. 6.5.2, 6.5.3, 6.5.5 and 6.11">
    <div className="final-treatment-grid">
      <div className="final-base-case">
        <span>Base case</span>
        <strong>Internal funds — no taxable loan-interest employment benefit</strong>
      </div>
      <div className="final-variation">
        <span>External-fund variation</span>
        <strong>Possible taxable employment perquisite and payroll reporting</strong>
      </div>
      <div className="final-variation">
        <span>Waiver variation</span>
        <strong>Employment-related waiver: potentially taxable in the year of waiver</strong>
      </div>
    </div>
  </SceneShell>
);

const TraceAndSources: React.FC = () => {
  const frame = useCurrentFrame();
  const showSources = frame >= 746;
  if (showSources) {
    return (
      <SceneShell heading="Sources">
        <div className="final-source-frame">
          <strong>Tax conclusions checked against official HASiL guidance</strong>
          <ul>
            <li>HASiL Public Ruling No. 8/2015</li>
            <li>HASiL Public Ruling No. 5/2019</li>
            <li>Income Tax Act 1967, section 140B</li>
            <li>Bank Negara Malaysia monthly Average Lending Rate schedule</li>
          </ul>
        </div>
      </SceneShell>
    );
  }

  return (
    <SceneShell heading="TRACE checklist" source="TRACE is presenter-created, not an official HASiL framework">
      <div className="final-trace-note">A presenter-created compliance checklist</div>
      <div className="final-trace-list">
        {[
          ["T", "Trace the funds"],
          ["R", "Review the borrower"],
          ["A", "Apply the monthly calculation"],
          ["C", "Confirm employee-side issues"],
          ["E", "Evidence and report"],
        ].map(([letter, label], index) => (
          <div className="final-trace-item" key={letter} style={{ opacity: progress(frame, 80 + index * 32) }}>
            <span>{letter}</span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>
      <div className="final-closing" style={{ opacity: progress(frame, 320) }}>
        A director's loan depends on who borrowed, where the money came from, and the balance at each month end.
      </div>
      <div className="final-ai" style={{ opacity: progress(frame, 680) }}>
        AI assisted with structure and visual planning.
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
        <div className="final-formula-part" key={part} style={{ opacity: progress(frame, start) }}>
          {part}
        </div>
      ))}
    </div>
    <div className="final-formula-result" style={{ opacity: progress(frame, resultStart) }}>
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

export const FinalComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("audio/narration-v2.wav")} />
      <Sequence durationInFrames={390}>
        <OpeningCase />
      </Sequence>
      <Sequence from={390} durationInFrames={210}>
        <TaxQuestion />
      </Sequence>
      <Sequence from={600} durationInFrames={90}>
        <ThreeStepIntro />
      </Sequence>
      <Sequence from={690} durationInFrames={270}>
        <QualifyingDirector />
      </Sequence>
      <Sequence from={960} durationInFrames={300}>
        <InternalFunds />
      </Sequence>
      <Sequence from={1260} durationInFrames={240}>
        <Section140B />
      </Sequence>
      <Sequence from={1500} durationInFrames={390}>
        <RateWarning />
      </Sequence>
      <Sequence from={1890} durationInFrames={120}>
        <MonthEndMethod />
      </Sequence>
      <Sequence from={2010} durationInFrames={450}>
        <AugustCalculation />
      </Sequence>
      <Sequence from={2460} durationInFrames={600}>
        <NovemberCalculation />
      </Sequence>
      <Sequence from={3060} durationInFrames={420}>
        <TotalLogic />
      </Sequence>
      <Sequence from={3480} durationInFrames={360}>
        <CompanyTreatment />
      </Sequence>
      <Sequence from={3840} durationInFrames={420}>
        <MrLeeTreatment />
      </Sequence>
      <Sequence from={4260} durationInFrames={896}>
        <TraceAndSources />
      </Sequence>
      <SubtitleLayer />
    </AbsoluteFill>
  );
};
