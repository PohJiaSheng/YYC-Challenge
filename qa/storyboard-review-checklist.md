# Storyboard Review Checklist

Status: created for final storyboard audit before Remotion production.

## Script Coverage

- [x] Every narration sentence from `content/final-script-v1.md` appears in `content/storyboard-v1.md`.
- [x] The approved script wording is not rewritten in the storyboard narration fields.
- [x] Scene narration follows the same order as the approved script.
- [x] The AI-use disclosure appears near the end.

## Source Coverage

- [x] Every substantive tax claim has a source footer or final source-frame reference.
- [x] HASiL PR 8/2015 is cited for the director-loan rule, internal funds, section 140B and month-end calculation.
- [x] HASiL PR 5/2019 is cited for employment perquisite and waiver variation references.
- [x] TRACE is clearly labelled as a presenter-created checklist, not an official HASiL framework.
- [x] Citations are kept out of subtitles.

## Calculation Check

- [x] August to October uses RM120,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 3 = RM1,500.
- [x] November to December uses RM100,000 x Illustrative ALR: 5% — actual monthly BNM rates must be used x 1/12 x 2 = RM833.33.
- [x] Total illustrative deemed interest is RM2,333.33.
- [x] The November repayment is shown as affecting later month-end balances only.
- [x] The calculation matches `content/calculation-check.md`.

## Readability and Load

- [x] Each scene has one main message.
- [x] Visible text is shorter than the narration.
- [x] No scene relies on long paragraph text.
- [x] Important text is planned within safe margins for 1920 x 1080.
- [x] The 5% rate is clearly labelled as illustrative wherever shown.
- [x] Company tax treatment is visually separated from Mr Lee's personal treatment.
- [ ] Scene 13 should be checked carefully in prototype because it contains the densest personal-treatment and variation material.
- [ ] Scene 14 should be checked carefully in prototype because it combines reporting, TRACE, AI disclosure and sources.

## Motion and Timing

- [x] Transitions are restrained and do not require excessive motion.
- [x] Calculation scenes reveal steps progressively.
- [x] The estimated duration is 175 seconds, below the 180-second maximum.
- [x] The final source frame is required to remain visible for at least 5 seconds.
- [x] Subtitle timing notes are included for every scene.

## Production Readiness

- [x] Resolution and frame rate are specified: 1920 x 1080, 30 fps.
- [x] Required assets can be produced with React, TypeScript, CSS and Remotion APIs only.
- [x] No external images, fonts, audio or copyrighted assets are required.
- [x] Storyboard is suitable for a 45-second prototype focusing on Scenes 1 to 6 or a compressed version of Scenes 1 to 8.
