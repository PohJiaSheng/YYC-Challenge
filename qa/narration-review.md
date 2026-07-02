# Narration Review

Audio file reviewed: `audio/narration-v1.wav`

## Objective Audio Facts

- Exact duration: 179.477333 seconds (`00:02:59.477`)
- Frame-aligned duration at 30 fps: 5,385 frames, or 179.500 seconds
- File format: PCM WAV
- Channels: 1
- Sample rate: 48,000 Hz
- Bit depth: 16-bit
- Approximate approved-script token count: 461
- Average pace: approximately 154 words per minute

## Script Comparison Status

The approved script text in `content/final-script-v1.md` was used as the source
for `content/subtitles-v1.srt` and `content/narration-timing-v1.md`.

No reliable automated transcript could be generated in this environment:

- `ffmpeg` and `ffprobe` were not available.
- Python was not available as a command.
- Whisper, Vosk and SoX were not available as commands.
- Windows Speech Recognition components were listed, but runtime recognition
  failed with a platform support error.

Result: no wording mismatch is confirmed by tooling, but exact spoken-word
comparison remains a required human listening check before final production.

## Words or Sentences That Are Unclear

Unable to verify word clarity automatically because no reliable local ASR
transcript was available. Human listening should specifically check:

- "qualifying director under the Malaysian tax definition"
- "Illustrative ALR: 5% — actual monthly BNM rates must be used"
- the two calculation expressions
- "company-side deemed interest"
- "TRACE, a presenter-created checklist"

## Sections Spoken Too Quickly

No objective evidence of overly fast overall pacing. The average pace is about
154 words per minute, which is slower than the original target narration range.

The calculation sections still need careful visual timing because the formulas
are cognitively dense even if the narration is not fast:

- Scene 9: August to October calculation
- Scene 10: November to December calculation
- Scene 11: total and repayment logic

## Excessive Pauses

Waveform analysis using 100 ms windows and a -45 dB threshold found 21 quiet
runs longer than 0.5 seconds, totalling approximately 16.577 seconds.

Notable quiet runs:

- 00:00:00.000 to 00:00:01.300: leading silence
- 00:00:46.300 to 00:00:47.000: possible scene-break pause
- 00:00:59.000 to 00:00:59.900: possible scene-break pause
- 00:01:28.100 to 00:01:29.000: possible calculation pause
- 00:01:45.500 to 00:01:46.500: possible calculation pause
- 00:02:28.900 to 00:02:29.800: possible personal-treatment pause
- 00:02:46.200 to 00:02:47.600: longest detected quiet run
- 00:02:57.500 to 00:02:59.477: trailing quiet region, split by a brief non-quiet blip

The leading and trailing silence could be trimmed in audio mastering, but the
current reviewed file should be treated as 179.477333 seconds unless replaced.

## Mismatches Against Approved Script

No mismatch is confirmed. Exact mismatch detection is not complete because no
trusted transcript could be produced locally.

No approved tax content was rewritten in the timing plan or subtitle file.

## Duration Safety

The recording is technically below the 180-second maximum by approximately
0.523 seconds. At 30 fps, a final composition rounded up to 5,385 frames would
be 179.500 seconds, leaving 15 frames below the 180-second limit.

This is not a comfortable production buffer. The final source frame must appear
during the narration, not after it. Any post-audio hold, delayed outro, render
padding or timing drift could exceed the 180-second cap.

## Rerecording Recommendation

Rerecording is recommended if the final video needs a comfortable compliance
buffer below 180 seconds. A revised narration around 170 to 175 seconds would
better match the approved production target and leave room for the final source
frame.

If rerecording is not desired, the safer alternative is to trim leading and
trailing silence and keep the final video duration to 5,385 frames or less.
Human listening is still required to confirm that trimming does not cut speech.

## Ready for Final Production?

Conditionally ready for timing review, not yet final production.

The timing plan and subtitles are ready for review against the current WAV.
Final Remotion production should wait until:

- the user confirms the 179.477333-second narration is acceptable despite the
  tight duration buffer, or supplies a shorter narration;
- a human listener confirms the recording matches the approved script;
- the final source frame timing is approved to occur during the last 5 seconds
  of narration.
