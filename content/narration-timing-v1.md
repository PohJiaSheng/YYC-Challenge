# Narration Timing V1

Status: timing draft for review before final Remotion production.

Audio file: `audio/narration-v1.wav`

Exact audio duration: 179.477333 seconds (`00:02:59.477`).

30 fps equivalent: 5,384.32 frames. Use 5,385 frames for a frame-aligned
Remotion composition, giving an estimated video duration of 179.500 seconds.
This is under the 180-second maximum by 15 frames.

Important timing note: no reliable local ASR transcript was available. Windows
Speech Recognition was present as an installed component but failed at runtime,
and no `ffmpeg`, `ffprobe`, Python, Whisper, Vosk or SoX command was available.
The scene timings below therefore scale the locked storyboard proportions to
the exact WAV duration. Human listening is still required to confirm exact
word-to-audio alignment and script match before final production.

Production constraints preserved:

- Resolution: 1920 x 1080
- Frame rate: 30 fps
- Maximum duration: 180 seconds
- Visuals must follow the locked storyboard ordering
- "Illustrative ALR: 5% — actual monthly BNM rates must be used." must remain visible wherever the 5% assumption appears
- Company treatment and director treatment must remain separate
- TRACE must be identified as a presenter-created checklist

## Scene 1 - Opening Case Facts

- Narration start time: 00:00:00.000
- Narration end time: 00:00:12.307
- Duration: 12.307 seconds
- Corresponding script text: "ABC Sdn. Bhd. has a 31 December 2026 year end. On 1 August 2026, ABC gives Mr Lee an interest-free RM120,000 advance from retained earnings. Mr Lee is a director, an executive director employee, and holds 40% of ABC. The loan agreement is signed, and the board resolution was prepared the day before. The case assumes all Companies Act approvals and requirements were satisfied."
- Recommended visual hold time: 11.7 seconds
- Recommended transition time: 0.6 seconds

## Scene 2 - The Tax Question

- Narration start time: 00:00:12.307
- Narration end time: 00:00:19.486
- Duration: 7.179 seconds
- Corresponding script text: "The tax question is: is this just a loan, or does Malaysian tax law still care?"
- Recommended visual hold time: 6.8 seconds
- Recommended transition time: 0.4 seconds

## Scene 3 - Three-Step Test

- Narration start time: 00:00:19.486
- Narration end time: 00:00:23.589
- Duration: 4.102 seconds
- Corresponding script text: "Use a three-step test."
- Recommended visual hold time: 3.8 seconds
- Recommended transition time: 0.3 seconds

## Scene 4 - Step 1: Qualifying Director

- Narration start time: 00:00:23.589
- Narration end time: 00:00:36.921
- Duration: 13.333 seconds
- Corresponding script text: "First, is the borrower within the director-loan rule? Mr Lee holds 40%, and under the case assumptions he is a qualifying director under the Malaysian tax definition."
- Recommended visual hold time: 12.7 seconds
- Recommended transition time: 0.6 seconds

## Scene 5 - Step 2: Internal Funds

- Narration start time: 00:00:36.921
- Narration end time: 00:00:49.228
- Duration: 12.307 seconds
- Corresponding script text: "Second, where did the money come from? PR 8/2015 says internal funds include retained earnings. ABC used retained earnings entirely."
- Recommended visual hold time: 11.7 seconds
- Recommended transition time: 0.6 seconds

## Scene 6 - Step 3: Company-Side Deemed Interest

- Narration start time: 00:00:49.228
- Narration end time: 00:01:01.535
- Duration: 12.307 seconds
- Corresponding script text: "Third, was interest charged? No. For this case, section 140B deems interest income to the company."
- Recommended visual hold time: 11.7 seconds
- Recommended transition time: 0.6 seconds

## Scene 7 - Calculation Rate Warning

- Narration start time: 00:01:01.535
- Narration end time: 00:01:13.842
- Duration: 12.307 seconds
- Corresponding script text: "Now the calculation. Illustrative ALR: 5% — actual monthly BNM rates must be used. This is a hypothetical educational case, not a completed actual tax computation."
- Recommended visual hold time: 11.7 seconds
- Recommended transition time: 0.6 seconds

## Scene 8 - Month-End Formula

- Narration start time: 00:01:13.842
- Narration end time: 00:01:19.996
- Duration: 6.154 seconds
- Corresponding script text: "PR 8/2015 uses one-twelfth times the month-end balance times the rate."
- Recommended visual hold time: 5.9 seconds
- Recommended transition time: 0.3 seconds

## Scene 9 - August to October Calculation

- Narration start time: 00:01:19.996
- Narration end time: 00:01:36.405
- Duration: 16.409 seconds
- Corresponding script text: "For August to October, the balance is RM120,000. Using the illustrative ALR: RM120,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 3 equals RM1,500."
- Recommended visual hold time: 15.8 seconds
- Recommended transition time: 0.6 seconds

## Scene 10 - November to December Calculation

- Narration start time: 00:01:36.405
- Narration end time: 00:01:52.814
- Duration: 16.409 seconds
- Corresponding script text: "Mr Lee repays RM20,000 on 15 November, before month end. November and December therefore use RM100,000. Using the illustrative ALR: RM100,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 2 equals RM833.33."
- Recommended visual hold time: 15.8 seconds
- Recommended transition time: 0.6 seconds

## Scene 11 - Total and Repayment Logic

- Narration start time: 00:01:52.814
- Narration end time: 00:02:03.070
- Duration: 10.256 seconds
- Corresponding script text: "The total illustrative deemed interest is RM2,333.33. The repayment affects later months only because the rule uses each calendar month-end balance after repayments and new advances in that month."
- Recommended visual hold time: 9.8 seconds
- Recommended transition time: 0.5 seconds

## Scene 12 - ABC Company Treatment

- Narration start time: 00:02:03.070
- Narration end time: 00:02:16.403
- Duration: 13.333 seconds
- Corresponding script text: "For ABC, keep the board resolution, loan agreement, bank records, and monthly loan schedule. If section 140B applies, include the deemed interest in ABC's YA 2026 company tax computation."
- Recommended visual hold time: 12.7 seconds
- Recommended transition time: 0.6 seconds

## Scene 13 - Mr Lee Personal Treatment and Variations

- Narration start time: 00:02:16.403
- Narration end time: 00:02:36.915
- Duration: 20.512 seconds
- Corresponding script text: "Because the advance came from internal funds, no loan-interest perquisite is taxed on Mr Lee in this base case. If the facts changed, the answer could change. Payroll reporting is relevant in the external-fund variation where a taxable employment perquisite arises. There is no waiver in the base case. If an employment-related loan were later waived, the waived amount could be taxable in the year of waiver."
- Recommended visual hold time: 19.8 seconds
- Recommended transition time: 0.7 seconds

## Scene 14 - Reporting, TRACE, AI Disclosure and Sources

- Narration start time: 00:02:36.915
- Narration end time: 00:02:59.477
- Duration: 22.563 seconds
- Corresponding script text: "Reporting follows the classification: company-side deemed interest goes into ABC's tax workpapers and return. The compliance message is TRACE, a presenter-created checklist: Trace the funds. Review the borrower. Apply the monthly calculation. Confirm employee-side issues. Evidence the reporting. This script used AI assistance for structure, drafting and visual planning. The final source frame lists the official HASiL rulings used."
- Recommended visual hold time: 22.6 seconds
- Recommended transition time: 0.0 seconds

Final source-frame instruction: because the audio is only 0.523 seconds below
the 180-second maximum, the final source frame must appear during the last
5 seconds of narration, not after the narration ends.
