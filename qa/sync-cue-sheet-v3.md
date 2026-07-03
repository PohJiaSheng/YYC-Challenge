# Sync Cue Sheet V3

Status: V3 cue sheet for `YYCFinalV3`.

Timing basis: V3 script, exact V3 audio duration, and FFmpeg silence detection. No reliable local ASR or manual listening was available in this environment, so human listening verification is still required.

Tolerances:

- Important text reveal: within 6 frames of the spoken phrase.
- Scene transition: within 10 frames.
- Calculation result: reveal only when the result is spoken, not earlier.

## Phrase-Level Cues

| # | Spoken phrase | Audio start | Audio end | Start frame | End frame | Scene | Visual element | Visual reveal frame | Tolerance | QA status |
|---:|---|---:|---:|---:|---:|---:|---|---:|---:|---|
| 1 | Imagine this. | 00:00:00.000 | 00:00:01.533 | 0 | 46 | 1 | Opening case layout | 0 | 10 | Pass by code timing; human listening required |
| 2 | ABC Sendirian Berhad gives its director, Mr Lee | 00:00:01.533 | 00:00:09.467 | 46 | 284 | 1 | ABC and Mr Lee cards | 0 | 10 | Pass by code timing; supporting visuals pre-enter |
| 3 | one hundred and twenty thousand ringgit | 00:00:09.467 | 00:00:12.833 | 284 | 385 | 1 | RM120,000 transfer label | 282 | 6 | Pass by code timing |
| 4 | from retained earnings | 00:00:12.833 | 00:00:16.367 | 385 | 491 | 1 | Source: retained earnings | 379 | 6 | Pass by code timing |
| 5 | Malaysian tax law may still require ABC to recognise interest income | 00:00:16.367 | 00:00:21.933 | 491 | 658 | 2 | Tax consequence heading | 516 | 10 | Pass by code timing |
| 6 | To decide, ask three questions | 00:00:21.933 | 00:00:26.733 | 658 | 802 | 3 | Three-question cards | 658 | 10 | Pass by code timing |
| 7 | qualifying director | 00:00:26.733 | 00:00:37.833 | 802 | 1135 | 4 | Qualifying director result | 910 | 6 | Needs human listening for exact phrase |
| 8 | Retained earnings are internal funds | 00:00:37.833 | 00:00:43.533 | 1135 | 1306 | 5 | Internal funds result | 1267 | 6 | Needs human listening for exact phrase |
| 9 | No | 00:00:43.533 | 00:00:46.533 | 1306 | 1396 | 6 | Interest charged? No | 1366 | 6 | Needs human listening for exact phrase |
| 10 | section one-forty-B deems interest income to ABC | 00:00:46.533 | 00:00:51.133 | 1396 | 1534 | 6 | Section 140B conclusion banner | 1406 | 6 | Pass by code timing |
| 11 | illustrative Average Lending Rate of five percent | 00:00:57.600 | 00:01:01.333 | 1728 | 1840 | 7 | Illustrative ALR: 5% | 1728 | 6 | Pass by code timing |
| 12 | actual monthly rates published by Bank Negara Malaysia | 00:01:01.333 | 00:01:06.367 | 1840 | 1991 | 7 | Actual monthly BNM rates warning | 1840 | 6 | Pass by code timing |
| 13 | outstanding balance at each month end | 00:01:06.367 | 00:01:12.867 | 1991 | 2186 | 8 | Month-end chips | 1991 | 10 | Pass by code timing |
| 14 | one hundred and twenty thousand | 00:01:15.300 | 00:01:17.233 | 2259 | 2317 | 9 | RM120,000 formula part | 2253 | 6 | Pass by code timing |
| 15 | five percent | 00:01:17.233 | 00:01:19.200 | 2317 | 2376 | 9 | x 5% formula part | 2311 | 6 | Pass by code timing |
| 16 | one twelfth | 00:01:19.200 | 00:01:20.733 | 2376 | 2422 | 9 | x 1/12 formula part | 2370 | 6 | Pass by code timing |
| 17 | for three months | 00:01:20.733 | 00:01:24.933 | 2422 | 2548 | 9 | x 3 formula part | 2416 | 6 | Pass by code timing |
| 18 | one thousand five hundred ringgit | 00:01:24.933 | 00:01:26.033 | 2548 | 2581 | 9 | RM1,500 result | 2548 | 0 early / 6 late | Pass by code timing |
| 19 | repays twenty thousand ringgit on the fifteenth of November | 00:01:26.033 | 00:01:34.733 | 2581 | 2842 | 10 | 15 Nov repayment: RM20,000 | 2575 | 6 | Pass by code timing |
| 20 | balance therefore becomes one hundred thousand ringgit | 00:01:34.733 | 00:01:42.400 | 2842 | 3072 | 10 | Month-end balance RM100,000 | 3040 | 6 | Needs human listening for exact phrase |
| 21 | One hundred thousand | 00:01:42.400 | 00:01:46.867 | 3072 | 3206 | 10 | RM100,000 formula part | 3066 | 6 | Pass by code timing |
| 22 | five percent | 00:01:46.867 | 00:01:50.300 | 3206 | 3309 | 10 | x 5% formula part | 3200 | 6 | Pass by code timing |
| 23 | one twelfth | 00:01:50.300 | 00:01:52.367 | 3309 | 3371 | 10 | x 1/12 formula part | 3303 | 6 | Pass by code timing |
| 24 | for two months | 00:01:52.367 | 00:02:01.333 | 3371 | 3640 | 10 | x 2 formula part | 3365 | 6 | Pass by code timing |
| 25 | eight hundred and thirty-three ringgit and thirty-three sen | 00:02:01.333 | 00:02:05.133 | 3640 | 3754 | 10 | RM833.33 result | 3640 | 0 early / 6 late | Pass by code timing |
| 26 | two thousand three hundred and thirty-three ringgit and thirty-three sen | 00:02:05.133 | 00:02:10.000 | 3754 | 3900 | 11 | RM2,333.33 total | 3754 | 0 early / 6 late | Pass by code timing |
| 27 | later month-end balances | 00:02:10.000 | 00:02:15.000 | 3900 | 4050 | 11 | Repayment affects later month-end balances only | 3900 | 6 | Pass by code timing |
| 28 | Year of Assessment Twenty Twenty-Six company tax computation | 00:02:17.833 | 00:02:22.833 | 4135 | 4285 | 12 | YA 2026 tax computation | 4135 | 6 | Pass by code timing |
| 29 | agreement, approvals, bank records and monthly loan schedule | 00:02:22.833 | 00:02:24.833 | 4285 | 4345 | 12 | Supporting document cards | 4170-4245 | 6 | Needs human listening for exact phrase |
| 30 | no taxable loan-interest employment benefit | 00:02:24.833 | 00:02:30.000 | 4345 | 4500 | 13 | Internal-funds base case card | 4345 | 6 | Pass by code timing |
| 31 | external borrowing | 00:02:30.000 | 00:02:34.000 | 4500 | 4620 | 13 | External-fund variation card | 4494 | 6 | Pass by code timing |
| 32 | waiver | 00:02:34.000 | 00:02:37.667 | 4620 | 4730 | 13 | Waiver variation card | 4614 | 6 | Pass by code timing |
| 33 | T: Trace the funds | 00:02:41.500 | 00:02:42.667 | 4845 | 4880 | 14 | TRACE T step | 4839 | 6 | Pass by code timing |
| 34 | R: Review the borrower | 00:02:42.667 | 00:02:44.333 | 4880 | 4930 | 14 | TRACE R step | 4874 | 6 | Pass by code timing |
| 35 | A: Apply the monthly calculation | 00:02:43.833 | 00:02:45.167 | 4915 | 4955 | 14 | TRACE A step | 4909 | 6 | Needs human listening for exact phrase |
| 36 | C: Confirm employee-side issues | 00:02:45.000 | 00:02:46.333 | 4950 | 4990 | 14 | TRACE C step | 4944 | 6 | Needs human listening for exact phrase |
| 37 | E: Evidence and report the treatment | 00:02:46.167 | 00:02:48.000 | 4985 | 5040 | 14 | TRACE E step | 4979 | 6 | Needs human listening for exact phrase |
| 38 | A director's loan may look simple | 00:02:48.833 | 00:02:51.669 | 5065 | 5150 | 14 | Final conclusion | 5059 | 6 | Pass by code timing |

## Required QA Checkpoints

| # | Checkpoint | Narration timestamp | Expected visual frame | Actual visual frame | Difference | Pass/Fail | Correction made |
|---:|---|---:|---:|---:|---:|---|---|
| 1 | Opening transfer of RM120,000 | 00:00:09.467 | 284 | 282 | -2 | Pass | Delayed RM label in V3 opening scene |
| 2 | Qualifying-director reveal | 00:00:30.333 | 910 | 910 | 0 | Pass by code timing | Used V3 local reveal instead of V2 scene timing |
| 3 | Internal-funds reveal | 00:00:42.433 | 1273 | 1273 | 0 | Pass by code timing | Rebuilt Scene 5 timing |
| 4 | Section 140B conclusion | 00:00:46.867 | 1406 | 1406 | 0 | Pass | Moved conclusion reveal earlier within V3 Scene 6 |
| 5 | Illustrative 5% warning | 00:00:57.600 | 1728 | 1728 | 0 | Pass | Split 5% and actual-rate warning reveals |
| 6 | First formula: RM120,000 | 00:01:15.300 | 2259 | 2253 | -6 | Pass | Shifted to 6-frame lead for readability |
| 7 | First formula: x 5% | 00:01:17.233 | 2317 | 2311 | -6 | Pass | Shifted to 6-frame lead for readability |
| 8 | First formula: x 1/12 | 00:01:19.200 | 2376 | 2370 | -6 | Pass | Shifted to 6-frame lead for readability |
| 9 | First formula: x 3 | 00:01:20.733 | 2422 | 2416 | -6 | Pass | Shifted to 6-frame lead for readability |
| 10 | RM1,500 result | 00:01:24.933 | 2548 | 2548 | 0 | Pass | Result delayed until spoken result cue |
| 11 | 15 November repayment | 00:01:26.033 | 2581 | 2575 | -6 | Pass | Repayment appears within allowed lead |
| 12 | Updated RM100,000 balance | 00:01:41.533 | 3046 | 3040 | -6 | Pass by code timing | Balance reveal delayed until after repayment explanation |
| 13 | Second formula: all components | 00:01:42.400 | 3072 | 3066 | -6 | Pass | Component reveals use V3 phrase cues |
| 14 | RM833.33 result | 00:02:01.333 | 3640 | 3640 | 0 | Pass | Result delayed until spoken result cue |
| 15 | RM2,333.33 total | 00:02:05.133 | 3754 | 3754 | 0 | Pass | Total appears at Scene 11 start and remains prominent over 4 seconds |
| 16 | Company-side tax treatment | 00:02:17.833 | 4135 | 4135 | 0 | Pass | Computation and records reveal in spoken order |
| 17 | Mr Lee base case / variations | 00:02:24.833 | 4345 | 4345 | 0 | Pass | Base, external and waiver cards reveal sequentially |
| 18 | Every TRACE letter | 00:02:41.500 | 4845 | 4839 | -6 | Pass by code timing | TRACE steps reveal sequentially; human listening still required |
| 19 | Final conclusion | 00:02:48.833 | 5065 | 5059 | -6 | Pass | Conclusion holds until composition end |

Maximum code-level audio-to-animation timing difference in this cue sheet: 6 frames.

Human listening note: Because no reliable ASR or manual audio playback verification was available, the checkpoint pass status confirms code timing against the cue sheet, not independent spoken-word verification.
