"""Split a module whose ## sections are really separate modules.

A module built as "## Topic" with "### " subsections underneath - each topic
carrying its own Implementation, Libraries, Example and Practice -
is several modules in one file. This cuts it at the topic boundaries, promotes
the subsections to sections, and writes one file per topic.

Module ids come from the filename slug, so the new ids are new URLs; the old
module's id disappears and anything pointing at it has to be repointed. The
caller passes the new (number, code, slug, title, goal, overview) for each
piece, and whatever cross-references need rewriting.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content" / "1_Round_1"

TAIL = ("Implementation", "Libraries", "Example", "Practice")


def topics(text):
    """The ## sections that are real topics, with their bodies."""
    out = {}
    for m in re.finditer(r"^## (.+)$", text, flags=re.M):
        name = m.group(1).strip()
        nxt = re.search(r"^## ", text[m.end():], flags=re.M)
        end = m.end() + (nxt.start() if nxt else len(text) - m.end())
        out[name] = text[m.end():end]
    return out


def write_piece(number, code, slug, title, goal, overview, body, prereqs):
    """One new module file, with the topic's subsections promoted to sections."""
    body = re.sub(r"^### ", "## ", body, flags=re.M).strip()
    prereq_lines = "\n".join(f"- [{t}]({f})" for t, f in prereqs)
    text = (
        f"# {number} · {code} — {title}\n\n"
        f"> **Goal:** {goal}\n"
        f"> **Stage:** Round 1 — Foundations.\n\n"
        f"## Prerequisites\n\n{prereq_lines}\n\n"
        f"## Overview\n\n{overview.strip()}\n\n"
        f"{body}\n"
    )
    path = CONTENT / f"{number}-{code}-{slug}.md"
    path.write_text(re.sub(r"\n{3,}", "\n\n", text))
    return path
