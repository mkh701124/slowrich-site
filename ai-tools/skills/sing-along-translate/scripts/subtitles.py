"""Extract subtitle cues as JSON and render translated tracks with unchanged timings."""
import argparse
import html
import json
from pathlib import Path
import re


SEPARATOR = re.compile(r"(\n[ \t]*\n(?:[ \t]*\n)*)")
TIMING = re.compile(
    r"^(?:\d{2,}:)?\d{2}:\d{2}[.,]\d{3}[ \t]+-->[ \t]+"
    r"(?:\d{2,}:)?\d{2}:\d{2}[.,]\d{3}(?:[ \t].*)?$"
)
VTT_METADATA = re.compile(r"^(?:WEBVTT|NOTE|REGION|STYLE)(?:\s|$)")


def load_subtitles(source):
    suffix = source.suffix.lower()
    if suffix not in {".srt", ".vtt"}:
        raise ValueError("Choose a .vtt or .srt source.")
    blocks = SEPARATOR.split(source.read_text(encoding="utf-8-sig"))
    cues = []
    for index in range(0, len(blocks), 2):
        block = blocks[index]
        if not block.strip() or (suffix == ".vtt" and VTT_METADATA.match(block)):
            continue
        lines = block.splitlines(keepends=True)
        timing_index = next(
            (i for i, line in enumerate(lines[:2]) if TIMING.fullmatch(line.rstrip("\n"))),
            None,
        )
        if timing_index is None or timing_index + 1 >= len(lines):
            raise ValueError(f"Invalid subtitle cue near cue {len(cues) + 1}.")
        cues.append((index, "".join(lines[:timing_index + 1]), "".join(lines[timing_index + 1:])))
    if not cues:
        raise ValueError("No subtitle cues found.")
    return blocks, cues


def render(args, blocks, cues):
    if args.source.suffix.lower() != args.output.suffix.lower():
        raise ValueError("The output must use the same subtitle format as the source.")
    translations = json.loads(args.translations.read_text(encoding="utf-8-sig"))
    expected = {str(i) for i in range(1, len(cues) + 1)}
    if not isinstance(translations, dict) or set(translations) != expected:
        raise ValueError("Translation keys must match all extracted cue numbers.")
    for number, (index, heading, original) in enumerate(cues, start=1):
        text = translations[str(number)]
        if not isinstance(text, str) or not text.strip():
            raise ValueError(f"Missing translation for cue {number}.")
        translation = "\n".join(html.escape(line.strip(), quote=False) for line in text.splitlines() if line.strip())
        prefix = original.rstrip("\n") + "\n" if args.mode == "bilingual" else ""
        blocks[index] = heading + prefix + translation + ("\n" if original.endswith("\n") else "")
    with args.output.open("x", encoding="utf-8", newline="\n") as stream:
        stream.write("".join(blocks))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("extract").add_argument("source", type=Path)
    output = commands.add_parser("render")
    output.add_argument("source", type=Path)
    output.add_argument("translations", type=Path)
    output.add_argument("output", type=Path)
    output.add_argument("--mode", choices=("bilingual", "zh"), default="bilingual")
    args = parser.parse_args()
    try:
        blocks, cues = load_subtitles(args.source)
        if args.command == "extract":
            print(json.dumps({
                str(i): html.unescape(re.sub(r"<[^>]+>", "", cue[2])).strip()
                for i, cue in enumerate(cues, start=1)
            }, ensure_ascii=False, indent=2))
        else:
            render(args, blocks, cues)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
