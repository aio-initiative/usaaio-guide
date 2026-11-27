#!/usr/bin/env python3
"""Compile the small section-listing TikZ illustrations to static SVG files."""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

import fitz


ROOT = Path(__file__).resolve().parents[2]
SOURCE_ROOT = ROOT / "scripts" / "module-illustrations"
OUTPUT_ROOT = ROOT / "assets" / "module-illustrations"
PDFLATEX = "/Library/TeX/texbin/pdflatex"


def compile_one(source: Path, output: Path) -> None:
    with tempfile.TemporaryDirectory(prefix="aio-tikz-") as tmp:
        work = Path(tmp)
        command = [PDFLATEX, "-interaction=nonstopmode", "-halt-on-error", "-output-directory", str(work), str(source)]
        result = subprocess.run(command, cwd=source.parent, capture_output=True, text=True)
        if result.returncode:
            raise RuntimeError(f"pdflatex failed for {source}:\n{result.stdout[-4000:]}\n{result.stderr[-1000:]}")
        pdf = work / f"{source.stem}.pdf"
        if not pdf.exists():
            raise RuntimeError(f"pdflatex produced no PDF for {source}")
        doc = fitz.open(pdf)
        try:
            svg = doc[0].get_svg_image(text_as_path=True)
        finally:
            doc.close()
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(svg, encoding="utf-8")


def sources_for(stage: str | None) -> list[Path]:
    roots = [SOURCE_ROOT / stage] if stage else sorted(p for p in SOURCE_ROOT.iterdir() if p.is_dir())
    return sorted(source for root in roots if root.exists() for source in root.glob("*.tex"))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--stage", help="only build one stage directory")
    args = parser.parse_args()
    if shutil.which(PDFLATEX) is None and not Path(PDFLATEX).exists():
        raise SystemExit(f"Missing pdflatex at {PDFLATEX}")
    sources = sources_for(args.stage)
    if not sources:
        raise SystemExit("No TikZ sources found")
    for source in sources:
        relative = source.relative_to(SOURCE_ROOT).with_suffix(".svg")
        output = OUTPUT_ROOT / relative
        compile_one(source, output)
        print(f"{relative}")


if __name__ == "__main__":
    main()
