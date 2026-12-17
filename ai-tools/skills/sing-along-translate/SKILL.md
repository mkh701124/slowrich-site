---
name: sing-along-translate
description: Translate a user-provided English WebVTT or SRT subtitle file into Taiwan Traditional Chinese or English–Traditional Chinese bilingual subtitles while preserving the original cue timings.
---

Use this skill when the user supplies a timed English subtitle file and wants a reusable translated subtitle file. Ask for the VTT or SRT if the user provides only a video link. For on-screen translation during YouTube playback, point to the separate browser extension at https://slowrichnotes.com/ai-tools/#browser-extension.

1. Run `python3 scripts/subtitles.py extract SOURCE` using the script path relative to this skill. The JSON output maps each 1-based cue number to its English text.
2. Translate the extracted entries into natural Taiwan Traditional Chinese. Maintain cue boundaries, use consistent terminology across batches, and preserve proper names and meaningful non-speech labels. Keep translations brief enough to read in the available time. Use plain text for the translation, with a newline only when it helps readability. Preserve the full cue map when combining batches. Write it as a UTF-8 JSON object with the original keys.
3. Run `python3 scripts/subtitles.py render SOURCE TRANSLATIONS OUTPUT` to write a bilingual subtitle in the source format, with English above Traditional Chinese. Add `--mode zh` for a Traditional Chinese-only track, including when the output is intended for the browser extension’s separate Chinese subtitle import. Use a new destination such as `video.en-zh-Hant.vtt` or `video.zh-Hant.srt`.
4. Check that the first, last, and representative middle cues match the source timing. Return the generated file. The renderer validates that every cue has a nonempty translation and keeps the original timing lines.
