# Storyboard V1

Status: final storyboard audit after script approval.

Production frame: 1920 x 1080, 30 fps. Target total duration: 175 seconds
(5,250 frames). Maximum permitted duration: 180 seconds.

Storyboard rule: narration below follows `content/final-script-v1.md` exactly.
Visible text is intentionally shorter than narration. Source citations appear as
small scene footers or on the final source frame, not in subtitles.

## Scene 1 - Opening Case Facts

- Start time and end time: 0:00 to 0:12
- Duration: 12 seconds
- Corresponding narration: "ABC Sdn. Bhd. has a 31 December 2026 year end. On 1 August 2026, ABC gives Mr Lee an interest-free RM120,000 advance from retained earnings. Mr Lee is a director, an executive director employee, and holds 40% of ABC. The loan agreement is signed, and the board resolution was prepared the day before. The case assumes all Companies Act approvals and requirements were satisfied."
- On-screen text: "ABC Sdn. Bhd.", "Mr Lee", "RM120,000", "Interest-free advance", "1 August 2026", "Companies Act approvals assumed"
- Visual layout: two clean financial profile panels, ABC on the left and Mr Lee on the right, with a central RM120,000 advance label. Keep all text inside a 150 px safe margin.
- Animation and transition: restrained fade-and-rise for the two panels, then a short line draws from ABC to Mr Lee. Crossfade to Scene 2.
- Source footer: "Case facts; HASiL PR 8/2015, para. 4.2.1"
- Required assets: CSS-built company card, person card, simple arrow, RM amount badge. No external images.
- Subtitle timing notes: split into three subtitle beats: year end and advance; Mr Lee status and holding; documents and Companies Act assumption.
- Remotion implementation notes: use `Sequence` for staged text, `interpolate` with clamped opacity, and `spring` only for subtle entrance movement.

## Scene 2 - The Tax Question

- Start time and end time: 0:12 to 0:19
- Duration: 7 seconds
- Corresponding narration: "The tax question is: is this just a loan, or does Malaysian tax law still care?"
- On-screen text: "Just a loan?", "Or does tax law still care?"
- Visual layout: hold the ABC-to-Mr Lee structure in the background at low opacity; bring the question into the centre.
- Animation and transition: question text fades in, then the background shifts slightly darker before Scene 3.
- Source footer: "Question framed from HASiL PR 8/2015 director-loan treatment"
- Required assets: text only, CSS background.
- Subtitle timing notes: keep the full sentence in one subtitle line pair if it fits; otherwise split after "loan".
- Remotion implementation notes: keep background contrast high enough for white or dark text; no motion on the subtitle area.

## Scene 3 - Three-Step Test

- Start time and end time: 0:19 to 0:23
- Duration: 4 seconds
- Corresponding narration: "Use a three-step test."
- On-screen text: "1. Borrower", "2. Funds", "3. Interest"
- Visual layout: three horizontal checkpoint tiles across the centre.
- Animation and transition: tiles appear left to right with 4-frame stagger; transition by highlighting the first tile.
- Source footer: "Presenter structure based on HASiL PR 8/2015"
- Required assets: CSS checkpoint tiles and check icons.
- Subtitle timing notes: one short subtitle only.
- Remotion implementation notes: use a reusable step-card component later; keep this scene simple for prototype reuse.

## Scene 4 - Step 1: Qualifying Director

- Start time and end time: 0:23 to 0:36
- Duration: 13 seconds
- Corresponding narration: "First, is the borrower within the director-loan rule? Mr Lee holds 40%, and under the case assumptions he is a qualifying director under the Malaysian tax definition."
- On-screen text: "Step 1: Borrower", "Mr Lee holds 40%", "Qualifying director under the Malaysian tax definition"
- Visual layout: Mr Lee card enlarges slightly. A 40% ownership ring sits beside it. A small source footer stays anchored bottom left.
- Animation and transition: ownership ring fills from 0 to 40%; then a clear "qualifying director" check appears.
- Source footer: "HASiL PR 8/2015, para. 3.5; source map notes subsection 75A(2)"
- Required assets: CSS ownership ring, check badge, Mr Lee profile card.
- Subtitle timing notes: split after the first question; keep "subsection 75A(2)" out of subtitles.
- Remotion implementation notes: use `interpolate` for ring progress and opacity; avoid scaling text above 1.03 to prevent jitter.

## Scene 5 - Step 2: Internal Funds

- Start time and end time: 0:36 to 0:48
- Duration: 12 seconds
- Corresponding narration: "Second, where did the money come from? PR 8/2015 says internal funds include retained earnings. ABC used retained earnings entirely."
- On-screen text: "Step 2: Source of funds", "Retained earnings", "Internal funds"
- Visual layout: a retained earnings reserve block inside the ABC card feeds the RM120,000 advance line.
- Animation and transition: retained earnings block highlights, then the arrow to Mr Lee activates. Transition to interest check by dimming the fund-source labels.
- Source footer: "HASiL PR 8/2015, para. 4.2.1"
- Required assets: CSS retained earnings block, company reserve icon, arrow.
- Subtitle timing notes: three short subtitle beats matching the three narration sentences.
- Remotion implementation notes: keep the label "Internal funds" visible until the scene ends because it supports the next personal-tax conclusion.

## Scene 6 - Step 3: Company-Side Deemed Interest

- Start time and end time: 0:48 to 1:00
- Duration: 12 seconds
- Corresponding narration: "Third, was interest charged? No. For this case, section 140B deems interest income to the company."
- On-screen text: "Step 3: Interest charged?", "No interest charged", "Section 140B: company-side deemed interest"
- Visual layout: interest-rate toggle shows 0%. ABC card receives a "deemed interest" ledger entry.
- Animation and transition: the 0% toggle settles, then a ledger row appears under ABC.
- Source footer: "HASiL PR 8/2015, paras. 4.1 and 5.1"
- Required assets: CSS toggle, ledger row, small tax computation icon.
- Subtitle timing notes: split into two subtitles: interest question; section 140B conclusion.
- Remotion implementation notes: keep "company-side" visually tied to ABC to avoid confusion with Mr Lee's personal treatment.

## Scene 7 - Calculation Rate Warning

- Start time and end time: 1:00 to 1:12
- Duration: 12 seconds
- Corresponding narration: "Now the calculation. Illustrative ALR: 5% — actual monthly BNM rates must be used. This is a hypothetical educational case, not a completed actual tax computation."
- On-screen text: "Calculation", "Illustrative ALR: 5% — actual monthly BNM rates must be used.", "Hypothetical educational case"
- Visual layout: calculation workspace with a prominent rate assumption banner. The ALR label must be readable but not styled as an official rate.
- Animation and transition: banner fades in first, then formula workspace slides up.
- Source footer: "HASiL PR 8/2015, para. 5.1; ALR is illustrative only"
- Required assets: CSS calculation panel, assumption banner.
- Subtitle timing notes: use the exact ALR phrase in subtitles; split the hypothetical-case sentence separately.
- Remotion implementation notes: treat the ALR phrase as a reusable constant to prevent inconsistent wording.

## Scene 8 - Month-End Formula

- Start time and end time: 1:12 to 1:18
- Duration: 6 seconds
- Corresponding narration: "PR 8/2015 uses one-twelfth times the month-end balance times the rate."
- On-screen text: "Month-end balance x ALR x 1/12"
- Visual layout: clean formula line in the centre with three labelled components.
- Animation and transition: components reveal in order: balance, rate, one-twelfth.
- Source footer: "HASiL PR 8/2015, para. 5.1"
- Required assets: CSS formula tokens.
- Subtitle timing notes: one subtitle; do not place the source citation in subtitles.
- Remotion implementation notes: use high contrast formula tokens and hold the completed formula for at least 2 seconds.

## Scene 9 - August to October Calculation

- Start time and end time: 1:18 to 1:34
- Duration: 16 seconds
- Corresponding narration: "For August to October, the balance is RM120,000. Using the illustrative ALR: RM120,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 3 equals RM1,500."
- On-screen text: "August to October", "Month-end balance: RM120,000", "x 3 months", "Illustrative ALR: 5% — actual monthly BNM rates must be used.", "Result: RM1,500"
- Visual layout: three month chips for August, September and October sit above a calculation row. The result appears in a company-tax colour.
- Animation and transition: month chips highlight one by one, then the result totals into a ledger row.
- Source footer: "HASiL PR 8/2015, para. 5.1; content/calculation-check.md"
- Required assets: CSS month chips, calculation row, result badge.
- Subtitle timing notes: split before the calculation expression; keep the exact ALR wording together.
- Remotion implementation notes: reveal the expression step by step to keep it readable; do not animate opacity below 0.

## Scene 10 - November to December Calculation

- Start time and end time: 1:34 to 1:50
- Duration: 16 seconds
- Corresponding narration: "Mr Lee repays RM20,000 on 15 November, before month end. November and December therefore use RM100,000. Using the illustrative ALR: RM100,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 2 equals RM833.33."
- On-screen text: "15 November repayment: RM20,000", "November to December", "Month-end balance: RM100,000", "Illustrative ALR: 5% — actual monthly BNM rates must be used.", "Result: RM833.33"
- Visual layout: repayment marker appears on a November timeline, reducing the balance card from RM120,000 to RM100,000 before the November month-end marker.
- Animation and transition: repayment marker drops in; balance number changes once; calculation result fades in and holds.
- Source footer: "HASiL PR 8/2015, para. 5.1; content/calculation-check.md"
- Required assets: CSS timeline, repayment marker, balance card, result badge.
- Subtitle timing notes: split into three subtitle beats: repayment; new balances; calculation result.
- Remotion implementation notes: keep the RM100,000 balance visible after the transition so the month-end logic is clear.

## Scene 11 - Total and Repayment Logic

- Start time and end time: 1:50 to 2:00
- Duration: 10 seconds
- Corresponding narration: "The total illustrative deemed interest is RM2,333.33. The repayment affects later months only because the rule uses each calendar month-end balance after repayments and new advances in that month."
- On-screen text: "Total illustrative deemed interest: RM2,333.33", "Repayment affects later month-end balances only"
- Visual layout: two calculation result rows combine into a total row. Below it, a simple month-end balance timeline shows August to December.
- Animation and transition: RM1,500 and RM833.33 slide into the total; timeline highlights November and December.
- Source footer: "HASiL PR 8/2015, para. 5.1; content/calculation-check.md"
- Required assets: CSS total row, month-end timeline.
- Subtitle timing notes: split after the total amount.
- Remotion implementation notes: hold the final total on screen for at least 4 seconds.

## Scene 12 - ABC Company Treatment

- Start time and end time: 2:00 to 2:13
- Duration: 13 seconds
- Corresponding narration: "For ABC, keep the board resolution, loan agreement, bank records, and monthly loan schedule. If section 140B applies, include the deemed interest in ABC's YA 2026 company tax computation."
- On-screen text: "ABC company file", "Board resolution", "Loan agreement", "Bank records", "Monthly loan schedule", "YA 2026 tax computation"
- Visual layout: document checklist on the left and ABC tax computation ledger on the right.
- Animation and transition: checklist items tick on in sequence, then the deemed-interest total moves into the tax computation ledger.
- Source footer: "HASiL PR 8/2015, paras. 4.1 and 5.1"
- Required assets: CSS document checklist, ledger panel.
- Subtitle timing notes: two subtitles: records to keep; tax computation implication.
- Remotion implementation notes: do not show long document text; use short labels only.

## Scene 13 - Mr Lee Personal Treatment and Variations

- Start time and end time: 2:13 to 2:33
- Duration: 20 seconds
- Corresponding narration: "Because the advance came from internal funds, no loan-interest perquisite is taxed on Mr Lee in this base case. If the facts changed, the answer could change. Payroll reporting is relevant in the external-fund variation where a taxable employment perquisite arises. There is no waiver in the base case. If an employment-related loan were later waived, the waived amount could be taxable in the year of waiver."
- On-screen text: "Mr Lee: no loan-interest perquisite in this base case", "Internal funds", "External-fund variation: payroll may apply", "No waiver in base case"
- Visual layout: split treatment panel: ABC/company-side on the left stays complete; Mr Lee/personal-side on the right shows "no perquisite" for the base case and a smaller "variation" branch.
- Animation and transition: base-case conclusion appears first and remains visible. Variation notes appear below it in smaller type.
- Source footer: "HASiL PR 8/2015, para. 4.2.1; HASiL PR 5/2019, paras. 6.5.2, 6.5.3, 6.5.5 and 6.11"
- Required assets: CSS split panel, base-case badge, variation branch.
- Subtitle timing notes: use four subtitle beats; keep the waiver sentence separate so it is not confused with the base case.
- Remotion implementation notes: this is the densest concept scene; keep only four visible text items and avoid adding decorative detail.

## Scene 14 - Reporting, TRACE, AI Disclosure and Sources

- Start time and end time: 2:33 to 2:55
- Duration: 22 seconds
- Corresponding narration: "Reporting follows the classification: company-side deemed interest goes into ABC's tax workpapers and return. The compliance message is TRACE, a presenter-created checklist: Trace the funds. Review the borrower. Apply the monthly calculation. Confirm employee-side issues. Evidence the reporting. This script used AI assistance for structure, drafting and visual planning. The final source frame lists the official HASiL rulings used."
- On-screen text: "Reporting follows the classification", "TRACE - presenter-created checklist", "Trace funds | Review borrower | Apply monthly calculation | Confirm employee-side issues | Evidence reporting", "AI assistance used for structure, drafting and visual planning", "Sources: HASiL PR 8/2015; HASiL PR 5/2019"
- Visual layout: final compliance checklist occupies the centre for the first two-thirds of the scene. Final source frame replaces it for the last 5 seconds with the two official HASiL public rulings.
- Animation and transition: checklist items appear one by one with restrained opacity. Hard cut or clean fade to the final source frame; no rapid movement.
- Source footer: "TRACE is presenter-created, not an official HASiL framework; HASiL PR 8/2015; HASiL PR 5/2019"
- Required assets: CSS checklist, source frame, AI-use disclosure text.
- Subtitle timing notes: split into reporting, TRACE checklist, AI-use disclosure, and final-source-frame subtitles. Do not include citations in subtitles.
- Remotion implementation notes: final source frame must remain visible for at least 5 seconds. Keep TRACE label clearly marked as presenter-created.

## Audit Notes

- Total scenes: 14
- Estimated total duration: 175 seconds
- Longest scene: Scene 14 at 22 seconds
- Potentially dense scenes: Scene 13 and Scene 14. Both are controlled by limiting visible text and staging information.
- Calculation scenes: Scenes 7 to 11 must use the exact label "Illustrative ALR: 5% — actual monthly BNM rates must be used."
- Source handling: short source footers appear on relevant scenes; final source frame lists the official HASiL rulings used.
