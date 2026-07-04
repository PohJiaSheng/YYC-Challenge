import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { verifiedCues, verifiedDurationInFrames } from "./timingV3Verified";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const asset = (name: string) => `assets/comic-v4/${name}`;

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

const localProgress = (frame: number, duration: number) =>
  interpolate(frame, [0, Math.max(1, duration)], [0, 1], clamp);

const important = (cue: number) => Math.max(0, cue - 3);

const ComicImage: React.FC<{
  name: string;
  opacity?: number;
  scale?: number;
  translateX?: number;
}> = ({ name, opacity = 1, scale = 1, translateX = 0 }) => (
  <Img
    className="comic-image"
    src={staticFile(asset(name))}
    style={{
      opacity,
      transform: `translateX(${translateX}px) scale(${scale})`,
    }}
  />
);

const ImageCanvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill className="comic-shell">
    <div className="comic-image-area">{children}</div>
  </AbsoluteFill>
);

const NativeShell: React.FC<{ heading: string; children: React.ReactNode }> = ({ heading, children }) => (
  <AbsoluteFill className="final-shell">
    <div className="final-safe">
      <div className="final-heading">{heading}</div>
      <div className="final-stage">{children}</div>
    </div>
  </AbsoluteFill>
);

const OpeningComic: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = progress(frame, verifiedCues.RM120K_ADVANCE, verifiedCues.RM120K_ADVANCE + 18);
  const motion = localProgress(frame, verifiedCues.THREE_QUESTIONS);

  return (
    <ImageCanvas>
      <ComicImage name="01-opening-borrow-request.png" opacity={1 - fade} scale={1 + motion * 0.018} translateX={-motion * 10} />
      <ComicImage name="02-temporary-director-advance.png" opacity={fade} scale={1.004 + motion * 0.018} translateX={motion * 10} />
    </ImageCanvas>
  );
};

const TaxQuestionComic: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.RETAINED_EARNINGS;
  const localQuestion = verifiedCues.THREE_QUESTIONS - sceneStart - 18;
  const fade = progress(frame, localQuestion, localQuestion + 18);
  const motion = localProgress(frame, verifiedCues.FIRST - sceneStart);

  return (
    <ImageCanvas>
      <ComicImage name="03-tax-adviser-warning.png" opacity={1 - fade} scale={1 + motion * 0.014} translateX={motion * 8} />
      <ComicImage name="04-tax-question-transition.png" opacity={fade} scale={1.002 + motion * 0.014} translateX={-motion * 8} />
    </ImageCanvas>
  );
};

const ThreeStepIntro: React.FC = () => (
  <NativeShell heading="Three questions">
    <div className="final-step-row">
      <StepCard index="1" label="Borrower" active />
      <StepCard index="2" label="Funds" />
      <StepCard index="3" label="Interest" />
    </div>
  </NativeShell>
);

const StaticComicScene: React.FC<{ image: string; duration: number; pan?: "left" | "right" }> = ({ image, duration, pan = "right" }) => {
  const frame = useCurrentFrame();
  const motion = localProgress(frame, duration);
  const direction = pan === "right" ? 1 : -1;
  return (
    <ImageCanvas>
      <ComicImage name={image} scale={1.006 + motion * 0.018} translateX={direction * (motion - 0.5) * 18} />
    </ImageCanvas>
  );
};

const Section140BComic: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.THIRD;
  const reveal = progress(frame, verifiedCues.SECTION_140B - sceneStart, verifiedCues.SECTION_140B - sceneStart + 18);
  const motion = localProgress(frame, verifiedCues.CALCULATION_START - sceneStart);
  return (
    <ImageCanvas>
      <ComicImage name="07-section-140b-deemed-interest.png" opacity={reveal} scale={1.006 + motion * 0.018} translateX={-motion * 8} />
    </ImageCanvas>
  );
};

const RateWarning: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.CALCULATION_START;
  return (
    <NativeShell heading="Illustrative rate">
      <div className="final-rate-card">
        <strong style={{ opacity: frame >= important(verifiedCues.ALR_FIVE_PERCENT) - sceneStart ? 1 : 0 }}>Illustrative ALR: 5%</strong>
        <span style={{ opacity: frame >= important(verifiedCues.ACTUAL_BNM_RATES) - sceneStart ? 1 : 0 }}>Actual monthly BNM rates must be used</span>
      </div>
    </NativeShell>
  );
};

const MonthEndComic: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = verifiedCues.FORMULA1_RM120K - verifiedCues.AUGUST_TO_OCTOBER;
  const motion = localProgress(frame, duration);
  return (
    <ImageCanvas>
      <ComicImage name="08-month-end-balance-calendar.png" scale={1.01 + motion * 0.018} translateX={18 - motion * 36} />
    </ImageCanvas>
  );
};

const AugustCalculation: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.FORMULA1_RM120K;
  return (
    <NativeShell heading="August to October">
      <AlrBadge />
      <Formula
        parts={[
          ["RM120,000", 0],
          ["x 5%", important(verifiedCues.FORMULA1_FIVE_PERCENT) - sceneStart],
          ["x 1/12", important(verifiedCues.FORMULA1_ONE_TWELFTH) - sceneStart],
          ["x 3", important(verifiedCues.FORMULA1_THREE_MONTHS) - sceneStart],
        ]}
        result="RM1,500"
        resultStart={verifiedCues.FORMULA1_RESULT_RM1500 - sceneStart}
        frame={frame}
      />
    </NativeShell>
  );
};

const NovemberCalculation: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.REPAYMENT_RM20K;
  return (
    <NativeShell heading="November repayment">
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
          ["x 5%", important(verifiedCues.FORMULA2_FIVE_PERCENT) - sceneStart],
          ["x 1/12", important(verifiedCues.FORMULA2_ONE_TWELFTH) - sceneStart],
          ["x 2", important(verifiedCues.FORMULA2_TWO_MONTHS) - sceneStart],
        ]}
        result="RM833.33"
        resultStart={verifiedCues.FORMULA2_RESULT_RM833 - sceneStart}
        frame={frame}
      />
    </NativeShell>
  );
};

const TotalLogic: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.TOTAL_RM2333;
  return (
    <NativeShell heading="Total deemed interest">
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
    </NativeShell>
  );
};

const CompanyTreatmentComic: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = verifiedCues.MR_LEE_BASE_CASE - verifiedCues.CONSEQUENCES;
  const motion = localProgress(frame, duration);
  return (
    <ImageCanvas>
      <ComicImage name="09-company-tax-treatment.png" scale={1.006 + motion * 0.014} translateX={(motion - 0.5) * 14} />
    </ImageCanvas>
  );
};

const MrLeeTreatmentComic: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.MR_LEE_BASE_CASE;
  const waiverLocal = verifiedCues.WAIVER - sceneStart;
  const fade = progress(frame, waiverLocal, waiverLocal + 18);
  const motion = localProgress(frame, verifiedCues.COMPLIANCE_CHECKLIST - sceneStart);
  return (
    <ImageCanvas>
      <ComicImage name="10-internal-vs-external-funds.png" opacity={1 - fade} scale={1.006 + motion * 0.016} translateX={motion * 10} />
      <ComicImage name="11-loan-waiver-variation.png" opacity={fade} scale={1.004 + motion * 0.016} translateX={-motion * 10} />
    </ImageCanvas>
  );
};

const TraceComic: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = verifiedCues.COMPLIANCE_CHECKLIST;
  const closing = progress(frame, verifiedCues.FINAL_CONCLUSION - sceneStart, verifiedCues.FINAL_CONCLUSION - sceneStart + 12);
  const cardReveal = (start: number) => progress(frame, start, start + 8);
  return (
    <ImageCanvas>
      <ComicImage name="12-trace-adviser-background.png" scale={1.005 + localProgress(frame, verifiedDurationInFrames - sceneStart) * 0.012} />
      <div className="comic-trace-panel">
        <div className="comic-trace-heading">TRACE CHECKLIST</div>
        <div className="comic-trace-heading-accent" />
        <div
          className="comic-trace-list"
          style={{
            opacity: 1 - closing * 0.35,
            transform: `translateY(${closing * 18}px) scale(${1 - closing * 0.035})`,
          }}
        >
          {[
            ["T", "Trace the funds", verifiedCues.TRACE_T - sceneStart],
            ["R", "Review the borrower", verifiedCues.TRACE_R - sceneStart],
            ["A", "Apply the monthly calculation", verifiedCues.TRACE_A - sceneStart],
            ["C", "Confirm employee-side issues", verifiedCues.TRACE_C - sceneStart],
            ["E", "Evidence and report", verifiedCues.TRACE_E - sceneStart],
          ].map(([letter, label, start]) => {
            const reveal = cardReveal(Number(start));
            return (
              <div
                className="comic-trace-card"
                key={letter}
                style={{
                  opacity: reveal,
                  transform: `translateY(${(1 - reveal) * 10}px)`,
                }}
              >
                <span>{letter}</span>
                <strong>{label}</strong>
              </div>
            );
          })}
        </div>
        <div
          className="comic-final-takeaway"
          style={{
            opacity: closing,
            transform: `translateY(${(1 - closing) * 12}px)`,
          }}
        >
          <strong>A director's loan may look simple, but its tax result depends on:</strong>
          <span>Who borrowed</span>
          <span>Where the money came from</span>
          <span>The balance at each month end</span>
        </div>
      </div>
    </ImageCanvas>
  );
};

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

export const FinalComicV1Composition: React.FC = () => (
  <AbsoluteFill>
    <Audio src={staticFile("audio/narration-v3.wav")} />
    <Sequence durationInFrames={verifiedCues.RETAINED_EARNINGS}>
      <OpeningComic />
    </Sequence>
    <Sequence from={verifiedCues.RETAINED_EARNINGS} durationInFrames={verifiedCues.THREE_QUESTIONS - verifiedCues.RETAINED_EARNINGS}>
      <TaxQuestionComic />
    </Sequence>
    <Sequence from={verifiedCues.THREE_QUESTIONS} durationInFrames={verifiedCues.FIRST - verifiedCues.THREE_QUESTIONS}>
      <ThreeStepIntro />
    </Sequence>
    <Sequence from={verifiedCues.FIRST} durationInFrames={verifiedCues.SECOND - verifiedCues.FIRST}>
      <StaticComicScene image="05-qualifying-director-test.png" duration={verifiedCues.SECOND - verifiedCues.FIRST} />
    </Sequence>
    <Sequence from={verifiedCues.SECOND} durationInFrames={verifiedCues.THIRD - verifiedCues.SECOND}>
      <StaticComicScene image="06-internal-funds-test.png" duration={verifiedCues.THIRD - verifiedCues.SECOND} pan="left" />
    </Sequence>
    <Sequence from={verifiedCues.THIRD} durationInFrames={verifiedCues.CALCULATION_START - verifiedCues.THIRD}>
      <Section140BComic />
    </Sequence>
    <Sequence from={verifiedCues.CALCULATION_START} durationInFrames={verifiedCues.AUGUST_TO_OCTOBER - verifiedCues.CALCULATION_START}>
      <RateWarning />
    </Sequence>
    <Sequence from={verifiedCues.AUGUST_TO_OCTOBER} durationInFrames={verifiedCues.FORMULA1_RM120K - verifiedCues.AUGUST_TO_OCTOBER}>
      <MonthEndComic />
    </Sequence>
    <Sequence from={verifiedCues.FORMULA1_RM120K} durationInFrames={verifiedCues.REPAYMENT_RM20K - verifiedCues.FORMULA1_RM120K}>
      <AugustCalculation />
    </Sequence>
    <Sequence from={verifiedCues.REPAYMENT_RM20K} durationInFrames={verifiedCues.TOTAL_RM2333 - verifiedCues.REPAYMENT_RM20K}>
      <NovemberCalculation />
    </Sequence>
    <Sequence from={verifiedCues.TOTAL_RM2333} durationInFrames={verifiedCues.CONSEQUENCES - verifiedCues.TOTAL_RM2333}>
      <TotalLogic />
    </Sequence>
    <Sequence from={verifiedCues.CONSEQUENCES} durationInFrames={verifiedCues.MR_LEE_BASE_CASE - verifiedCues.CONSEQUENCES}>
      <CompanyTreatmentComic />
    </Sequence>
    <Sequence from={verifiedCues.MR_LEE_BASE_CASE} durationInFrames={verifiedCues.COMPLIANCE_CHECKLIST - verifiedCues.MR_LEE_BASE_CASE}>
      <MrLeeTreatmentComic />
    </Sequence>
    <Sequence from={verifiedCues.COMPLIANCE_CHECKLIST} durationInFrames={verifiedDurationInFrames - verifiedCues.COMPLIANCE_CHECKLIST}>
      <TraceComic />
    </Sequence>
    <SubtitleLayer />
  </AbsoluteFill>
);
