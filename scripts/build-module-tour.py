"""Builds an example notebook from a module, by running every call in it.

Each module's code blocks are a list of (comment, call) pairs in document
order. This pulls them out, executes each one, and writes the value it
returns back under it as a `# ->` comment, so the notebook reads as a
transcript without anyone having to run it.

    python scripts/build-module-tour.py 1.2

Configuration per module lives in MODULES below: the setup each group of
calls needs, and any lines that are illustrative rather than runnable.
"""
import io
import json
import re
import sys
import contextlib
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content" / "1_Round_1"
NOTEBOOKS = ROOT / "notebooks"

# Sections whose code is prose-illustrative rather than a list of calls.
SKIP_SECTIONS = {"Overview", "Prerequisites", "Practice", "Gotchas"}


def extract(path, skip_sections):
    """Every (section, sub-group, comment, call) in a module, in order."""
    items, section, sub, in_block, pending = [], "", "", False, None
    buf = []
    for ln in path.read_text().split("\n"):
        if ln.startswith("## "):
            section, sub = ln[3:].strip(), ""
        m = re.match(r"^\*\*(.+?)\.?\*\*$", ln.strip())
        if m and not in_block:
            sub = m.group(1).rstrip(".")
        if ln.startswith("```python"):
            in_block, pending = True, None
            continue
        if in_block and ln.strip() == "```":
            in_block = False
            continue
        if not in_block or section in skip_sections:
            continue
        st = ln.rstrip()
        if st.strip().startswith("#") and not buf:
            pending = st.strip().lstrip("# ").strip()
        elif st.strip() or buf:
            buf.append(st)
            joined = "\n".join(buf)
            # a call can span lines; wait until the brackets close
            if sum(joined.count(o) - joined.count(c)
                   for o, c in ("()", "[]", "{}")) > 0:
                continue
            items.append({"section": section, "sub": sub,
                          "comment": pending or "", "code": joined})
            buf, pending = [], None
    return items


def comment_block(text, first, cont, width=76):
    """Render a value as comment lines, wrapping anything too wide."""
    out = []
    for i, line in enumerate(text.split("\n")):
        prefix = first if i == 0 else cont
        while len(prefix) + len(line) > width:
            cut = line.rfind(" ", 0, width - len(prefix))
            if cut <= 0:
                break
            out.append(prefix + line[:cut])
            line, prefix = line[cut + 1:], cont
        out.append(prefix + line)
    return out


def build(key, cfg, ns):
    path = next(CONTENT.glob(f"{key}-*.md"))
    items = extract(path, SKIP_SECTIONS | set(cfg.get("skip_sections", ())))
    skip_code = set(cfg.get("skip", ()))

    groups = []
    for it in items:
        if it["code"] in skip_code or any(p in it["code"] for p in cfg.get("skip_contains", ())):
            continue
        gk = (it["section"], it["sub"])
        if not groups or groups[-1][0] != gk:
            groups.append((gk, []))
        groups[-1][1].append(it)

    def run(code):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            exec(code, ns)
        return buf.getvalue()

    def md(text):
        return {"cell_type": "markdown", "metadata": {},
                "source": text.splitlines(keepends=True)}

    def code_cell(src, inline_output=False):
        # tour cells were already executed line by line to build the transcript,
        # so only the extra snippets need running here
        out = run(src) if inline_output else ""
        if inline_output and out:
            body = "\n".join("# " + l if l else "#"
                             for l in out.rstrip("\n").split("\n"))
            src = src.rstrip("\n") + "\n\n# output:\n" + body + "\n"
        return {"cell_type": "code", "execution_count": None, "metadata": {},
                "source": src.rstrip("\n").splitlines(keepends=True), "outputs": []}

    def transcript(expr):
        # some lines exist to show that they fail; the exception IS the output
        if expr in cfg.get("raises", ()):
            try:
                exec(expr, ns)
            except Exception as exc:                        # noqa: BLE001
                return [f"# -> raises {type(exc).__name__}: {exc}"]
            return ["# -> (expected this to raise, and it did not)"]
        try:
            value = eval(expr, ns)
        except SyntaxError:
            exec(expr, ns)
            return ["# -> (statement: it changes a variable rather than returning)"]
        if value is None:
            return ["# -> None"]
        return comment_block(repr(value), "# -> ", "#    ")

    cells = [md(cfg["intro"]), code_cell(cfg["preamble"])]
    exec(cfg["preamble"], ns)

    failures, section = [], None
    for (sec, sub), group in groups:
        if sec != section:
            section = sec
            cells.append(md(f"## {sec}\n"))
        if sub:
            cells.append(md(f"**{sub}.**\n"))

        # A module's own calls can mutate the shared objects (astype, sort, fillna),
        # so each group starts from the same inputs the reader sees at the top.
        if cfg.get("reset"):
            exec(cfg["reset"], ns)
        setup = cfg.get("inputs", {}).get((sec, sub)) or cfg.get("inputs", {}).get(sec, "")
        body_code = "\n".join(b["code"] for b in group)
        src = []
        if setup:
            exec(setup, ns)
            names = [n.strip() for l in setup.split("\n") if "=" in l
                     for n in l.split("=")[0].split(",")]
            used = [n for n in names if re.search(rf"\b{re.escape(n)}\b", body_code)]
            if used:
                # keep the setup block whole — a DataFrame literal spans lines
                src.append("# inputs for this group")
                src += setup.split("\n")
                for n in used:
                    src += comment_block(repr(ns[n]), f"# {n} -> ",
                                         "# " + " " * (len(n) + 4))
                src.append("")

        for i, b in enumerate(group):
            src.append(f"# {b['comment']}")
            src.append(b["code"])
            try:
                src += transcript(b["code"])
            except Exception as exc:                       # noqa: BLE001
                failures.append((sec, sub, b["code"], f"{type(exc).__name__}: {exc}"))
                src = src[:-2]
                continue
            if i < len(group) - 1:
                src.append("")
        if any(l.strip() and not l.startswith("#") for l in src):
            cells.append(code_cell("\n".join(src)))

    for title, snippet in cfg.get("extra", []):
        if cfg.get("reset"):
            exec(cfg["reset"], ns)          # the tour above leaves df elsewhere
        cells.append(md(f"## {title}\n"))
        cells.append(code_cell(snippet, inline_output=True))

    nb = {"cells": cells,
          "metadata": {"usaaio": {"module": cfg["module_id"], "title": cfg["title"],
                                  "description": cfg["description"]},
                       "kernelspec": {"display_name": "Python 3", "language": "python",
                                      "name": "python3"},
                       "language_info": {"name": "python"}},
          "nbformat": 4, "nbformat_minor": 5}
    out = NOTEBOOKS / f"{cfg['slug']}.ipynb"
    out.write_text(json.dumps(nb, indent=1) + "\n")

    code_cells = sum(1 for c in cells if c["cell_type"] == "code")
    print(f"{out.name}: {len(cells)} cells ({code_cells} code), "
          f"{sum(1 for c in cells for l in c['source'] if l.startswith('# -> '))} calls traced")
    for sec, sub, code, err in failures:
        print(f"  SKIPPED [{sec} / {sub}] {code}\n      {err}")
    return failures


def build_authored(cfg, ns):
    """Build a notebook from hand-written cells, inlining what each one prints.

    Used for modules whose code is implementations and demonstrations rather
    than a list of single calls.
    """
    def run(code):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            exec(code, ns)
        return buf.getvalue()

    cells = []
    for kind, body in cfg["cells"]:
        if kind == "md":
            cells.append({"cell_type": "markdown", "metadata": {},
                          "source": body.splitlines(keepends=True)})
            continue
        out = run(body)
        src = body.rstrip("\n")
        if out:
            shown = "\n".join("# " + l if l else "#"
                               for l in out.rstrip("\n").split("\n"))
            src += "\n\n# output:\n" + shown
        cells.append({"cell_type": "code", "execution_count": None, "metadata": {},
                      "source": src.splitlines(keepends=True), "outputs": []})

    nb = {"cells": cells,
          "metadata": {"usaaio": {"module": cfg["module_id"], "title": cfg["title"],
                                  "description": cfg["description"]},
                       "kernelspec": {"display_name": "Python 3", "language": "python",
                                      "name": "python3"},
                       "language_info": {"name": "python"}},
          "nbformat": 4, "nbformat_minor": 5}
    out_path = NOTEBOOKS / f"{cfg['slug']}.ipynb"
    out_path.write_text(json.dumps(nb, indent=1) + "\n")
    n_code = sum(1 for c in cells if c["cell_type"] == "code")
    print(f"{out_path.name}: {len(cells)} cells ({n_code} code)")


# --------------------------------------------------------------- modules ---

SMALL_DF = """df = pd.DataFrame({
    "id": [1, 2, 3, 4, 5],
    "region": ["N", "S", "N", "S", "N"],
    "name": [" Ana ", "Bo", "Cy", "Dee", "Eli"],
    "age": [34, 28, 45, 19, 52],
    "income": [52000.0, 38000.0, 91000.0, 24000.0, 67000.0],
    "units": [2, 5, 3, 1, 4],
    "price": [10.0, 12.0, 10.0, np.nan, 11.0],
})"""

GROUP_DF = """df = pd.DataFrame({
    "region": ["N", "S", "N", "S", "N"],
    "year": [2025, 2025, 2026, 2026, 2026],
    "income": [52000.0, 38000.0, 91000.0, 24000.0, 67000.0],
})"""

TEXT_DF = """df = pd.DataFrame({
    "name": [" Ana Lee ", "Bo Ray", "Cy Nguyen", "Dee Ann", "Eli Ray"],
    "code": ["NY101", "SF202", "NY303", "LA404", "NY505"],
})"""

TIME_DF = """df = pd.DataFrame({
    "date": pd.to_datetime(["2026-01-05", "2026-01-12", "2026-01-19",
                            "2026-01-26", "2026-02-02"]),
    "start": pd.to_datetime(["2026-01-01"] * 5),
    "end": pd.to_datetime(["2026-01-08", "2026-01-15", "2026-01-22",
                           "2026-01-29", "2026-02-05"]),
    "sales": [120.0, 95.0, 160.0, 80.0, 210.0],
})"""

WIDE_DF = """df = pd.DataFrame({"id": [1, 2], "m1": [10, 20], "m2": [30, 40]})"""

DTYPE_DF = """df = pd.DataFrame({
    "id": ["1", "2", "3"],
    "age": ["34", "28", "x"],
    "date": ["2026-01-05", "2026-01-12", "nope"],
    "region": ["N", "S", "N"],
})"""

JOIN_TABLES = """left = pd.DataFrame({"key": ["a", "b", "c", "d"], "x": [1, 2, 3, 4]})
right = pd.DataFrame({"key": ["b", "c", "e"], "y": [10, 20, 30]})"""

MA1_CELLS = [
 ("md", "# Vectors and Matrices - the module, run\n\n"
        "Every idea in **1.7 Vectors and Matrices**, implemented and checked on numbers "
        "small enough to verify on paper.\n\n"
        "There is nothing to solve. Each cell prints what it computes, so you can read "
        "it straight through or edit and re-run any part of it.\n"),
 ("code", "import numpy as np\n\n"
          "x = np.array([3.0, 2.0])\n"
          "y = np.array([1.0, 4.0])\n"
          'print("x =", x)\n'
          'print("y =", y)'),

 ("md", "## Adding and Scaling\n\nBoth work entry by entry.\n"),
 ("code", 'print("x + y =", x + y)\n'
          'print("2x    =", 2 * x)\n'
          'print("-x    =", -x, " (same line, opposite direction)")'),

 ("md", "## How Long a Vector Is\n\nPythagoras, written out and then from the library.\n"),
 ("code", "def length(v):\n"
          '    """The Euclidean norm, written out."""\n'
          "    return np.sqrt(np.sum(v ** 2))\n\n"
          "a = np.array([3.0, 4.0])\n"
          'print("by hand :", length(a))\n'
          'print("library :", np.linalg.norm(a))\n'
          'print("distance between x and y:", np.linalg.norm(x - y))\n\n'
          "# the other two norms\n"
          'print("l1  :", np.sum(np.abs(a)), " == ", np.linalg.norm(a, 1))\n'
          'print("linf:", np.max(np.abs(a)), " == ", np.linalg.norm(a, np.inf))'),

 ("md", "## The Dot Product\n\nMultiply matching entries, add them up.\n"),
 ("code", 'print("by hand :", sum(xi * yi for xi, yi in zip(x, y)))\n'
          'print("library :", x @ y)\n\n'
          "# a vector against itself gives its squared length\n"
          'print("x @ x        =", x @ x)\n'
          'print("length(x)**2 =", length(x) ** 2)'),

 ("md", "## What the Dot Product Tells You\n\n"
        "The sign is the useful part: positive means broadly the same way, "
        "zero means perpendicular, negative means broadly opposite.\n"),
 ("code", "def cosine(u, v):\n"
          '    """How aligned two vectors are, between -1 and 1."""\n'
          "    return (u @ v) / (length(u) * length(v))\n\n"
          "pairs = {\n"
          '    "same way   ": (np.array([1.0, 0.0]), np.array([2.0, 1.0])),\n'
          '    "right angle": (np.array([1.0, 0.0]), np.array([0.0, 1.0])),\n'
          '    "opposite   ": (np.array([1.0, 0.0]), np.array([-2.0, 1.0])),\n'
          "}\n"
          "for name, (u, v) in pairs.items():\n"
          "    c = cosine(u, v)\n"
          '    print(f"{name}  dot={u @ v:6.2f}  cos={c:6.3f}  '
          'angle={np.degrees(np.arccos(c)):6.1f} deg")'),

 ("md", "## Splitting a Vector in Two\n\n"
        "The projection onto a direction, and the leftover. "
        "This is the worked example from the module, step by step.\n"),
 ("code", "def project(v, direction):\n"
          '    """Split v into the part along `direction` and the part left over."""\n'
          "    along = (direction @ v) / (direction @ direction) * direction\n"
          "    return along, v - along\n\n"
          "w = np.array([3.0, 1.0])\n"
          "d = np.array([1.0, 1.0])\n\n"
          '# step 1: make the direction length 1\n'
          "e = d / length(d)\n"
          'print("step 1  unit direction e =", e.round(4))\n\n'
          "# step 2: how much of w lies along it\n"
          "amount = e @ w\n"
          'print("step 2  amount along e   =", round(float(amount), 4))\n\n'
          "# steps 3 and 4: the projection, and what is left\n"
          "along, left = project(w, d)\n"
          'print("step 3  projection       =", along)\n'
          'print("step 4  leftover         =", left)'),
 ("code", "# step 5: the two pieces are perpendicular\n"
          'print("leftover . e =", round(float(left @ e), 12))\n\n'
          "# step 6: so their squared lengths add back to the original\n"
          'print("|w|^2        =", length(w) ** 2)\n'
          'print("|proj|^2     =", round(length(along) ** 2, 10))\n'
          'print("|left|^2     =", round(length(left) ** 2, 10))\n'
          'print("they sum to  =", round(length(along) ** 2 + length(left) ** 2, 10))\n\n'
          "# step 7: the angle between w and d\n"
          "c = cosine(w, d)\n"
          'print("cos theta    =", round(float(c), 4), " theta =",\n'
          '      round(float(np.degrees(np.arccos(c))), 1), "deg")'),

 ("md", "## A Matrix Is a Linear Map\n\n"
        "The columns of a matrix are where the basis vectors land.\n"),
 ("code", "A = np.array([[2.0, 0.0],\n"
          "              [0.0, 3.0]])\n"
          "e1 = np.array([1.0, 0.0])\n"
          "e2 = np.array([0.0, 1.0])\n\n"
          'print("A e1 =", A @ e1, " which is column 0:", A[:, 0])\n'
          'print("A e2 =", A @ e2, " which is column 1:", A[:, 1])\n\n'
          "# linearity: the map respects adding and scaling\n"
          "u, v, al, be = x, y, 2.0, -1.0\n"
          'print("A(2x - y)      =", A @ (al * u + be * v))\n'
          'print("2(Ax) - (Ay)   =", al * (A @ u) + be * (A @ v))'),

 ("md", "## Matrix Times Vector\n\n"
        "Two ways to read it: combine the columns, or dot each row.\n"),
 ("code", "def matvec(M, v):\n"
          '    """M @ v, built as a combination of the columns of M."""\n'
          "    out = np.zeros(M.shape[0])\n"
          "    for j in range(M.shape[1]):\n"
          "        out += v[j] * M[:, j]\n"
          "    return out\n\n"
          "B = np.array([[1.0, 2.0],\n"
          "              [3.0, 4.0]])\n"
          'print("columns combined :", matvec(B, x))\n'
          'print("rows dotted      :", np.array([B[0] @ x, B[1] @ x]))\n'
          'print("library          :", B @ x)'),

 ("md", "## Matrix Times Matrix\n\nDoing one map and then the other. Order matters.\n"),
 ("code", "R = np.array([[0.0, -1.0],   # a quarter turn\n"
          "              [1.0,  0.0]])\n"
          "S = np.array([[3.0, 0.0],    # stretch the x axis\n"
          "              [0.0, 1.0]])\n\n"
          'print("turn then stretch (S @ R):\\n", S @ R)\n'
          'print("\\nstretch then turn (R @ S):\\n", R @ S)\n'
          'print("\\nsame matrix?", np.allclose(S @ R, R @ S))\n\n'
          "# shapes: (m,n) @ (n,p) -> (m,p)\n"
          "P = np.ones((2, 3))\n"
          "Q = np.ones((3, 4))\n"
          'print("\\n(2,3) @ (3,4) ->", (P @ Q).shape)'),

 ("md", "## Matrices Worth Recognising\n"),
 ("code", "I = np.eye(2)\n"
          "D = np.diag([2.0, 5.0])\n"
          "Sym = np.array([[4.0, 1.0], [1.0, 4.0]])\n"
          "th = np.pi / 4\n"
          "Qr = np.array([[np.cos(th), -np.sin(th)],\n"
          "               [np.sin(th),  np.cos(th)]])\n\n"
          'print("identity leaves x alone :", I @ x)\n'
          'print("diagonal scales each ax :", D @ x)\n'
          'print("symmetric? A.T == A     :", np.allclose(Sym.T, Sym))\n'
          'print("orthogonal? Q.T Q == I  :", np.allclose(Qr.T @ Qr, I))\n'
          'print("rotation keeps lengths  :", round(float(length(Qr @ x)), 10),\n'
          '      "vs", round(float(length(x)), 10))'),

 ("md", "## Solving Ax = b\n\nThree things can happen.\n"),
 ("code", "# 1. exactly one solution: the columns are independent\n"
          "A1 = np.array([[2.0, 1.0], [1.0, 3.0]])\n"
          "b1 = np.array([5.0, 10.0])\n"
          "sol = np.linalg.solve(A1, b1)\n"
          'print("solution   :", sol)\n'
          'print("check A@x  :", A1 @ sol, " should equal", b1)'),
 ("code", "# 2 and 3. dependent columns: column 1 is twice column 0\n"
          "A2 = np.array([[1.0, 2.0], [2.0, 4.0]])\n"
          'print("det =", np.linalg.det(A2), " -> not invertible")\n\n'
          "# a direction the matrix destroys\n"
          "z = np.array([2.0, -1.0])\n"
          'print("A2 @ z =", A2 @ z, " -> z is in the null space")\n\n'
          "# so a reachable b has infinitely many solutions ...\n"
          "b_reach = A2 @ np.array([1.0, 1.0])\n"
          'print("\\nb reachable:", b_reach)\n'
          "for t in [0.0, 1.0, 2.0]:\n"
          "    cand = np.array([1.0, 1.0]) + t * z\n"
          '    print(f"   x + {t}z = {cand}  ->  A2 @ x = {A2 @ cand}")\n\n'
          "# ... and an unreachable b has none\n"
          'print("\\nb = [1, 0] is not a multiple of [1, 2], so nothing reaches it")'),

 ("md", "## When There Is No Exact Solution\n\n"
        "More equations than unknowns: project instead, and fit a line.\n"),
 ("code", "# four points that do not sit on one straight line\n"
          "t = np.array([0.0, 1.0, 2.0, 3.0])\n"
          "obs = np.array([1.0, 2.9, 5.2, 6.8])\n\n"
          "# columns: a slope column and an intercept column\n"
          "M = np.column_stack([t, np.ones_like(t)])\n"
          "coef, *_ = np.linalg.lstsq(M, obs, rcond=None)\n"
          'print("slope, intercept =", coef.round(4))\n\n'
          "# the normal equations give the same answer\n"
          'print("normal equations :", np.linalg.solve(M.T @ M, M.T @ obs).round(4))\n\n'
          "# and the residual is perpendicular to every column\n"
          "resid = obs - M @ coef\n"
          'print("\\nresidual            :", resid.round(4))\n'
          'print("residual . column 0 :", round(float(resid @ M[:, 0]), 10))\n'
          'print("residual . column 1 :", round(float(resid @ M[:, 1]), 10))'),
]


PY5_CELLS = [
 ("md", "# Scikit-Learn - the module, run\n\n"
        "Every idea in **1.5 Scikit-Learn**, fitted on a small dataset so you can see the "
        "numbers it learns and the numbers it reports.\n\n"
        "There is nothing to solve. Each cell prints what it computes. The leakage cells "
        "are worth running twice with different seeds - the gap they show is not a fluke.\n"),
 ("code", "import numpy as np\n"
          "import pandas as pd\n"
          "from sklearn.datasets import make_classification\n\n"
          "rng = np.random.default_rng(7)\n"
          "X_arr, y_arr = make_classification(n_samples=300, n_features=4, n_informative=3,\n"
          "                                   n_redundant=0, weights=[0.9, 0.1], random_state=7)\n"
          "df = pd.DataFrame(X_arr, columns=[\"a\", \"b\", \"c\", \"d\"])\n"
          "df[\"division\"] = rng.choice([\"N\", \"S\", \"E\"], size=len(df))\n"
          "df.loc[df.sample(20, random_state=1).index, \"a\"] = np.nan   # some gaps\n"
          "y = pd.Series(y_arr, name=\"advanced\")\n\n"
          "print(\"X:\", df.shape, \" y:\", y.shape)\n"
          "print(\"positive rate:\", round(float(y.mean()), 3))\n"
          "print(\"missing in column a:\", int(df['a'].isna().sum()))\n"
          "print(df.head(3))"),

 ("md", "## The Estimator Contract\n\n"
        "`fit` learns and stores; `transform` and `predict` only apply. Everything learned "
        "is kept in an attribute ending with an underscore.\n"),
 ("code", "from sklearn.preprocessing import StandardScaler\n\n"
          "num = df[[\"b\", \"c\"]]\n"
          "scaler = StandardScaler()\n\n"
          "# before fit, the learned attributes do not exist\n"
          "print(\"has mean_ before fit:\", hasattr(scaler, \"mean_\"))\n\n"
          "scaler.fit(num)\n"
          "print(\"has mean_ after fit :\", hasattr(scaler, \"mean_\"))\n"
          "print(\"\\nmean_  =\", scaler.mean_.round(4))\n"
          "print(\"scale_ =\", scaler.scale_.round(4))\n\n"
          "# transform applies those stored numbers and learns nothing new\n"
          "z = scaler.transform(num)\n"
          "print(\"\\nafter transform, column means:\", z.mean(axis=0).round(12))\n"
          "print(\"after transform, column stds :\", z.std(axis=0).round(12))"),

 ("md", "## Shapes\n\nFeatures 2-D, target 1-D. A single feature still needs two brackets.\n"),
 ("code", "print(\"df[['b']] ->\", df[[\"b\"]].shape, \" (a DataFrame, correct)\")\n"
          "print(\"df['b']   ->\", df[\"b\"].shape, \" (a Series, 1-D)\")\n"
          "print(\"y         ->\", y.shape)\n\n"
          "from sklearn.linear_model import LogisticRegression\n"
          "m = LogisticRegression(max_iter=2000).fit(df[[\"b\", \"c\"]], y)\n"
          "print(\"\\nn_features_in_   :\", m.n_features_in_)\n"
          "print(\"feature_names_in_:\", list(m.feature_names_in_))\n"
          "print(\"classes_         :\", m.classes_)"),

 ("md", "## Preprocessing\n\nWhat each transformer learns, on the same two columns.\n"),
 ("code", "from sklearn.preprocessing import MinMaxScaler, RobustScaler, OneHotEncoder\n"
          "from sklearn.impute import SimpleImputer\n\n"
          "print(\"StandardScaler mean_ :\", StandardScaler().fit(num).mean_.round(3))\n"
          "print(\"MinMaxScaler   min_  :\", MinMaxScaler().fit(num).data_min_.round(3))\n"
          "print(\"RobustScaler   center:\", RobustScaler().fit(num).center_.round(3))\n\n"
          "imp = SimpleImputer(strategy=\"median\").fit(df[[\"a\"]])\n"
          "print(\"\\nSimpleImputer statistics_ (the median it will use):\",\n"
          "      imp.statistics_.round(4))\n\n"
          "enc = OneHotEncoder(handle_unknown=\"ignore\", sparse_output=False)\n"
          "enc.fit(df[[\"division\"]])\n"
          "print(\"\\nOneHotEncoder categories_:\", enc.categories_)\n"
          "one = pd.DataFrame({\"division\": [\"N\"]})\n"
          "unseen = pd.DataFrame({\"division\": [\"Z\"]})\n"
          "print(\"one row encodes to      :\", enc.transform(one)[0])\n"
          "print(\"an unseen category to   :\", enc.transform(unseen)[0], \"(all zeros)\")"),

 ("md", "## Pipelines\n\n"
        "The whole point: `fit` fits every step, `predict` only applies them.\n"),
 ("code", "from sklearn.pipeline import Pipeline\n"
          "from sklearn.model_selection import train_test_split\n\n"
          "X_tr, X_te, y_tr, y_te = train_test_split(\n"
          "    df[[\"b\", \"c\", \"d\"]], y, test_size=0.25, stratify=y, random_state=7)\n\n"
          "pipe = Pipeline([(\"scale\", StandardScaler()),\n"
          "                 (\"model\", LogisticRegression(max_iter=2000))])\n"
          "pipe.fit(X_tr, y_tr)\n\n"
          "# the scaler inside learned from the TRAINING rows only\n"
          "print(\"pipeline scaler mean_:\", pipe.named_steps['scale'].mean_.round(4))\n"
          "print(\"train column mean    :\", X_tr.to_numpy().mean(axis=0).round(4))\n"
          "print(\"full-data column mean:\", df[['b','c','d']].to_numpy().mean(axis=0).round(4))\n"
          "print(\"\\nreaching a nested parameter:\", pipe.get_params()['model__C'])"),

 ("md", "## ColumnTransformer\n\nNumeric and categorical columns down different paths.\n"),
 ("code", "from sklearn.compose import ColumnTransformer\n\n"
          "numeric, categorical = [\"a\", \"b\", \"c\"], [\"division\"]\n"
          "pre = ColumnTransformer([\n"
          "    (\"num\", Pipeline([(\"impute\", SimpleImputer(strategy=\"median\")),\n"
          "                      (\"scale\", StandardScaler())]), numeric),\n"
          "    (\"cat\", Pipeline([(\"impute\", SimpleImputer(strategy=\"most_frequent\")),\n"
          "                      (\"onehot\", OneHotEncoder(handle_unknown=\"ignore\"))]),\n"
          "     categorical),\n"
          "])\n"
          "out = pre.fit_transform(df)\n"
          "print(\"in :\", df[numeric + categorical].shape)\n"
          "print(\"out:\", out.shape, \" (3 numeric + one column per division)\")\n"
          "print(\"\\ncolumn names out:\", list(pre.get_feature_names_out()))\n"
          "print(\"\\nnote 'd' is missing - it was not listed, so it was dropped\")"),

 ("md", "## Splitting\n\n"
        "Why stratify: with a rare class, a plain split gives folds different positive rates.\n"),
 ("code", "from sklearn.model_selection import StratifiedKFold, KFold\n\n"
          "print(\"overall positive rate:\", round(float(y.mean()), 4))\n\n"
          "for name, splitter in [(\"KFold          \", KFold(5, shuffle=True, random_state=0)),\n"
          "                       (\"StratifiedKFold\", StratifiedKFold(5, shuffle=True, random_state=0))]:\n"
          "    rates = [round(float(y.iloc[va].mean()), 3)\n"
          "             for _, va in splitter.split(df, y)]\n"
          "    print(f\"{name} fold positive rates: {rates}\")"),

 ("md", "## Leakage in Cross-Validation\n\n"
        "The clearest case: 60 rows, 400 columns of pure noise, and a coin-flip label. "
        "There is nothing to learn, so an honest score has to come out near 0.5.\n"),
 ("code", "from sklearn.model_selection import cross_val_score\n"
          "from sklearn.feature_selection import SelectKBest, f_classif\n\n"
          "def one_run(seed):\n"
          "    noise = np.random.default_rng(seed).normal(size=(60, 400))\n"
          "    coin = np.random.default_rng(100 + seed).integers(0, 2, size=60)\n"
          "    # WRONG: pick the 5 best columns while looking at every label\n"
          "    picked = SelectKBest(f_classif, k=5).fit_transform(noise, coin)\n"
          "    leaky = cross_val_score(LogisticRegression(max_iter=2000), picked, coin,\n"
          "                            cv=5, scoring=\"roc_auc\").mean()\n"
          "    # RIGHT: the same choice, remade inside each fold from that fold's rows\n"
          "    pipe = Pipeline([(\"select\", SelectKBest(f_classif, k=5)),\n"
          "                     (\"model\", LogisticRegression(max_iter=2000))])\n"
          "    honest = cross_val_score(pipe, noise, coin, cv=5, scoring=\"roc_auc\").mean()\n"
          "    return leaky, honest\n\n"
          "# one run is noisy at this size, so repeat it\n"
          "runs = np.array([one_run(s) for s in range(10)])\n"
          "print(\"60 rows, 400 columns of pure noise, label is a coin flip\\n\")\n"
          "print(\"selected before splitting : \", runs[:, 0].mean().round(3),\n"
          "      \" (range\", runs[:, 0].min().round(2), \"-\", runs[:, 0].max().round(2), \")\")\n"
          "print(\"selected inside the folds : \", runs[:, 1].mean().round(3),\n"
          "      \" (range\", runs[:, 1].min().round(2), \"-\", runs[:, 1].max().round(2), \")\")\n"
          "print(\"\\ntruth                     :  0.5, there is no signal to find\")"),

 ("md", "## Model Selection\n\n"
        "A search is an estimator too. Its best score is a maximum over noise, not a test score.\n"),
 ("code", "from sklearn.model_selection import GridSearchCV\n"
          "from sklearn.metrics import f1_score\n\n"
          "pipe = Pipeline([(\"scale\", StandardScaler()),\n"
          "                 (\"model\", LogisticRegression(max_iter=2000))])\n"
          "search = GridSearchCV(pipe,\n"
          "                      {\"model__C\": [0.01, 0.1, 1, 10],\n"
          "                       \"model__class_weight\": [None, \"balanced\"]},\n"
          "                      scoring=\"f1\", cv=5)\n"
          "search.fit(X_tr, y_tr)\n\n"
          "print(\"best params:\", search.best_params_)\n"
          "print(\"best cv score:\", round(float(search.best_score_), 4))\n"
          "test = f1_score(y_te, search.best_estimator_.predict(X_te))\n"
          "print(\"held-out score:\", round(float(test), 4))\n"
          "print(\"\\nThe cv score is the largest of 8 noisy numbers, so it is biased\")\n"
          "print(\"upward as an estimate of this model's quality. A single held-out\")\n"
          "print(\"score is itself noisy, so one comparison proves nothing either way -\")\n"
          "print(\"which is the reason the test set is only looked at once.\")\n\n"
          "res = pd.DataFrame(search.cv_results_)\n"
          "print(\"\\nall 8 combinations, best first:\")\n"
          "print(res[[\"param_model__C\", \"param_model__class_weight\",\n"
          "           \"mean_test_score\"]].sort_values(\"mean_test_score\", ascending=False)\n"
          "       .to_string(index=False))"),

 ("md", "## Metrics\n\nWhy accuracy is the wrong headline on an imbalanced target.\n"),
 ("code", "from sklearn.dummy import DummyClassifier\n"
          "from sklearn.metrics import (accuracy_score, f1_score, recall_score,\n"
          "                             roc_auc_score, confusion_matrix,\n"
          "                             classification_report)\n\n"
          "base = DummyClassifier(strategy=\"most_frequent\").fit(X_tr, y_tr)\n"
          "real = search.best_estimator_\n\n"
          "for name, m in [(\"always-negative\", base), (\"tuned model   \", real)]:\n"
          "    pred = m.predict(X_te)\n"
          "    prob = m.predict_proba(X_te)[:, 1]\n"
          "    print(f\"{name}  acc={accuracy_score(y_te, pred):.3f}\"\n"
          "          f\"  f1={f1_score(y_te, pred):.3f}\"\n"
          "          f\"  recall={recall_score(y_te, pred):.3f}\"\n"
          "          f\"  auc={roc_auc_score(y_te, prob):.3f}\")\n\n"
          "print(\"\\nconfusion matrix for the tuned model:\")\n"
          "print(confusion_matrix(y_te, real.predict(X_te)))\n"
          "print(\"\\n\", classification_report(y_te, real.predict(X_te), digits=3))"),

 ("md", "## Saving and Inspecting\n\nWhich features the model actually used.\n"),
 ("code", "from sklearn.inspection import permutation_importance\n"
          "import joblib, tempfile, os\n\n"
          "imp = permutation_importance(real, X_te, y_te, n_repeats=10,\n"
          "                             random_state=7, scoring=\"roc_auc\")\n"
          "for name, mean, sd in zip(X_te.columns, imp.importances_mean, imp.importances_std):\n"
          "    print(f\"  {name}: {mean:+.4f} +/- {sd:.4f}\")\n\n"
          "path = os.path.join(tempfile.gettempdir(), \"model.joblib\")\n"
          "joblib.dump(real, path)\n"
          "reloaded = joblib.load(path)\n"
          "print(\"\\nreloaded pipeline agrees:\",\n"
          "      bool((reloaded.predict(X_te) == real.predict(X_te)).all()))"),
]


MA3_CELLS = [
 ("md", "# Calculus and Gradients - the module, run\n\n"
        "The derivatives, the chain rule, steepest descent and the Hessian, each checked "
        "numerically on a function small enough to differentiate by hand.\n"),
 ("code", "import numpy as np\n\n"
          "def numerical_gradient(f, theta, eps=1e-5):\n"
          "    \"\"\"Central differences: accurate to O(eps^2).\"\"\"\n"
          "    g = np.zeros_like(theta, dtype=float)\n"
          "    for i in range(theta.size):\n"
          "        step = np.zeros_like(theta, dtype=float); step[i] = eps\n"
          "        g[i] = (f(theta + step) - f(theta - step)) / (2 * eps)\n"
          "    return g\n\n"
          "f = lambda v: v[0] ** 2 + 2 * v[1] ** 2        # grad = (2x, 4y)\n"
          "point = np.array([1.0, 1.0])\n"
          "print(\"analytic :\", np.array([2 * point[0], 4 * point[1]]))\n"
          "print(\"numerical:\", numerical_gradient(f, point).round(8))"),

 ("md", "## The Derivatives Worth Memorising\n\n"
        "Each activation's derivative, against finite differences.\n"),
 ("code", "sigmoid = lambda x: 1 / (1 + np.exp(-x))\n\n"
          "checks = {\n"
          "    \"exp     \": (np.exp,        lambda x: np.exp(x)),\n"
          "    \"log     \": (np.log,        lambda x: 1 / x),\n"
          "    \"sigmoid \": (sigmoid,       lambda x: sigmoid(x) * (1 - sigmoid(x))),\n"
          "    \"tanh    \": (np.tanh,       lambda x: 1 - np.tanh(x) ** 2),\n"
          "    \"relu    \": (lambda x: np.maximum(x, 0), lambda x: (x > 0) * 1.0),\n"
          "}\n"
          "x0, h = 0.7, 1e-6\n"
          "for name, (fn, dfn) in checks.items():\n"
          "    num = (fn(x0 + h) - fn(x0 - h)) / (2 * h)\n"
          "    print(f\"{name} analytic {dfn(x0):+.6f}   numerical {num:+.6f}\")\n\n"
          "print(\"\\nsigmoid' peaks at x=0:\", round(float(sigmoid(0) * (1 - sigmoid(0))), 4),\n"
          "      \"-> 10 stacked sigmoids attenuate by at most\", f\"{0.25 ** 10:.2e}\")"),

 ("md", "## The Chain Rule\n\n"
        "The vector-Jacobian product is what a backward pass computes. Here it is, "
        "both as a full Jacobian and as the product alone.\n"),
 ("code", "# f: R^3 -> R^2,  then g: R^2 -> R\n"
          "A = np.array([[1.0, 2.0, -1.0], [0.0, 1.0, 3.0]])\n"
          "x = np.array([1.0, -2.0, 0.5])\n"
          "fx = lambda v: A @ v\n"
          "g  = lambda u: float(u @ u)                      # grad_u g = 2u\n\n"
          "u = fx(x)\n"
          "grad_u = 2 * u\n"
          "J = A                                            # Jacobian of a linear map\n"
          "chain = J.T @ grad_u                             # the VJP\n\n"
          "print(\"J^T grad_u  :\", chain)\n"
          "print(\"numerical   :\", numerical_gradient(lambda v: g(fx(v)), x).round(6))\n"
          "print(\"\\nshapes: J is\", J.shape, \" J^T grad_u is\", chain.shape,\n"
          "      \"- the same shape as x, as a gradient must be\")"),

 ("md", "## Why Gradient Descent Goes Downhill\n\n"
        "Among all unit directions, the negative gradient drops the function fastest.\n"),
 ("code", "point = np.array([1.0, 1.0])\n"
          "grad = np.array([2.0, 4.0])\n"
          "best = -grad / np.linalg.norm(grad)\n\n"
          "print(\"steepest-descent direction:\", best.round(4))\n"
          "print(\"\\ndirectional derivative in a few directions:\")\n"
          "for angle in np.linspace(0, 2 * np.pi, 9)[:-1]:\n"
          "    u = np.array([np.cos(angle), np.sin(angle)])\n"
          "    print(f\"   angle {np.degrees(angle):5.0f} deg   D_u f = {grad @ u:+.3f}\")\n"
          "print(f\"\\nthe minimum possible is -|grad| = {-np.linalg.norm(grad):+.3f},\")\n"
          "print(f\"attained at angle {np.degrees(np.arctan2(best[1], best[0])) % 360:.0f} deg\")"),

 ("md", "## Curvature and the Hessian\n\n"
        "Its eigenvalues say bowl, saddle or dome.\n"),
 ("code", "def numerical_hessian(f, theta, eps=1e-4):\n"
          "    n = theta.size\n"
          "    H = np.zeros((n, n))\n"
          "    for i in range(n):\n"
          "        step = np.zeros(n); step[i] = eps\n"
          "        H[i] = (numerical_gradient(f, theta + step)\n"
          "                - numerical_gradient(f, theta - step)) / (2 * eps)\n"
          "    return (H + H.T) / 2\n\n"
          "cases = {\n"
          "    \"bowl  x^2 + 2y^2\": lambda v: v[0] ** 2 + 2 * v[1] ** 2,\n"
          "    \"saddle x^2 - y^2\": lambda v: v[0] ** 2 - v[1] ** 2,\n"
          "    \"dome  -x^2 - y^2\": lambda v: -v[0] ** 2 - v[1] ** 2,\n"
          "}\n"
          "for name, fn in cases.items():\n"
          "    H = numerical_hessian(fn, np.array([0.5, 0.5]))\n"
          "    w = np.linalg.eigvalsh(H)\n"
          "    verdict = (\"minimum\" if (w > 0).all() else\n"
          "               \"maximum\" if (w < 0).all() else \"saddle\")\n"
          "    print(f\"{name}   eigenvalues {w.round(3)}  -> {verdict}\")"),

 ("md", "## Checking a Gradient Numerically\n\n"
        "The habit: derive by hand, then confirm before trusting it.\n"),
 ("code", "def grad_check(analytic, f, theta, tol=1e-7):\n"
          "    num = numerical_gradient(f, theta)\n"
          "    scale = np.linalg.norm(analytic) + np.linalg.norm(num) + 1e-30\n"
          "    rel = np.linalg.norm(analytic - num) / scale\n"
          "    return rel, rel < tol\n\n"
          "theta = np.array([0.3, -1.2, 2.0])\n"
          "loss = lambda t: float(np.sum(np.sin(t) * t ** 2))\n"
          "correct = np.cos(theta) * theta ** 2 + 2 * theta * np.sin(theta)\n"
          "wrong = correct.copy(); wrong[1] *= -1          # one sign error\n\n"
          "for name, g in [(\"correct derivation\", correct), (\"one sign flipped \", wrong)]:\n"
          "    rel, ok = grad_check(g, loss, theta)\n"
          "    print(f\"{name}  relative error {rel:.2e}  passes: {ok}\")"),
]


PS1_CELLS = [
 ("md", "# Probability and Bayes - the module, run\n\n"
        "The overview's claim was that a 99% accurate test for a 1-in-1000 disease leaves "
        "you about 9% likely to be ill. Here it is counted, then simulated.\n"),
 ("code", "import numpy as np\n\n"
          "n, prevalence, accuracy = 10_000, 1 / 1000, 0.99\n\n"
          "ill = n * prevalence                      # 10 people\n"
          "healthy = n - ill                         # 9,990\n"
          "true_pos = ill * accuracy                 # the test catches ~all of them\n"
          "false_pos = healthy * (1 - accuracy)      # 1% of a large number\n\n"
          "print(f\"of {n:,} people: {ill:.0f} ill, {healthy:,.0f} healthy\")\n"
          "print(f\"positives: {true_pos:.1f} true + {false_pos:.1f} false\"\n"
          "      f\" = {true_pos + false_pos:.1f}\")\n"
          "print(f\"\\nP(ill | positive) = {true_pos:.1f} / {true_pos + false_pos:.1f}\"\n"
          "      f\" = {true_pos / (true_pos + false_pos):.3f}\")"),
 ("code", "# the same thing by sampling, with no formula at all\n"
          "rng = np.random.default_rng(0)\n"
          "N = 2_000_000\n"
          "is_ill = rng.random(N) < prevalence\n"
          "tests_positive = np.where(is_ill, rng.random(N) < accuracy,\n"
          "                          rng.random(N) < 1 - accuracy)\n"
          "print(\"simulated P(ill | positive):\",\n"
          "      round(float(is_ill[tests_positive].mean()), 4))\n"
          "print(\"Bayes says                 :\",\n"
          "      round(float(true_pos / (true_pos + false_pos)), 4))"),

 ("md", "## Bayes' theorem\n\nThe formula, and the same answer from it.\n"),
 ("code", "def bayes(prior, sens, spec):\n"
          "    \"\"\"P(ill | positive) from prevalence, sensitivity and specificity.\"\"\"\n"
          "    num = sens * prior\n"
          "    return num / (num + (1 - spec) * (1 - prior))\n\n"
          "print(\"prevalence  P(ill | +)\")\n"
          "for prior in [0.001, 0.01, 0.1, 0.5]:\n"
          "    print(f\"   {prior:<8} {bayes(prior, 0.99, 0.99):.3f}\")\n"
          "print(\"\\nSame test throughout. The only thing that changed is how common\")\n"
          "print(\"the disease is, and the answer moves from 9% to 99%.\")"),

 ("md", "## Independence\n\nIndependent means knowing one tells you nothing about the other.\n"),
 ("code", "rng = np.random.default_rng(1)\n"
          "N = 200_000\n"
          "a = rng.random(N) < 0.3\n"
          "b_indep = rng.random(N) < 0.5                       # unrelated to a\n"
          "b_dep = np.where(a, rng.random(N) < 0.8, rng.random(N) < 0.2)\n\n"
          "for name, b in [(\"independent\", b_indep), (\"dependent  \", b_dep)]:\n"
          "    joint, prod = (a & b).mean(), a.mean() * b.mean()\n"
          "    print(f\"{name}  P(A and B)={joint:.4f}  P(A)P(B)={prod:.4f}\"\n"
          "          f\"  P(B|A)={b[a].mean():.3f}  P(B)={b.mean():.3f}\")"),

 ("md", "## Random variables, expectation and variance\n\n"
        "Expectation is linear whatever the dependence; variance is not.\n"),
 ("code", "rng = np.random.default_rng(2)\n"
          "N = 400_000\n"
          "x = rng.normal(0, 1, N)\n"
          "y_indep = rng.normal(0, 1, N)\n"
          "y_dep = x                                           # perfectly correlated\n\n"
          "for name, y in [(\"independent\", y_indep), (\"y = x      \", y_dep)]:\n"
          "    print(f\"{name}  E[x+y]={np.mean(x + y):+.4f} (= E[x]+E[y])\"\n"
          "          f\"   Var[x+y]={np.var(x + y):.3f}\"\n"
          "          f\"   Var[x]+Var[y]={np.var(x) + np.var(y):.3f}\"\n"
          "          f\"   Cov={np.cov(x, y)[0, 1]:+.3f}\")\n"
          "print(\"\\nVar[x+y] = Var[x] + Var[y] + 2Cov(x,y) - the last term is\")\n"
          "print(\"zero only when they are uncorrelated.\")"),

 ("md", "## The distributions that matter\n\nMean and variance, sampled against the formula.\n"),
 ("code", "rng = np.random.default_rng(3)\n"
          "N = 500_000\n"
          "rows = [\n"
          "    (\"Bernoulli(0.3)   \", rng.binomial(1, 0.3, N),      0.3,      0.3 * 0.7),\n"
          "    (\"Binomial(10,0.3) \", rng.binomial(10, 0.3, N),     10 * 0.3, 10 * 0.3 * 0.7),\n"
          "    (\"Poisson(4)       \", rng.poisson(4, N),            4,        4),\n"
          "    (\"Uniform(0,1)     \", rng.random(N),                0.5,      1 / 12),\n"
          "    (\"Normal(0,2)      \", rng.normal(0, 2, N),          0,        4),\n"
          "]\n"
          "print(f\"{'distribution':18} {'mean':>8} {'formula':>8} {'var':>8} {'formula':>8}\")\n"
          "for name, s, m, v in rows:\n"
          "    print(f\"{name:18} {s.mean():8.3f} {m:8.3f} {s.var():8.3f} {v:8.3f}\")"),
]

ML4_CELLS = [
 ("md", "# k-Nearest Neighbours - the module, run\n\n"
        "The algorithm in eight lines, what k does to the boundary, and the dimension "
        "count at which 'nearest' stops meaning anything.\n"),
 ("code", "import numpy as np\n\n"
          "def knn_predict(X_train, y_train, X_query, k=5):\n"
          "    \"\"\"Majority vote among the k nearest training rows.\"\"\"\n"
          "    x2 = np.einsum('ij,ij->i', X_query, X_query)[:, None]\n"
          "    t2 = np.einsum('ij,ij->i', X_train, X_train)[None, :]\n"
          "    d2 = np.maximum(x2 - 2 * X_query @ X_train.T + t2, 0.0)\n"
          "    nearest = np.argpartition(d2, k, axis=1)[:, :k]\n"
          "    votes = y_train[nearest]\n"
          "    return (votes.mean(axis=1) > 0.5).astype(int)\n\n"
          "rng = np.random.default_rng(0)\n"
          "A = rng.normal([-1.2, 0.0], 1.0, (120, 2))\n"
          "B = rng.normal([1.2, 0.0], 1.0, (120, 2))\n"
          "X = np.vstack([A, B]); y = np.r_[np.zeros(120, int), np.ones(120, int)]\n"
          "idx = rng.permutation(240); tr, te = idx[:180], idx[180:]\n"
          "pred = knn_predict(X[tr], y[tr], X[te], k=5)\n"
          "print(\"test accuracy at k=5:\", round(float((pred == y[te]).mean()), 4))"),

 ("md", "## The effect of k\n\n"
        "Small k follows every point, large k flattens the boundary. "
        "k = n predicts the majority class and nothing else.\n"),
 ("code", "print(f\"{'k':>4} {'train acc':>10} {'test acc':>9}\")\n"
          "for k in [1, 3, 5, 15, 45, 179]:\n"
          "    tr_acc = (knn_predict(X[tr], y[tr], X[tr], k=k) == y[tr]).mean()\n"
          "    te_acc = (knn_predict(X[tr], y[tr], X[te], k=k) == y[te]).mean()\n"
          "    print(f\"{k:>4} {tr_acc:10.3f} {te_acc:9.3f}\")\n"
          "print(\"\\nk=1 is perfect on training data - every point is its own neighbour -\")\n"
          "print(\"and that tells you nothing about how it generalises.\")"),

 ("md", "## Distance and why the metric is the model\n\n"
        "Rescale one column and the neighbours change. kNN has no coefficients to "
        "absorb the units, so the scaling *is* a modelling decision.\n"),
 ("code", "Xs = X.copy()\n"
          "Xs[:, 1] *= 100                       # same data, second column in different units\n"
          "plain = (knn_predict(X[tr], y[tr], X[te], k=5) == y[te]).mean()\n"
          "scaled = (knn_predict(Xs[tr], y[tr], Xs[te], k=5) == y[te]).mean()\n"
          "mu, sd = Xs[tr].mean(0), Xs[tr].std(0)\n"
          "fixed = (knn_predict((Xs[tr] - mu) / sd, y[tr], (Xs[te] - mu) / sd, k=5)\n"
          "         == y[te]).mean()\n"
          "print(\"original units        :\", round(float(plain), 4))\n"
          "print(\"column 2 x100         :\", round(float(scaled), 4))\n"
          "print(\"x100 then standardised:\", round(float(fixed), 4))"),

 ("md", "## The curse of dimensionality\n\n"
        "As dimensions grow, the nearest and furthest points end up about equally far "
        "away - so 'nearest' stops carrying information.\n"),
 ("code", "rng = np.random.default_rng(5)\n"
          "print(f\"{'dims':>5} {'nearest':>9} {'furthest':>9} {'ratio':>7}\")\n"
          "for d in [1, 2, 5, 20, 100, 1000]:\n"
          "    pts = rng.random((500, d))\n"
          "    q = rng.random((1, d))\n"
          "    dist = np.sqrt(((pts - q) ** 2).sum(1))\n"
          "    print(f\"{d:>5} {dist.min():9.3f} {dist.max():9.3f}\"\n"
          "          f\" {dist.min() / dist.max():7.3f}\")\n"
          "print(\"\\nThe ratio climbing toward 1 is the curse: in 1000 dimensions the\")\n"
          "print(\"closest point is almost as far away as the furthest one.\")"),
]


DL5_CELLS = [
 ("md", "# Optimization - the module, run\n\n"
        "The overview's narrow valley, $f(x,y) = x^2 + 20y^2$, with every update rule in "
        "the module driven over it. Each one is about four lines.\n"),
 ("code", "import numpy as np\n\n"
          "f = lambda p: p[0] ** 2 + 20 * p[1] ** 2\n"
          "grad = lambda p: np.array([2 * p[0], 40 * p[1]])\n"
          "start = np.array([1.0, 1.0])\n\n"
          "print(\"f(1,1)     =\", f(start))\n"
          "print(\"gradient   =\", grad(start), \" - almost all of it is the y direction\")\n"
          "p = start - 0.04 * grad(start)\n"
          "print(\"\\none step at lr=0.04 ->\", p.round(3))\n"
          "print(\"y went from 1.0 to\", round(float(p[1]), 3),\n"
          "      \"- past the bottom and up the far side\")"),

 ("md", "## Gradient descent and its variants\n\n"
        "One step size has to serve both directions, and no value is good for both.\n"),
 ("code", "def run(update, steps=200, **kw):\n"
          "    p, state = start.copy(), {}\n"
          "    for t in range(1, steps + 1):\n"
          "        p, state = update(p, grad(p), state, t, **kw)\n"
          "    return p, f(p)\n\n"
          "def sgd(p, g, state, t, lr):\n"
          "    return p - lr * g, state\n\n"
          "print(f\"{'lr':>7} {'final f':>12}  comment\")\n"
          "for lr in [0.001, 0.01, 0.04, 0.0499, 0.051]:\n"
          "    _, val = run(sgd, lr=lr)\n"
          "    note = (\"diverges\" if not np.isfinite(val) or val > 1e3\n"
          "            else \"barely stable, still ringing\" if val > 1\n"
          "            else \"stable but crawling\" if lr < 0.01 else \"stable\")\n"
          "    print(f\"{lr:>7} {val:12.3e}  {note}\")\n"
          "print(\"\\nStability needs lr < 2/40 = 0.05, set by the STEEP direction,\")\n"
          "print(\"while progress along the shallow one needs a large lr. Hence the bind.\")"),

 ("md", "## Momentum\n\n"
        "Averaging successive gradients cancels the oscillation and accumulates the "
        "steady pull.\n"),
 ("code", "def momentum(p, g, state, t, lr, beta=0.9):\n"
          "    v = beta * state.get('v', np.zeros_like(p)) + g\n"
          "    return p - lr * v, {'v': v}\n\n"
          "def nesterov(p, g, state, t, lr, beta=0.9):\n"
          "    v = beta * state.get('v', np.zeros_like(p)) + g\n"
          "    return p - lr * (g + beta * v), {'v': v}\n\n"
          "for name, rule in [(\"plain sgd\", sgd), (\"momentum \", momentum),\n"
          "                   (\"nesterov \", nesterov)]:\n"
          "    p, val = run(rule, lr=0.01)\n"
          "    print(f\"{name}  after 200 steps  f = {val:.3e}   at {p.round(5)}\")"),

 ("md", "## Adaptive methods\n\n"
        "Give each coordinate its own step size, scaled by how large its gradients "
        "have been.\n"),
 ("code", "def rmsprop(p, g, state, t, lr, beta=0.9, eps=1e-8):\n"
          "    s = beta * state.get('s', np.zeros_like(p)) + (1 - beta) * g ** 2\n"
          "    return p - lr * g / (np.sqrt(s) + eps), {'s': s}\n\n"
          "def adam(p, g, state, t, lr, b1=0.9, b2=0.999, eps=1e-8):\n"
          "    m = b1 * state.get('m', np.zeros_like(p)) + (1 - b1) * g\n"
          "    v = b2 * state.get('v', np.zeros_like(p)) + (1 - b2) * g ** 2\n"
          "    mhat, vhat = m / (1 - b1 ** t), v / (1 - b2 ** t)      # bias correction\n"
          "    return p - lr * mhat / (np.sqrt(vhat) + eps), {'m': m, 'v': v}\n\n"
          "for name, rule, lr in [(\"sgd     \", sgd, 0.01), (\"momentum\", momentum, 0.01),\n"
          "                       (\"rmsprop \", rmsprop, 0.01), (\"adam    \", adam, 0.1)]:\n"
          "    p, val = run(rule, lr=lr)\n"
          "    print(f\"{name} lr={lr:<5} f = {val:.3e}\")"),

 ("md", "## Why bias correction is needed\n\n"
        "Both moment estimates start at zero, so early steps are biased toward zero "
        "until the correction divides it out.\n"),
 ("code", "b1, g = 0.9, 1.0\n"
          "m = 0.0\n"
          "print(f\"{'step':>5} {'raw m':>9} {'corrected':>11}\")\n"
          "for t in range(1, 8):\n"
          "    m = b1 * m + (1 - b1) * g\n"
          "    print(f\"{t:>5} {m:9.4f} {m / (1 - b1 ** t):11.4f}\")\n"
          "print(\"\\nThe gradient is 1.0 at every step. Without the correction the\")\n"
          "print(\"estimate starts at 0.1 and takes many steps to catch up.\")"),

 ("md", "## Weight decay: $\\ell_2$ versus decoupled\n\n"
        "In Adam an $\\ell_2$ term gets divided by the same $\\sqrt{v}$ as the gradient, "
        "so parameters with large gradients receive *less* decay. AdamW does not.\n"),
 ("code", "wd, lr = 0.1, 0.1\n"
          "print(f\"{'|gradient|':>11} {'l2-in-loss decay':>18} {'decoupled decay':>17}\")\n"
          "for g_mag in [0.01, 0.1, 1.0, 10.0]:\n"
          "    v = g_mag ** 2                       # the running second moment, roughly\n"
          "    in_loss = lr * (wd * 1.0) / (np.sqrt(v) + 1e-8)\n"
          "    decoupled = lr * wd * 1.0\n"
          "    print(f\"{g_mag:>11} {in_loss:18.5f} {decoupled:17.5f}\")\n"
          "print(\"\\nThe left column should be constant - it is the pull toward zero -\")\n"
          "print(\"and instead it shrinks as the gradient grows. AdamW fixes exactly this.\")"),
]


ML2_CELLS = [
 ("md", "# Linear Regression - the module, run\n\n"
        "The four points from the overview, fitted three ways, with the geometry and the "
        "ridge penalty checked on numbers you can follow.\n"),
 ("code", "import numpy as np\n\n"
          "hours = np.array([0.0, 1.0, 2.0, 3.0])\n"
          "score = np.array([1.0, 2.9, 5.2, 6.8])\n"
          "X = np.column_stack([hours, np.ones_like(hours)])      # slope, intercept\n\n"
          "beta = np.linalg.solve(X.T @ X, X.T @ score)           # normal equations\n"
          "print(\"normal equations:\", beta.round(4))\n"
          "print(\"lstsq           :\", np.linalg.lstsq(X, score, rcond=None)[0].round(4))\n\n"
          "pred = X @ beta\n"
          "print(\"\\npredictions:\", pred.round(3))\n"
          "print(\"residuals  :\", (score - pred).round(3))\n"
          "print(\"sum of squared residuals:\", round(float(((score - pred) ** 2).sum()), 5))"),

 ("md", "## Geometry\n\n"
        "Least squares is a projection: the residual is perpendicular to every column, "
        "and no other line can do better.\n"),
 ("code", "resid = score - X @ beta\n"
          "print(\"residual . hours column :\", round(float(resid @ X[:, 0]), 12))\n"
          "print(\"residual . ones column  :\", round(float(resid @ X[:, 1]), 12))\n\n"
          "# nudge the fitted line either way and the error goes up\n"
          "best = float((resid ** 2).sum())\n"
          "print(f\"\\n{'slope shift':>12} {'SSE':>10}\")\n"
          "for d in [-0.1, -0.02, 0.0, 0.02, 0.1]:\n"
          "    b = beta + np.array([d, 0.0])\n"
          "    print(f\"{d:>12} {((score - X @ b) ** 2).sum():10.5f}\"\n"
          "          + (\"   <- the fit\" if d == 0.0 else \"\"))"),

 ("md", "## What the coefficients mean, and $R^2$\n"),
 ("code", "ss_res = float(((score - X @ beta) ** 2).sum())\n"
          "ss_tot = float(((score - score.mean()) ** 2).sum())\n"
          "print(\"slope    :\", round(float(beta[0]), 4), \"points per hour of practice\")\n"
          "print(\"intercept:\", round(float(beta[1]), 4), \"points at zero hours\")\n"
          "print(\"\\nR^2 = 1 - SSres/SStot =\", round(1 - ss_res / ss_tot, 5))\n"
          "print(\"a flat line at the mean would give R^2 = 0.0\")\n"
          "flat = np.full_like(score, score.mean())\n"
          "print(\"check:\", round(1 - float(((score - flat) ** 2).sum()) / ss_tot, 5))"),

 ("md", "## Ridge, and why the penalty helps\n\n"
        "Two nearly identical columns make the normal equations unstable. Ridge is what "
        "stops the coefficients running off in opposite directions.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "n = 40\n"
          "a = rng.normal(size=n)\n"
          "b = a + rng.normal(scale=0.0003, size=n)        # almost exactly a copy of a\n"
          "y = 3 * a + rng.normal(scale=0.1, size=n)\n"
          "D = np.column_stack([a, b])\n\n"
          "ols = np.linalg.lstsq(D, y, rcond=None)[0]\n"
          "print(\"correlation between the two columns:\",\n"
          "      round(float(np.corrcoef(a, b)[0, 1]), 5))\n"
          "print(\"ols coefficients :\", ols.round(2), \" sum:\", round(float(ols.sum()), 3))\n"
          "print(\"\\nOne is large and negative, the other large and positive, and they\")\n"
          "print(\"nearly cancel. The data pins down their SUM and little else.\")"),
 ("code", "print(f\"{'lambda':>9} {'coef a':>9} {'coef b':>9} {'sum':>8} {'norm':>9}\")\n"
          "for lam in [0.0, 0.01, 0.1, 1.0, 10.0]:\n"
          "    r = np.linalg.solve(D.T @ D + lam * np.eye(2), D.T @ y)\n"
          "    print(f\"{lam:>9} {r[0]:9.3f} {r[1]:9.3f} {r.sum():8.3f}\"\n"
          "          f\" {np.linalg.norm(r):9.3f}\")\n"
          "print(\"\\nThe sum stays near 3 - that is what the data constrains - while the\")\n"
          "print(\"individual coefficients are pulled together as the penalty grows.\")"),
]

ML3_CELLS = [
 ("md", "# Logistic Regression - the module, run\n\n"
        "Why a line cannot answer a yes/no question, what the sigmoid fixes, and the "
        "gradient that trains it.\n"),
 ("code", "import numpy as np\n\n"
          "sigmoid = lambda z: 1 / (1 + np.exp(-z))\n\n"
          "print(f\"{'z':>6} {'sigmoid(z)':>12}\")\n"
          "for z in [-6, -2, -1, 0, 1, 2, 6]:\n"
          "    print(f\"{z:>6} {sigmoid(z):12.4f}\")\n"
          "print(\"\\nalways in (0,1), 0.5 at z=0, and symmetric:\")\n"
          "print(\"  sigmoid(-2) + sigmoid(2) =\", round(float(sigmoid(-2) + sigmoid(2)), 10))"),

 ("md", "## Log-odds are linear\n\nThe model is a straight line, just not in probability.\n"),
 ("code", "p = np.array([0.1, 0.25, 0.5, 0.75, 0.9])\n"
          "logit = np.log(p / (1 - p))\n"
          "print(f\"{'p':>6} {'odds':>8} {'log-odds':>10}\")\n"
          "for pi, li in zip(p, logit):\n"
          "    print(f\"{pi:>6} {pi / (1 - pi):8.3f} {li:10.4f}\")\n"
          "print(\"\\nsigmoid undoes it:\", sigmoid(logit).round(6))"),

 ("md", "## Loss and gradient\n\n"
        "Fit by gradient descent, then check against scikit-learn.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "n = 400\n"
          "Xr = rng.normal(size=(n, 2))\n"
          "true_w = np.array([2.0, -1.0])\n"
          "yb = (rng.random(n) < sigmoid(Xr @ true_w)).astype(float)\n\n"
          "w = np.zeros(2)\n"
          "for step in range(2000):\n"
          "    pr = sigmoid(Xr @ w)\n"
          "    w -= 0.05 * (Xr.T @ (pr - yb)) / n          # the gradient, in one line\n\n"
          "loss = -np.mean(yb * np.log(sigmoid(Xr @ w)) + (1 - yb) * np.log(1 - sigmoid(Xr @ w)))\n"
          "print(\"gradient descent :\", w.round(3))\n"
          "print(\"true weights     :\", true_w)\n"
          "print(\"log loss         :\", round(float(loss), 5))\n\n"
          "from sklearn.linear_model import LogisticRegression\n"
          "sk = LogisticRegression(fit_intercept=False, C=1e6, max_iter=2000).fit(Xr, yb)\n"
          "print(\"scikit-learn     :\", sk.coef_[0].round(3))"),

 ("md", "## Hessian and convexity\n\n"
        "The loss is convex, so there is one minimum and gradient descent cannot get stuck.\n"),
 ("code", "pr = sigmoid(Xr @ w)\n"
          "S = pr * (1 - pr)\n"
          "H = (Xr * S[:, None]).T @ Xr / n\n"
          "print(\"Hessian:\\n\", H.round(4))\n"
          "print(\"\\neigenvalues:\", np.linalg.eigvalsh(H).round(4))\n"
          "print(\"both positive -> positive definite -> a bowl with one minimum\")"),

 ("md", "## Separability\n\n"
        "When a line separates the classes perfectly, nothing stops the weights growing.\n"),
 ("code", "Xs = np.array([[-2.0], [-1.0], [1.0], [2.0]])\n"
          "ys = np.array([0.0, 0.0, 1.0, 1.0])            # perfectly separable\n"
          "ws = 0.0\n"
          "print(f\"{'steps':>8} {'weight':>10} {'log loss':>12}\")\n"
          "for total in [100, 1000, 10000, 100000]:\n"
          "    ws = 0.0\n"
          "    for _ in range(total):\n"
          "        prs = sigmoid(Xs[:, 0] * ws)\n"
          "        ws -= 0.5 * float(Xs[:, 0] @ (prs - ys)) / 4\n"
          "    l = -np.mean(ys * np.log(sigmoid(Xs[:, 0] * ws))\n"
          "                 + (1 - ys) * np.log(1 - sigmoid(Xs[:, 0] * ws)))\n"
          "    print(f\"{total:>8} {ws:10.3f} {l:12.6f}\")\n"
          "print(\"\\nThe weight keeps climbing and the loss keeps falling toward zero.\")\n"
          "print(\"A penalty is what stops it - which is why C exists in scikit-learn.\")"),

 ("md", "## Thresholding\n\nThe model gives a probability; the threshold is a separate choice.\n"),
 ("code", "from sklearn.metrics import precision_score, recall_score, f1_score\n\n"
          "prob = sigmoid(Xr @ w)\n"
          "print(f\"{'threshold':>10} {'precision':>10} {'recall':>8} {'f1':>8} {'predicted +':>12}\")\n"
          "for t in [0.1, 0.3, 0.5, 0.7, 0.9]:\n"
          "    pred = (prob >= t).astype(int)\n"
          "    print(f\"{t:>10} {precision_score(yb, pred, zero_division=0):10.3f}\"\n"
          "          f\" {recall_score(yb, pred):8.3f} {f1_score(yb, pred):8.3f}\"\n"
          "          f\" {pred.sum():12}\")\n"
          "print(\"\\nSame fitted model throughout. Only the cut-off moved.\")"),
]


ML5_CELLS = [
 ("md", "# Bias, Variance, and Model Selection - the module, run\n\n"
        "The decomposition is usually stated and not checked. Here it is measured: fit the "
        "same model to many fresh samples and separate the error into its parts.\n"),
 ("code", "import numpy as np\n\n"
          "rng = np.random.default_rng(0)\n"
          "truth = lambda x: np.sin(2 * np.pi * x)\n"
          "NOISE = 0.3\n\n"
          "def sample(n=60, r=None):\n"
          "    r = r or np.random.default_rng()\n"
          "    x = r.random(n)\n"
          "    return x, truth(x) + r.normal(0, NOISE, n)\n\n"
          "grid = np.linspace(0, 1, 100)\n"
          "print(\"truth is sin(2 pi x); each sample adds noise with sd\", NOISE)\n"
          "x0, y0 = sample(8, np.random.default_rng(1))\n"
          "print(\"one small sample:\\n  x\", x0.round(2), \"\\n  y\", y0.round(2))"),

 ("md", "## The decomposition\n\n"
        "Refit on 300 fresh samples per degree. Bias is how far the *average* fit sits "
        "from the truth; variance is how much the individual fits move.\n"),
 ("code", "def fits_for(degree, reps=300):\n"
          "    preds = np.empty((reps, grid.size))\n"
          "    for i in range(reps):\n"
          "        x, y = sample(60, np.random.default_rng(1000 + i))\n"
          "        coef = np.polyfit(x, y, degree)\n"
          "        preds[i] = np.polyval(coef, grid)\n"
          "    return preds\n\n"
          "print(f\"{'degree':>7} {'bias^2':>9} {'variance':>9} {'noise':>8} {'sum':>9} {'measured':>10}\")\n"
          "for d in [1, 2, 3, 5, 7, 9]:\n"
          "    preds = fits_for(d)\n"
          "    mean_fit = preds.mean(axis=0)\n"
          "    bias2 = float(((mean_fit - truth(grid)) ** 2).mean())\n"
          "    var = float(preds.var(axis=0).mean())\n"
          "    total = bias2 + var + NOISE ** 2\n"
          "    measured = float(((preds - truth(grid)) ** 2).mean()) + NOISE ** 2\n"
          "    print(f\"{d:>7} {bias2:9.4f} {var:9.4f} {NOISE**2:8.4f} {total:9.4f} {measured:10.4f}\")\n"
          "print(\"\\nbias^2 falls and variance rises with degree; their sum has a minimum\")\n"
          "print(\"in the middle, and the noise term is a floor no model can go below.\")"),

 ("md", "## Reading the curve\n\n"
        "Training error always falls with capacity. Only held-out error turns back up.\n"),
 ("code", "x_tr, y_tr = sample(60, np.random.default_rng(7))\n"
          "x_te, y_te = sample(400, np.random.default_rng(8))\n\n"
          "print(f\"{'degree':>7} {'train mse':>11} {'test mse':>10}\")\n"
          "for d in [1, 2, 3, 5, 9, 15]:\n"
          "    coef = np.polyfit(x_tr, y_tr, d)\n"
          "    tr = float(((np.polyval(coef, x_tr) - y_tr) ** 2).mean())\n"
          "    te = float(((np.polyval(coef, x_te) - y_te) ** 2).mean())\n"
          "    print(f\"{d:>7} {tr:11.4f} {te:10.4f}\")\n"
          "print(\"\\nTraining error marches to zero. It cannot tell you when to stop.\")"),

 ("md", "## Cross-validation\n\n"
        "Choosing the degree using only the training data, with no test set involved.\n"),
 ("code", "from sklearn.model_selection import KFold\n\n"
          "kf = KFold(5, shuffle=True, random_state=0)\n"
          "print(f\"{'degree':>7} {'cv mse':>9} {'spread':>9}\")\n"
          "scores = {}\n"
          "for d in [1, 2, 3, 5, 7, 9]:\n"
          "    fold = []\n"
          "    for tr_i, va_i in kf.split(x_tr):\n"
          "        coef = np.polyfit(x_tr[tr_i], y_tr[tr_i], d)\n"
          "        fold.append(float(((np.polyval(coef, x_tr[va_i]) - y_tr[va_i]) ** 2).mean()))\n"
          "    scores[d] = float(np.mean(fold))\n"
          "    print(f\"{d:>7} {np.mean(fold):9.4f} {np.std(fold):9.4f}\")\n"
          "best = min(scores, key=scores.get)\n"
          "print(f\"\\ncross-validation picks degree {best}\")"),

 ("md", "## Nested cross-validation\n\n"
        "Reporting the best cross-validation score as if it were a test score. "
        "It is the smallest of several noisy numbers, so it is biased low.\n"),
 ("code", "gaps = []\n"
          "for rep in range(40):\n"
          "    xt, yt = sample(60, np.random.default_rng(2000 + rep))\n"
          "    xh, yh = sample(400, np.random.default_rng(5000 + rep))\n"
          "    cv = {}\n"
          "    for d in [1, 2, 3, 5, 7, 9]:\n"
          "        fold = []\n"
          "        for tr_i, va_i in KFold(5, shuffle=True, random_state=0).split(xt):\n"
          "            c = np.polyfit(xt[tr_i], yt[tr_i], d)\n"
          "            fold.append(float(((np.polyval(c, xt[va_i]) - yt[va_i]) ** 2).mean()))\n"
          "        cv[d] = float(np.mean(fold))\n"
          "    chosen = min(cv, key=cv.get)\n"
          "    c = np.polyfit(xt, yt, chosen)\n"
          "    honest = float(((np.polyval(c, xh) - yh) ** 2).mean())\n"
          "    gaps.append((cv[chosen], honest))\n\n"
          "gaps = np.array(gaps)\n"
          "print(\"best cv score, averaged over 40 datasets :\", gaps[:, 0].mean().round(4))\n"
          "print(\"held-out score of the same choice        :\", gaps[:, 1].mean().round(4))\n"
          "print(\"\\nThe selected score is the minimum over six options, so it is\")\n"
          "print(\"optimistic. The held-out number is the one to report.\")"),
]

MA2_CELLS = [
 ("md", "# Eigenvalues and Spectral Theory - the module, run\n\n"
        "The worked example computed by hand, then the claims about symmetric matrices "
        "checked on random ones.\n"),
 ("code", "import numpy as np\n\n"
          "S = np.array([[4.0, 1.0], [1.0, 4.0]])\n"
          "tr, det = np.trace(S), np.linalg.det(S)\n"
          "print(\"S =\\n\", S)\n"
          "print(\"\\ntrace =\", tr, \"  determinant =\", round(float(det), 10))\n\n"
          "# characteristic equation: lambda^2 - tr lambda + det = 0\n"
          "disc = np.sqrt(tr ** 2 / 4 - det)\n"
          "lams = np.array([tr / 2 + disc, tr / 2 - disc])\n"
          "print(\"by the quadratic formula:\", lams)\n"
          "print(\"numpy agrees           :\", np.sort(np.linalg.eigvalsh(S))[::-1])"),

 ("md", "## Two free checks\n\nThe eigenvalues must sum to the trace and multiply to the determinant.\n"),
 ("code", "print(\"sum     :\", lams.sum(), \" trace       :\", tr)\n"
          "print(\"product :\", round(float(lams.prod()), 10), \" determinant :\", round(float(det), 10))\n\n"
          "w, Q = np.linalg.eigh(S)\n"
          "print(\"\\neigenvectors (columns):\\n\", Q.round(4))\n"
          "for i in range(2):\n"
          "    print(f\"  S v{i} = {(S @ Q[:, i]).round(4)}   lambda v{i} = {(w[i] * Q[:, i]).round(4)}\")"),

 ("md", "## The Spectral Theorem\n\n"
        "Real eigenvalues, perpendicular eigenvectors, and $A = Q\\Lambda Q^\\top$ - "
        "for symmetric matrices only.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "M = rng.normal(size=(4, 4))\n"
          "Sym = M + M.T                                    # symmetric by construction\n\n"
          "w, Q = np.linalg.eigh(Sym)\n"
          "print(\"eigenvalues real?        \", np.isrealobj(w))\n"
          "print(\"Q^T Q = I?               \", np.allclose(Q.T @ Q, np.eye(4)))\n"
          "print(\"Q Lambda Q^T rebuilds S? \", np.allclose(Q @ np.diag(w) @ Q.T, Sym))\n"
          "print(\"pairwise dot products    :\",\n"
          "      [round(float(Q[:, i] @ Q[:, j]), 12) for i in range(4) for j in range(i + 1, 4)])\n\n"
          "w2 = np.linalg.eigvals(M)                        # NOT symmetric\n"
          "print(\"\\na non-symmetric matrix's eigenvalues:\", np.round(w2, 3))\n"
          "print(\"any imaginary parts?\", bool(np.abs(w2.imag).max() > 1e-12))"),

 ("md", "## Diagonalization\n\nPowers become powers of the eigenvalues.\n"),
 ("code", "A = np.array([[0.5, 0.0], [0.0, 2.0]])\n"
          "w, V = np.linalg.eig(A)\n"
          "k = 10\n"
          "print(\"A^10 directly      :\\n\", np.linalg.matrix_power(A, k))\n"
          "print(\"\\nV Lambda^10 V^-1  :\\n\", (V @ np.diag(w ** k) @ np.linalg.inv(V)).round(6))\n"
          "print(\"\\neigenvalues^10:\", (w ** k).round(6))\n"
          "print(\"0.5^10 decays to nothing while 2^10 grows - which direction wins\")\n"
          "print(\"a repeated process is decided entirely by the largest eigenvalue.\")"),

 ("md", "## Positive definiteness\n\nThe eigenvalue signs decide bowl, saddle or dome.\n"),
 ("code", "cases = {\n"
          "    \"bowl    \": np.array([[2.0, 0.0], [0.0, 3.0]]),\n"
          "    \"saddle  \": np.array([[2.0, 0.0], [0.0, -3.0]]),\n"
          "    \"dome    \": np.array([[-2.0, 0.0], [0.0, -3.0]]),\n"
          "    \"flat val\": np.array([[2.0, 0.0], [0.0, 0.0]]),\n"
          "}\n"
          "rng = np.random.default_rng(1)\n"
          "probe = rng.normal(size=(2000, 2))\n"
          "for name, M in cases.items():\n"
          "    w = np.linalg.eigvalsh(M)\n"
          "    q = np.einsum('ij,jk,ik->i', probe, M, probe)\n"
          "    print(f\"{name}  eigenvalues {w.round(2)}   x^T M x range \"\n"
          "          f\"[{q.min():+.2f}, {q.max():+.2f}]\")\n\n"
          "S = np.array([[4.0, 1.0], [1.0, 4.0]])\n"
          "unit = probe / np.linalg.norm(probe, axis=1, keepdims=True)\n"
          "vals = np.einsum('ij,jk,ik->i', unit, S, unit)\n"
          "print(f\"\\nfor S, x^T S x on the unit circle spans \"\n"
          "      f\"[{vals.min():.3f}, {vals.max():.3f}]\")\n"
          "print(\"which is exactly [lambda_min, lambda_max] =\",\n"
          "      np.linalg.eigvalsh(S).round(3))"),
]


ML6_CELLS = [
 ("md", "# SVMs and Kernels - the module, run\n\n"
        "The margin, the support vectors that hold it, what C trades away, and the "
        "kernel trick computed both ways.\n"),
 ("code", "import numpy as np\n"
          "from sklearn.svm import SVC\n\n"
          "X = np.array([[1.0, 1.0], [2.0, 2.0], [3.0, 1.5],      # class -1\n"
          "              [5.0, 4.0], [6.0, 5.0], [6.5, 3.5]])     # class +1\n"
          "y = np.array([-1, -1, -1, 1, 1, 1])\n\n"
          "svm = SVC(kernel='linear', C=1e6).fit(X, y)            # hard margin\n"
          "w, b = svm.coef_[0], float(svm.intercept_[0])\n"
          "print(\"w =\", w.round(4), \"  b =\", round(b, 4))\n"
          "print(\"margin width = 2/||w|| =\", round(2 / np.linalg.norm(w), 4))\n\n"
          "print(\"\\nsupport vectors:\\n\", svm.support_vectors_)\n"
          "print(\"indices:\", svm.support_, \"of\", len(X), \"points\")"),

 ("md", "## Only the support vectors matter\n\n"
        "Move a point that is not a support vector and the boundary does not care. "
        "Move one that is, and it shifts.\n"),
 ("code", "def fit_w(Xa):\n"
          "    m = SVC(kernel='linear', C=1e6).fit(Xa, y)\n"
          "    return m.coef_[0], float(m.intercept_[0])\n\n"
          "inner = [i for i in range(len(X)) if i not in svm.support_][0]\n"
          "Xmove = X.copy(); Xmove[inner] += np.array([-1.0, -1.0])\n"
          "w2, b2 = fit_w(Xmove)\n"
          "print(f\"moved point {inner} (not a support vector):\")\n"
          "print(\"   w before\", w.round(4), \" after\", w2.round(4), \" same:\",\n"
          "      np.allclose(w, w2, atol=1e-3))\n\n"
          "sv = svm.support_[0]\n"
          "Xmove2 = X.copy(); Xmove2[sv] += np.array([0.0, 1.5])\n"
          "w3, b3 = fit_w(Xmove2)\n"
          "print(f\"\\nmoved point {sv} (a support vector):\")\n"
          "print(\"   w before\", w.round(4), \" after\", w3.round(4), \" same:\",\n"
          "      np.allclose(w, w3, atol=1e-3))"),

 ("md", "## Hinge loss and the soft margin\n\n"
        "C sets the exchange rate between a wide margin and a violated one.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "A = rng.normal([-1.0, 0.0], 1.1, (60, 2))\n"
          "B = rng.normal([1.0, 0.0], 1.1, (60, 2))\n"
          "Xo = np.vstack([A, B]); yo = np.r_[-np.ones(60), np.ones(60)]\n\n"
          "print(f\"{'C':>8} {'margin':>9} {'#support':>10} {'train acc':>11}\")\n"
          "for C in [0.01, 0.1, 1.0, 10.0, 100.0]:\n"
          "    m = SVC(kernel='linear', C=C).fit(Xo, yo)\n"
          "    print(f\"{C:>8} {2 / np.linalg.norm(m.coef_[0]):9.3f}\"\n"
          "          f\" {len(m.support_):10} {m.score(Xo, yo):11.3f}\")\n"
          "print(\"\\nSmall C buys a wide margin by tolerating violations; large C\")\n"
          "print(\"narrows the margin to classify more training points correctly.\")"),

 ("md", "## The kernel trick\n\n"
        "The RBF kernel is a dot product in a space we never build. Here is the same "
        "number computed from the formula and from an explicit feature map.\n"),
 ("code", "from math import factorial\n\n"
          "x1 = np.array([0.4, -0.2])\n"
          "x2 = np.array([0.1, 0.5])\n"
          "gamma = 1.0\n\n"
          "k_direct = np.exp(-gamma * np.sum((x1 - x2) ** 2))\n"
          "print(\"RBF kernel from the formula:\", round(float(k_direct), 10))\n\n"
          "# the same value by expanding exp(2 gamma x1.x2) as a series\n"
          "dot = float(x1 @ x2)\n"
          "series = sum((2 * gamma * dot) ** m / factorial(m) for m in range(25))\n"
          "k_series = np.exp(-gamma * x1 @ x1) * np.exp(-gamma * x2 @ x2) * series\n"
          "print(\"same, via the Taylor series :\", round(float(k_series), 10))\n"
          "print(\"\\nEvery power of x1.x2 appears, which is why the implied feature\")\n"
          "print(\"space is infinite-dimensional - and why we never construct it.\")"),

 ("md", "## Overfitting with RBF SVMs\n\nLarge gamma plus large C is the classic failure.\n"),
 ("code", "from sklearn.model_selection import cross_val_score\n\n"
          "print(f\"{'gamma':>8} {'C':>7} {'train':>8} {'cv':>8}\")\n"
          "for gamma in [0.1, 1.0, 50.0]:\n"
          "    for C in [1.0, 1000.0]:\n"
          "        m = SVC(kernel='rbf', gamma=gamma, C=C).fit(Xo, yo)\n"
          "        cv = cross_val_score(SVC(kernel='rbf', gamma=gamma, C=C), Xo, yo, cv=5).mean()\n"
          "        print(f\"{gamma:>8} {C:>7} {m.score(Xo, yo):8.3f} {cv:8.3f}\")\n"
          "print(\"\\nThe bottom-right row fits the training set perfectly and\")\n"
          "print(\"generalises worst - each point ends up in its own little island.\")"),
]

ML7_CELLS = [
 ("md", "# Trees and Ensembles - the module, run\n\n"
        "Impurity and information gain computed by hand, depth driving the overfit, and "
        "the variance that averaging removes.\n"),
 ("code", "import numpy as np\n\n"
          "def gini(y):\n"
          "    if len(y) == 0: return 0.0\n"
          "    p = np.bincount(y, minlength=2) / len(y)\n"
          "    return float(1 - (p ** 2).sum())\n\n"
          "def entropy(y):\n"
          "    if len(y) == 0: return 0.0\n"
          "    p = np.bincount(y, minlength=2) / len(y)\n"
          "    p = p[p > 0]\n"
          "    return float(-(p * np.log2(p)).sum())\n\n"
          "node = np.array([0]*8 + [1]*2)      # 8 of one class, 2 of the other\n"
          "print(\"node of 8 and 2:\")\n"
          "print(\"   gini    =\", round(gini(node), 4), \" (1 - 0.8^2 - 0.2^2)\")\n"
          "print(\"   entropy =\", round(entropy(node), 4), \"bits\")\n"
          "print(\"\\npure node   : gini\", gini(np.zeros(10, int)),\n"
          "      \" entropy\", entropy(np.zeros(10, int)))\n"
          "print(\"50/50 node  : gini\", gini(np.array([0]*5 + [1]*5)),\n"
          "      \" entropy\", entropy(np.array([0]*5 + [1]*5)))"),

 ("md", "## Information gain\n\nA split is worth making only if the children are purer.\n"),
 ("code", "parent = np.array([0]*10 + [1]*10)\n"
          "splits = {\n"
          "    \"perfect     \": (np.array([0]*10), np.array([1]*10)),\n"
          "    \"helpful     \": (np.array([0]*8 + [1]*2), np.array([0]*2 + [1]*8)),\n"
          "    \"useless     \": (np.array([0]*5 + [1]*5), np.array([0]*5 + [1]*5)),\n"
          "}\n"
          "print(f\"parent gini {gini(parent):.4f}\\n\")\n"
          "for name, (l, r) in splits.items():\n"
          "    wl, wr = len(l) / len(parent), len(r) / len(parent)\n"
          "    child = wl * gini(l) + wr * gini(r)\n"
          "    print(f\"{name} weighted child gini {child:.4f}   gain {gini(parent)-child:+.4f}\")"),

 ("md", "## Overfitting and depth\n\nAn unlimited tree memorises; depth is the main dial.\n"),
 ("code", "from sklearn.tree import DecisionTreeClassifier\n"
          "from sklearn.model_selection import train_test_split\n"
          "from sklearn.datasets import make_moons\n\n"
          "Xm, ym = make_moons(n_samples=400, noise=0.35, random_state=0)\n"
          "Xtr, Xte, ytr, yte = train_test_split(Xm, ym, test_size=0.3, random_state=0)\n\n"
          "print(f\"{'depth':>7} {'leaves':>8} {'train':>8} {'test':>8}\")\n"
          "for d in [1, 2, 3, 5, 10, None]:\n"
          "    t = DecisionTreeClassifier(max_depth=d, random_state=0).fit(Xtr, ytr)\n"
          "    print(f\"{str(d):>7} {t.get_n_leaves():8} {t.score(Xtr, ytr):8.3f}\"\n"
          "          f\" {t.score(Xte, yte):8.3f}\")"),

 ("md", "## Bagging and random forests\n\n"
        "Averaging removes variance only to the extent the trees disagree.\n"),
 ("code", "from sklearn.ensemble import RandomForestClassifier, BaggingClassifier\n\n"
          "deep = DecisionTreeClassifier(random_state=0)\n"
          "print(f\"{'model':>26} {'test acc':>10}\")\n"
          "print(f\"{'one unpruned tree':>26} {deep.fit(Xtr, ytr).score(Xte, yte):10.3f}\")\n"
          "for n in [5, 25, 200]:\n"
          "    bag = BaggingClassifier(deep, n_estimators=n, random_state=0).fit(Xtr, ytr)\n"
          "    print(f\"{'bagging, ' + str(n) + ' trees':>26} {bag.score(Xte, yte):10.3f}\")\n"
          "rf = RandomForestClassifier(n_estimators=200, random_state=0).fit(Xtr, ytr)\n"
          "print(f\"{'random forest, 200':>26} {rf.score(Xte, yte):10.3f}\")"),
 ("code", "# why it works: measure how much a single tree moves between resamples\n"
          "rng = np.random.default_rng(0)\n"
          "preds = []\n"
          "for i in range(50):\n"
          "    idx = rng.integers(0, len(Xtr), len(Xtr))          # a bootstrap sample\n"
          "    t = DecisionTreeClassifier(random_state=0).fit(Xtr[idx], ytr[idx])\n"
          "    preds.append(t.predict(Xte))\n"
          "preds = np.array(preds)\n"
          "print(\"a single tree's predictions across 50 resamples:\")\n"
          "print(\"   mean disagreement with the majority:\",\n"
          "      round(float((preds != (preds.mean(0) > 0.5)).mean()), 4))\n"
          "print(\"   accuracy of one tree (averaged) :\",\n"
          "      round(float(np.mean([(p == yte).mean() for p in preds])), 4))\n"
          "print(\"   accuracy of the majority vote   :\",\n"
          "      round(float(((preds.mean(0) > 0.5) == yte).mean()), 4))"),

 ("md", "## Boosting\n\nEach tree is fitted to what the ensemble still gets wrong.\n"),
 ("code", "from sklearn.ensemble import GradientBoostingClassifier\n\n"
          "print(f\"{'trees':>7} {'lr':>6} {'train':>8} {'test':>8}\")\n"
          "for n, lr in [(10, 0.1), (100, 0.1), (500, 0.1), (500, 1.0)]:\n"
          "    g = GradientBoostingClassifier(n_estimators=n, learning_rate=lr,\n"
          "                                   random_state=0).fit(Xtr, ytr)\n"
          "    print(f\"{n:>7} {lr:>6} {g.score(Xtr, ytr):8.3f} {g.score(Xte, yte):8.3f}\")\n"
          "print(\"\\nUnlike bagging, adding boosting rounds eventually overfits -\")\n"
          "print(\"and a large learning rate gets there much faster.\")"),
]


ML8_CELLS = [
 ("md", "# Clustering - the module, run\n\n"
        "The six points from the overview, then what k-means assumes and how it fails "
        "when the data does not match.\n"),
 ("code", "import numpy as np\n"
          "from sklearn.cluster import KMeans\n\n"
          "pts = np.array([1., 2., 3., 10., 11., 12.]).reshape(-1, 1)\n"
          "km = KMeans(n_clusters=2, n_init=10, random_state=0).fit(pts)\n"
          "print(\"points :\", pts.ravel())\n"
          "print(\"labels :\", km.labels_)\n"
          "print(\"centres:\", km.cluster_centers_.ravel())\n"
          "print(\"inertia:\", round(float(km.inertia_), 4),\n"
          "      \"= sum of squared distances to each point's own centre\")"),

 ("md", "## Lloyd's algorithm\n\nAssign, move, repeat - written out, and it converges in a few passes.\n"),
 ("code", "def lloyd(X, k, iters=10, seed=0):\n"
          "    rng = np.random.default_rng(seed)\n"
          "    C = X[rng.choice(len(X), k, replace=False)].astype(float)\n"
          "    for step in range(iters):\n"
          "        d = ((X[:, None, :] - C[None]) ** 2).sum(-1)\n"
          "        lab = d.argmin(1)\n"
          "        newC = np.array([X[lab == j].mean(0) if (lab == j).any() else C[j]\n"
          "                         for j in range(k)])\n"
          "        inertia = float(d[np.arange(len(X)), lab].sum())\n"
          "        print(f\"  pass {step}: inertia {inertia:9.3f}  centres {newC.ravel().round(3)}\")\n"
          "        if np.allclose(newC, C):\n"
          "            print(\"  converged - the assignment stopped changing\")\n"
          "            break\n"
          "        C = newC\n"
          "    return C, lab\n\n"
          "lloyd(pts, 2)"),

 ("md", "## What the objective assumes\n\n"
        "k-means minimises distance to a centre, so it wants round, similar-sized, "
        "similarly spread blobs. Give it anything else and it splits the wrong way.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "cases = {}\n"
          "cases['round, equal   '] = (np.vstack([rng.normal([-3, 0], 1, (100, 2)),\n"
          "                                       rng.normal([3, 0], 1, (100, 2))]),\n"
          "                            np.r_[np.zeros(100), np.ones(100)])\n"
          "el = rng.normal(0, 1, (100, 2)) * [6, 0.4]\n"
          "cases['elongated      '] = (np.vstack([el + [-2, 0], el + [2, 0]]),\n"
          "                            np.r_[np.zeros(100), np.ones(100)])\n"
          "cases['unequal sizes  '] = (np.vstack([rng.normal([-1, 0], 1.4, (190, 2)),\n"
          "                                       rng.normal([2.4, 0], 0.5, (10, 2))]),\n"
          "                            np.r_[np.zeros(190), np.ones(10)])\n"
          "cases['unequal spread '] = (np.vstack([rng.normal([-3, 0], 0.3, (100, 2)),\n"
          "                                       rng.normal([3, 0], 3.0, (100, 2))]),\n"
          "                            np.r_[np.zeros(100), np.ones(100)])\n\n"
          "from sklearn.metrics import adjusted_rand_score\n"
          "for name, (Xc, truth) in cases.items():\n"
          "    lab = KMeans(2, n_init=10, random_state=0).fit_predict(Xc)\n"
          "    print(f\"{name} recovers the true grouping: \"\n"
          "          f\"{adjusted_rand_score(truth, lab):.3f}  (1.0 is perfect)\")"),

 ("md", "## Choosing K\n\n"
        "Inertia always falls as k grows, so it cannot pick k on its own.\n"),
 ("code", "from sklearn.metrics import silhouette_score\n\n"
          "X4 = np.vstack([rng.normal(c, 0.6, (60, 2))\n"
          "                for c in [[0, 0], [5, 0], [0, 5], [5, 5]]])\n"
          "print(f\"{'k':>3} {'inertia':>10} {'silhouette':>12}\")\n"
          "for k in range(2, 9):\n"
          "    m = KMeans(k, n_init=10, random_state=0).fit(X4)\n"
          "    print(f\"{k:>3} {m.inertia_:10.1f} {silhouette_score(X4, m.labels_):12.4f}\")\n"
          "print(\"\\nInertia keeps falling - at k = n it reaches zero. The silhouette\")\n"
          "print(\"peaks at the number of blobs actually there.\")"),

 ("md", "## Density-based clustering\n\n"
        "DBSCAN defines a cluster by density, so it finds shapes k-means cannot, and "
        "labels outliers instead of forcing them into a group.\n"),
 ("code", "from sklearn.cluster import DBSCAN\n"
          "from sklearn.datasets import make_moons\n\n"
          "Xmo, ymo = make_moons(n_samples=300, noise=0.06, random_state=0)\n"
          "k_lab = KMeans(2, n_init=10, random_state=0).fit_predict(Xmo)\n"
          "d_lab = DBSCAN(eps=0.2, min_samples=5).fit_predict(Xmo)\n"
          "print(\"two interleaving crescents:\")\n"
          "print(\"   k-means agreement with truth:\",\n"
          "      round(float(adjusted_rand_score(ymo, k_lab)), 3))\n"
          "print(\"   DBSCAN  agreement with truth:\",\n"
          "      round(float(adjusted_rand_score(ymo, d_lab)), 3))\n"
          "print(\"   points DBSCAN called noise  :\", int((d_lab == -1).sum()))"),
]

PS3_CELLS = [
 ("md", "# Statistical Inference - the module, run\n\n"
        "A confidence interval is a claim about a procedure, not about one number. "
        "Here the claim is checked by repeating the procedure ten thousand times.\n"),
 ("code", "import numpy as np\n\n"
          "rng = np.random.default_rng(0)\n"
          "TRUE_MEAN, SD, N = 5.0, 2.0, 30\n\n"
          "sample = rng.normal(TRUE_MEAN, SD, N)\n"
          "mean = sample.mean()\n"
          "se = sample.std(ddof=1) / np.sqrt(N)\n"
          "lo, hi = mean - 1.96 * se, mean + 1.96 * se\n"
          "print(f\"one sample of {N}: mean {mean:.3f}, standard error {se:.3f}\")\n"
          "print(f\"95% interval: [{lo:.3f}, {hi:.3f}]   contains 5.0: {lo <= 5.0 <= hi}\")"),

 ("code", "# the actual claim: 95% of such intervals cover the truth\n"
          "covered = 0\n"
          "for i in range(10_000):\n"
          "    s = np.random.default_rng(1000 + i).normal(TRUE_MEAN, SD, N)\n"
          "    m, e = s.mean(), s.std(ddof=1) / np.sqrt(N)\n"
          "    covered += (m - 1.96 * e) <= TRUE_MEAN <= (m + 1.96 * e)\n"
          "print(\"coverage using 1.96 (the normal value):\", covered / 10_000)\n\n"
          "# at n=30 the standard error is itself estimated, so the normal value\n"
          "# is slightly too small. the t distribution accounts for that.\n"
          "from scipy import stats\n"
          "crit = stats.t.ppf(0.975, df=N - 1)\n"
          "covered_t = 0\n"
          "for i in range(10_000):\n"
          "    s = np.random.default_rng(1000 + i).normal(TRUE_MEAN, SD, N)\n"
          "    m, e = s.mean(), s.std(ddof=1) / np.sqrt(N)\n"
          "    covered_t += (m - crit * e) <= TRUE_MEAN <= (m + crit * e)\n"
          "print(f\"coverage using t ({crit:.3f} at {N-1} df):\", covered_t / 10_000)\n\n"
          "print(\"\\nAny one interval either contains 5.0 or does not. The 95% is a\")\n"
          "print(\"property of the recipe, not of the interval you happen to have.\")"),

 ("md", "## The sample mean and Bessel's correction\n\n"
        "Dividing by n underestimates the variance; dividing by n-1 does not.\n"),
 ("code", "biased, unbiased = [], []\n"
          "for i in range(20_000):\n"
          "    s = np.random.default_rng(i).normal(0, 2.0, 8)\n"
          "    biased.append(s.var(ddof=0))\n"
          "    unbiased.append(s.var(ddof=1))\n"
          "print(\"true variance        :\", 4.0)\n"
          "print(\"average of /n   (ddof=0):\", round(float(np.mean(biased)), 4))\n"
          "print(\"average of /n-1 (ddof=1):\", round(float(np.mean(unbiased)), 4))\n"
          "print(f\"\\nthe first is low by a factor of about {7/8:.3f} = (n-1)/n\")"),

 ("md", "## Hypothesis testing\n\n"
        "A p-value is uniform when the null is true, which is why a 0.05 cut-off makes "
        "a false alarm 5% of the time.\n"),
 ("code", "from scipy import stats\n\n"
          "p_null = np.array([stats.ttest_ind(np.random.default_rng(i).normal(0, 1, 30),\n"
          "                                   np.random.default_rng(10_000 + i).normal(0, 1, 30)).pvalue\n"
          "                   for i in range(5000)])\n"
          "print(\"two samples from the SAME distribution, 5,000 times:\")\n"
          "for a in [0.01, 0.05, 0.10]:\n"
          "    print(f\"   p < {a}: {(p_null < a).mean():.4f} of the time\")\n"
          "print(\"\\nThe rate matches the threshold, because under the null the\")\n"
          "print(\"p-value is uniform on [0,1].\")"),

 ("md", "## Multiple comparisons\n\nTest twenty things and a 5% false-alarm rate becomes 64%.\n"),
 ("code", "hits = 0\n"
          "for trial in range(2000):\n"
          "    r = np.random.default_rng(trial)\n"
          "    ps = [stats.ttest_ind(r.normal(0, 1, 30), r.normal(0, 1, 30)).pvalue\n"
          "          for _ in range(20)]\n"
          "    hits += any(p < 0.05 for p in ps)\n"
          "print(\"20 tests, nothing real in any of them.\")\n"
          "print(\"at least one 'significant' result:\", hits / 2000)\n"
          "print(\"predicted 1 - 0.95^20            :\", round(1 - 0.95 ** 20, 4))"),

 ("md", "## The bootstrap\n\n"
        "Resample the data you have, to see how much the statistic would have moved.\n"),
 ("code", "data = rng.normal(5.0, 2.0, 40)\n"
          "boot = np.array([np.median(rng.choice(data, len(data), replace=True))\n"
          "                 for _ in range(10_000)])\n"
          "print(\"sample median      :\", round(float(np.median(data)), 4))\n"
          "print(\"bootstrap std error:\", round(float(boot.std()), 4))\n"
          "print(\"95% percentile interval:\", np.percentile(boot, [2.5, 97.5]).round(4))\n"
          "print(\"\\nNo formula for the median's standard error was needed - the\")\n"
          "print(\"resampling produced one.\")"),
]


ML1_CELLS = [
 ("md", "# Data Preprocessing - the module, run\n\n"
        "The overview's age column, what each repair costs, and the leak that invalidates "
        "everything downstream.\n"),
 ("code", "import numpy as np\n"
          "import pandas as pd\n\n"
          "df = pd.DataFrame({\"age\": [34, 28, -1, 45, -1, 52, 31, -1]})\n"
          "print(\"raw column:\", df['age'].tolist())\n"
          "print(\"mean as read       :\", round(float(df['age'].mean()), 3))\n\n"
          "real = df['age'].replace(-1, np.nan)\n"
          "print(\"mean of real ages  :\", round(float(real.mean()), 3))\n"
          "print(\"\\nNobody is -1 years old. Treated as a number it drags the mean\")\n"
          "print(\"down by\", round(float(real.mean() - df['age'].mean()), 1), \"years.\")"),

 ("md", "## Missing data\n\nEvery fill changes the distribution. The question is which part.\n"),
 ("code", "strategies = {\n"
          "    \"drop the rows \": real.dropna(),\n"
          "    \"fill with mean\": real.fillna(real.mean()),\n"
          "    \"fill with 0   \": real.fillna(0),\n"
          "}\n"
          "print(f\"{'strategy':16} {'n':>4} {'mean':>8} {'std':>8}\")\n"
          "for name, s in strategies.items():\n"
          "    print(f\"{name:16} {len(s):>4} {s.mean():8.2f} {s.std():8.2f}\")\n"
          "print(\"\\nFilling with the mean keeps n but shrinks the spread - those rows\")\n"
          "print(\"now sit exactly at the centre, which is a claim about them.\")"),
 ("code", "# keeping the fact of missingness as its own column\n"
          "out = pd.DataFrame({\"age\": real.fillna(real.mean()),\n"
          "                    \"age_was_missing\": real.isna().astype(int)})\n"
          "print(out.to_string(index=False))\n"
          "print(\"\\nIf the missingness itself predicts the target, that column is\")\n"
          "print(\"the only place the information survives.\")"),

 ("md", "## Scaling\n\n"
        "Models that measure distance care about units; trees do not.\n"),
 ("code", "from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler\n\n"
          "col = np.array([[10.], [12.], [11.], [13.], [200.]])     # one outlier\n"
          "print(\"raw          :\", col.ravel())\n"
          "for name, sc in [(\"standard\", StandardScaler()), (\"minmax  \", MinMaxScaler()),\n"
          "                 (\"robust  \", RobustScaler())]:\n"
          "    print(f\"{name}     :\", sc.fit_transform(col).ravel().round(3))\n"
          "print(\"\\nStandard and minmax are both dominated by the 200. Robust uses the\")\n"
          "print(\"median and IQR, so the ordinary values keep a usable spread.\")"),

 ("md", "## Skew and monotone transforms\n\nA log pulls the tail in without reordering anything.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "income = rng.lognormal(10.2, 0.9, 5000)\n"
          "def skew(a):\n"
          "    z = (a - a.mean()) / a.std()\n"
          "    return float((z ** 3).mean())\n"
          "print(f\"{'':14} {'mean':>12} {'median':>12} {'skew':>8}\")\n"
          "print(f\"{'raw':14} {income.mean():12.1f} {np.median(income):12.1f} {skew(income):8.3f}\")\n"
          "lg = np.log1p(income)\n"
          "print(f\"{'log1p':14} {lg.mean():12.3f} {np.median(lg):12.3f} {skew(lg):8.3f}\")\n"
          "order_kept = bool((np.argsort(income) == np.argsort(lg)).all())\n"
          "print(\"\\nthe ordering is unchanged:\", order_kept)"),

 ("md", "## Data leakage\n\n"
        "Scaling before the split lets test rows influence the training numbers. "
        "Here is the size of that effect, and why a target encoder makes it fatal.\n"),
 ("code", "from sklearn.model_selection import cross_val_score, KFold\n"
          "from sklearn.linear_model import LogisticRegression\n"
          "from sklearn.pipeline import Pipeline\n\n"
          "# a categorical column replaced by the mean target within each category,\n"
          "# computed over the whole dataset: the label leaks straight into the feature\n"
          "rng = np.random.default_rng(0)\n"
          "n = 300\n"
          "cat = rng.integers(0, 150, n)            # almost unique per row\n"
          "y = rng.integers(0, 2, n)                # a coin flip - nothing to learn\n"
          "encoded = np.array([y[cat == c].mean() for c in cat]).reshape(-1, 1)\n\n"
          "leaky = cross_val_score(LogisticRegression(), encoded, y,\n"
          "                        cv=KFold(5, shuffle=True, random_state=0)).mean()\n"
          "print(\"target-encoded on all rows, then cross-validated:\", round(float(leaky), 3))\n"
          "print(\"truth                                          : 0.5\")\n"
          "print(\"\\nWith 150 categories over 300 rows, each category's mean is mostly\")\n"
          "print(\"that row's own label. The feature is the answer in disguise.\")"),
]

PS2_CELLS = [
 ("md", "# Expectation and Joint Distributions - the module, run\n\n"
        "The two thermometers from the overview, and what covariance does to an average.\n"),
 ("code", "import numpy as np\n\n"
          "rng = np.random.default_rng(0)\n"
          "N, TRUE = 200_000, 20.0\n\n"
          "e1 = rng.normal(0, 1, N)\n"
          "indep = rng.normal(0, 1, N)              # a second, unrelated error\n"
          "same = e1                                 # the same miscalibration\n\n"
          "for name, e2 in [(\"independent errors\", indep), (\"identical errors  \", same)]:\n"
          "    avg = TRUE + (e1 + e2) / 2\n"
          "    print(f\"{name}: sd of the average = {avg.std():.4f}\")\n"
          "print(f\"\\n1/sqrt(2) = {1/np.sqrt(2):.4f}, and 1.0 - exactly the two cases.\")"),

 ("md", "## Expectation is linear; variance is not\n"),
 ("code", "x = rng.normal(0, 1, N)\n"
          "for name, y in [(\"independent\", rng.normal(0, 1, N)), (\"y = x      \", x),\n"
          "                (\"y = -x     \", -x)]:\n"
          "    print(f\"{name}  E[x+y]={np.mean(x + y):+.4f}\"\n"
          "          f\"  Var[x+y]={np.var(x + y):6.3f}\"\n"
          "          f\"  Var[x]+Var[y]={np.var(x) + np.var(y):6.3f}\"\n"
          "          f\"  2Cov={2 * np.cov(x, y)[0, 1]:+6.3f}\")\n"
          "print(\"\\nVar[x+y] = Var[x] + Var[y] + 2Cov(x,y), every time.\")"),

 ("md", "## Covariance and correlation\n\n"
        "Correlation measures *linear* association only. A perfect nonlinear "
        "relationship can read zero.\n"),
 ("code", "u = rng.uniform(-1, 1, N)\n"
          "pairs = {\n"
          "    \"y = 2x        \": 2 * u,\n"
          "    \"y = -2x       \": -2 * u,\n"
          "    \"y = x^2       \": u ** 2,\n"
          "    \"y independent \": rng.uniform(-1, 1, N),\n"
          "}\n"
          "for name, v in pairs.items():\n"
          "    print(f\"{name} cov={np.cov(u, v)[0,1]:+.4f}  corr={np.corrcoef(u, v)[0,1]:+.4f}\")\n"
          "print(\"\\ny = x^2 is a perfect function of x and correlates at ~0: the\")\n"
          "print(\"upward and downward halves cancel exactly.\")"),

 ("md", "## The covariance matrix\n\nIt is symmetric, and its eigenvalues are the spread along perpendicular axes.\n"),
 ("code", "mean = np.array([1.0, -2.0])\n"
          "cov = np.array([[4.0, 1.5], [1.5, 1.0]])\n"
          "data = rng.multivariate_normal(mean, cov, 200_000)\n\n"
          "print(\"sample mean      :\", data.mean(0).round(3), \" asked for\", mean)\n"
          "print(\"sample covariance:\\n\", np.cov(data.T).round(3))\n"
          "print(\"asked for        :\\n\", cov)\n"
          "w, Q = np.linalg.eigh(cov)\n"
          "print(\"\\neigenvalues:\", w.round(4), \"-> spread along the two principal axes\")\n"
          "print(\"symmetric? \", np.allclose(cov, cov.T))"),

 ("md", "## The central limit theorem\n\n"
        "Average enough draws from almost anything and the average looks normal.\n"),
 ("code", "from scipy import stats\n\n"
          "base = lambda size: rng.exponential(1.0, size)      # heavily skewed\n"
          "print(\"one draw from Exponential(1): skew =\",\n"
          "      round(float(stats.skew(base(100_000))), 3))\n"
          "print(f\"\\n{'n averaged':>11} {'mean':>8} {'sd':>8} {'skew':>8} {'sd*sqrt(n)':>12}\")\n"
          "for n in [1, 2, 5, 30, 200]:\n"
          "    avg = base((100_000, n)).mean(axis=1)\n"
          "    print(f\"{n:>11} {avg.mean():8.4f} {avg.std():8.4f}\"\n"
          "          f\" {stats.skew(avg):8.4f} {avg.std() * np.sqrt(n):12.4f}\")\n"
          "print(\"\\nSkew falls toward 0 and the spread shrinks like 1/sqrt(n) - the\")\n"
          "print(\"last column stays put, which is what that means.\")"),
]


DL1_CELLS = [
 ("md", "# MLPs and Activations - the module, run\n\n"
        "The XOR corners from the overview, separated by hand with two ReLUs, then a "
        "network trained on them in NumPy.\n"),
 ("code", "import numpy as np\n\n"
          "X = np.array([[0., 0.], [1., 1.], [0., 1.], [1., 0.]])\n"
          "y = np.array([0, 0, 1, 1])                      # XOR\n\n"
          "# a single line cannot do it: try every direction\n"
          "best = 0\n"
          "for angle in np.linspace(0, np.pi, 180):\n"
          "    w = np.array([np.cos(angle), np.sin(angle)])\n"
          "    for b in np.linspace(-2, 2, 81):\n"
          "        acc = ((X @ w + b > 0).astype(int) == y).mean()\n"
          "        best = max(best, acc, 1 - acc)\n"
          "print(\"best accuracy any straight line can reach:\", best)\n"
          "print(\"(0.75 means three of four - never all four)\")"),

 ("code", "# the module's two features, built by hand\n"
          "h1 = np.maximum(X[:, 0] - X[:, 1], 0)\n"
          "h2 = np.maximum(X[:, 1] - X[:, 0], 0)\n"
          "H = np.column_stack([h1, h2])\n"
          "print(\"original coordinates -> hidden coordinates\")\n"
          "for xi, hi, yi in zip(X, H, y):\n"
          "    print(f\"   {xi} -> {hi}   class {yi}\")\n"
          "print(\"\\nNow a line separates them: h1 + h2 > 0.5\")\n"
          "print(\"predictions:\", ((H.sum(1) > 0.5).astype(int) == y).all())"),

 ("md", "## The forward pass\n\nA two-layer network, written out, with the shapes at each step.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "d_in, d_h, d_out = 2, 8, 1\n"
          "W1 = rng.normal(0, np.sqrt(2 / d_in), (d_h, d_in)); b1 = np.zeros(d_h)\n"
          "W2 = rng.normal(0, np.sqrt(2 / d_h), (d_out, d_h)); b2 = np.zeros(d_out)\n\n"
          "Z1 = X @ W1.T + b1\n"
          "A1 = np.maximum(Z1, 0)\n"
          "Z2 = A1 @ W2.T + b2\n"
          "print(\"X \", X.shape, \"-> Z1\", Z1.shape, \"-> A1\", A1.shape, \"-> Z2\", Z2.shape)\n"
          "print(\"\\nparameter count:\", W1.size + b1.size + W2.size + b2.size)"),

 ("md", "## Why nonlinearity is required\n\n"
        "Stack two linear layers with no activation and you get one linear layer.\n"),
 ("code", "L1 = rng.normal(size=(5, 3))\n"
          "L2 = rng.normal(size=(4, 5))\n"
          "v = rng.normal(size=3)\n"
          "two_layers = L2 @ (L1 @ v)\n"
          "one_layer = (L2 @ L1) @ v\n"
          "print(\"two linear layers :\", two_layers.round(6))\n"
          "print(\"one matrix L2 @ L1:\", one_layer.round(6))\n"
          "print(\"identical:\", np.allclose(two_layers, one_layer))\n"
          "print(\"\\nDepth without a nonlinearity buys nothing at all.\")"),

 ("md", "## Activation functions\n\nThe derivative ceiling is why sigmoid stacks badly.\n"),
 ("code", "sig = lambda z: 1 / (1 + np.exp(-z))\n"
          "acts = {\n"
          "    \"sigmoid\": (sig, lambda z: sig(z) * (1 - sig(z))),\n"
          "    \"tanh   \": (np.tanh, lambda z: 1 - np.tanh(z) ** 2),\n"
          "    \"relu   \": (lambda z: np.maximum(z, 0), lambda z: (z > 0) * 1.0),\n"
          "}\n"
          "zs = np.linspace(-5, 5, 2001)\n"
          "print(f\"{'activation':11} {'max slope':>10} {'slope at 3':>12} {'after 10 layers':>17}\")\n"
          "for name, (f, df) in acts.items():\n"
          "    m = float(df(zs).max())\n"
          "    print(f\"{name:11} {m:10.4f} {float(df(np.array(3.0))):12.4f} {m ** 10:17.2e}\")\n"
          "print(\"\\nTen stacked sigmoids can attenuate a gradient to one part in a\")\n"
          "print(\"million before any weights are even considered.\")"),

 ("md", "## Training loop\n\nThe whole thing, trained on XOR, in about twenty lines.\n"),
 ("code", "W1 = rng.normal(0, np.sqrt(2 / d_in), (d_h, d_in)); b1 = np.zeros(d_h)\n"
          "W2 = rng.normal(0, np.sqrt(2 / d_h), (d_out, d_h)); b2 = np.zeros(d_out)\n"
          "Y = y.reshape(-1, 1).astype(float)\n\n"
          "for step in range(1, 4001):\n"
          "    Z1 = X @ W1.T + b1; A1 = np.maximum(Z1, 0)\n"
          "    Z2 = A1 @ W2.T + b2; P = sig(Z2)\n"
          "    loss = -np.mean(Y * np.log(P + 1e-12) + (1 - Y) * np.log(1 - P + 1e-12))\n"
          "    dZ2 = (P - Y) / len(X)\n"
          "    dW2 = dZ2.T @ A1; db2 = dZ2.sum(0)\n"
          "    dZ1 = (dZ2 @ W2) * (Z1 > 0)\n"
          "    dW1 = dZ1.T @ X;  db1 = dZ1.sum(0)\n"
          "    for p, g in ((W1, dW1), (b1, db1), (W2, dW2), (b2, db2)):\n"
          "        p -= 0.5 * g\n"
          "    if step in (1, 100, 500, 2000, 4000):\n"
          "        print(f\"  step {step:>5}  loss {loss:.5f}\")\n\n"
          "print(\"\\nfinal predictions:\", (sig(np.maximum(X @ W1.T + b1, 0) @ W2.T + b2)\n"
          "                               .ravel() > 0.5).astype(int))\n"
          "print(\"targets          :\", y)"),
]

DL2_CELLS = [
 ("md", "# Regularization and BatchNorm - the module, run\n\n"
        "The overfit from the overview, each remedy applied to it, and the two "
        "normalizations that are not remedies at all.\n"),
 ("code", "import numpy as np\n\n"
          "rng = np.random.default_rng(0)\n"
          "n, d = 40, 38                                 # nearly as many features as rows\n"
          "Xtr = rng.normal(size=(n, d))\n"
          "w_true = np.zeros(d); w_true[:3] = [2.0, -3.0, 1.5]\n"
          "ytr = Xtr @ w_true + rng.normal(0, 0.5, n)\n"
          "Xte = rng.normal(size=(500, d))\n"
          "yte = Xte @ w_true + rng.normal(0, 0.5, 500)\n\n"
          "w_ols = np.linalg.lstsq(Xtr, ytr, rcond=None)[0]\n"
          "tr = float(((Xtr @ w_ols - ytr) ** 2).mean())\n"
          "te = float(((Xte @ w_ols - yte) ** 2).mean())\n"
          "print(f\"unregularised: train mse {tr:.6f}   test mse {te:.3f}\")\n"
          "print(f\"weight norm  : {np.linalg.norm(w_ols):.2f}  (the truth has norm \"\n"
          "      f\"{np.linalg.norm(w_true):.2f})\")\n"
          "print(\"\\nTraining error is almost zero and test error is 3000x larger:\")\n"
          "print(\"the fit used its 38 free parameters on 40 rows of noise.\")"),

 ("md", "## $\\ell_2$ and weight decay\n\nMaking size cost something.\n"),
 ("code", "print(f\"{'lambda':>9} {'train':>9} {'test':>9} {'||w||':>9}\")\n"
          "for lam in [0.0, 0.1, 1.0, 10.0, 100.0]:\n"
          "    w = np.linalg.solve(Xtr.T @ Xtr + lam * np.eye(d), Xtr.T @ ytr)\n"
          "    print(f\"{lam:>9} {((Xtr @ w - ytr) ** 2).mean():9.4f}\"\n"
          "          f\" {((Xte @ w - yte) ** 2).mean():9.3f} {np.linalg.norm(w):9.3f}\")\n"
          "print(\"\\nTraining error rises and test error falls - the penalty is buying\")\n"
          "print(\"generalisation with training fit, which is the whole trade.\")"),
 ("code", "# weight decay says the same thing as a multiplier on each step\n"
          "lr, lam = 0.1, 0.05\n"
          "theta = 1.0\n"
          "print(\"with no gradient at all, the parameter decays geometrically:\")\n"
          "for step in range(1, 6):\n"
          "    theta = (1 - lr * lam) * theta\n"
          "    print(f\"   step {step}: {theta:.6f}   predicted {(1 - lr*lam) ** step:.6f}\")"),

 ("md", "## $\\ell_1$ and sparsity\n\nThe corner of the $\\ell_1$ ball is what sets coefficients to exactly zero.\n"),
 ("code", "from sklearn.linear_model import Lasso, Ridge\n\n"
          "print(f\"{'model':>18} {'exact zeros':>13} {'test mse':>10}\")\n"
          "for name, m in [(\"ridge alpha=1\", Ridge(alpha=1.0)),\n"
          "                (\"lasso alpha=0.05\", Lasso(alpha=0.05, max_iter=10000)),\n"
          "                (\"lasso alpha=0.2\", Lasso(alpha=0.2, max_iter=10000))]:\n"
          "    m.fit(Xtr, ytr)\n"
          "    zeros = int((np.abs(m.coef_) < 1e-10).sum())\n"
          "    print(f\"{name:>18} {zeros:>8} / {d} {((m.predict(Xte) - yte) ** 2).mean():10.3f}\")\n"
          "print(\"\\nRidge shrinks everything and zeroes nothing; lasso removes features\")\n"
          "print(\"outright - and only 3 of the 38 were real.\")"),

 ("md", "## Dropout\n\n"
        "The $1/(1-p)$ scaling is what makes training and evaluation agree in expectation.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "a = 4.0\n"
          "for p in [0.0, 0.2, 0.5, 0.8]:\n"
          "    keep = rng.random(200_000) > p\n"
          "    naive = np.where(keep, a, 0.0)\n"
          "    inverted = np.where(keep, a / (1 - p), 0.0)\n"
          "    print(f\"p={p}:  E[no scaling] = {naive.mean():6.3f}\"\n"
          "          f\"   E[inverted] = {inverted.mean():6.3f}   (a = {a})\")\n"
          "print(\"\\nWithout the scaling the activations shrink by (1-p) during training\")\n"
          "print(\"and jump back up at evaluation. Inverted dropout removes that step.\")"),

 ("md", "## Early stopping\n\nThe cheapest regulariser: stop where validation was best.\n"),
 ("code", "w = np.zeros(d)\n"
          "best = (1e18, -1)\n"
          "print(f\"{'epoch':>7} {'train':>9} {'val':>9}\")\n"
          "for epoch in range(1, 20001):\n"
          "    w -= 0.01 * (2 * Xtr.T @ (Xtr @ w - ytr) / n)\n"
          "    val = float(((Xte @ w - yte) ** 2).mean())\n"
          "    if val < best[0]:\n"
          "        best = (val, epoch)\n"
          "    if epoch in (500, 1000, 2000, 4000, 8000, 16000, 20000):\n"
          "        print(f\"{epoch:>7} {((Xtr @ w - ytr) ** 2).mean():9.4f} {val:9.3f}\")\n"
          "print(f\"\\nbest validation {best[0]:.3f} at epoch {best[1]}\")\n"
          "print(\"Validation bottoms out and then climbs, while training error keeps\")\n"
          "print(\"falling. Stopping at the bottom is free regularisation.\")"),

 ("md", "## Normalization\n\n"
        "BatchNorm averages down the batch, LayerNorm across the features. Different "
        "axes, different behaviour at evaluation.\n"),
 ("code", "A = rng.normal(5.0, 3.0, (8, 4))          # 8 examples, 4 features\n"
          "bn = (A - A.mean(0)) / (A.std(0) + 1e-5)\n"
          "ln = (A - A.mean(1, keepdims=True)) / (A.std(1, keepdims=True) + 1e-5)\n"
          "print(\"BatchNorm: each COLUMN gets mean 0, sd 1\")\n"
          "print(\"   column means:\", bn.mean(0).round(6), \" column sds:\", bn.std(0).round(4))\n"
          "print(\"\\nLayerNorm: each ROW gets mean 0, sd 1\")\n"
          "print(\"   row means   :\", ln.mean(1).round(6))\n"
          "print(\"   row sds     :\", ln.std(1).round(4))\n"
          "print(\"\\nBatchNorm's statistics depend on the other examples in the batch,\")\n"
          "print(\"which is why it needs running estimates at evaluation. LayerNorm\")\n"
          "print(\"does not - each row is normalised on its own.\")"),
]


DL4_CELLS = [
 ("md", "# Training and Generalization - the module, run\n\n"
        "The overview's claim was that the same model and data give 94% or 71% depending "
        "on the learning rate. Here is that run, and the curves that tell you which "
        "thing went wrong.\n"),
 ("code", "import numpy as np\n"
          "from sklearn.datasets import make_moons\n"
          "from sklearn.model_selection import train_test_split\n\n"
          "X, y = make_moons(600, noise=0.2, random_state=0)\n"
          "Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)\n"
          "mu, sd = Xtr.mean(0), Xtr.std(0)\n"
          "Xtr, Xte = (Xtr - mu) / sd, (Xte - mu) / sd\n"
          "print(\"train\", Xtr.shape, \" test\", Xte.shape)"),
 ("code", "sig = lambda z: 1 / (1 + np.exp(-np.clip(z, -60, 60)))\n\n"
          "def train(lr, epochs=400, h=16, seed=0, subset=None):\n"
          "    r = np.random.default_rng(seed)\n"
          "    Xf, yf = (Xtr, ytr) if subset is None else (Xtr[:subset], ytr[:subset])\n"
          "    W1 = r.normal(0, np.sqrt(2 / 2), (h, 2)); b1 = np.zeros(h)\n"
          "    W2 = r.normal(0, np.sqrt(2 / h), (1, h)); b2 = np.zeros(1)\n"
          "    Y = yf.reshape(-1, 1).astype(float)\n"
          "    hist = []\n"
          "    for e in range(1, epochs + 1):\n"
          "        Z1 = Xf @ W1.T + b1; A1 = np.maximum(Z1, 0)\n"
          "        P = sig(A1 @ W2.T + b2)\n"
          "        loss = -np.mean(Y * np.log(P + 1e-9) + (1 - Y) * np.log(1 - P + 1e-9))\n"
          "        dZ2 = (P - Y) / len(Xf)\n"
          "        dW2 = dZ2.T @ A1; db2 = dZ2.sum(0)\n"
          "        dZ1 = (dZ2 @ W2) * (Z1 > 0)\n"
          "        dW1 = dZ1.T @ Xf; db1 = dZ1.sum(0)\n"
          "        for p, g in ((W1, dW1), (b1, db1), (W2, dW2), (b2, db2)):\n"
          "            p -= lr * g\n"
          "        hist.append(loss)\n"
          "    acc = lambda Xa, ya: float(((sig(np.maximum(Xa @ W1.T + b1, 0) @ W2.T + b2)\n"
          "                                 .ravel() > 0.5) == ya).mean())\n"
          "    return hist, acc(Xf, yf), acc(Xte, yte)\n\n"
          "print(f\"{'lr':>8} {'final loss':>12} {'train acc':>11} {'test acc':>10}  diagnosis\")\n"
          "for lr in [0.0003, 0.05, 2.0, 50.0]:\n"
          "    hist, tr, te = train(lr)\n"
          "    note = (\"diverged\" if not np.isfinite(hist[-1]) or hist[-1] > hist[0]\n"
          "            else \"barely moved\" if hist[0] - hist[-1] < 0.3\n"
          "            else \"trained\")\n"
          "    print(f\"{lr:>8} {hist[-1]:12.4f} {tr:11.3f} {te:10.3f}  {note}\")"),

 ("md", "## Reading the loss curve\n\nThe shape says which knob is wrong.\n"),
 ("code", "for lr in [0.0003, 0.05, 50.0]:\n"
          "    hist, _, _ = train(lr)\n"
          "    marks = [hist[i] for i in (0, 20, 100, 399)]\n"
          "    print(f\"lr={lr:<8} loss at epochs 1/20/100/400: \"\n"
          "          + \"  \".join(f\"{m:8.4f}\" for m in marks))\n"
          "print(\"\\nFlat means the steps are too small. Rising or NaN means too large.\")\n"
          "print(\"Falling then flattening is what you want.\")"),

 ("md", "## Batch size\n\nSmaller batches are noisier per step but take more steps per epoch.\n"),
 ("code", "rng = np.random.default_rng(0)\n"
          "full_grad = 2 * Xtr.T @ (Xtr @ np.ones(2) - ytr) / len(Xtr)\n"
          "print(\"gradient from the whole training set:\", full_grad.round(4))\n"
          "print(f\"\\n{'batch':>7} {'mean estimate':>28} {'sd of the estimate':>20}\")\n"
          "for bs in [8, 32, 128, len(Xtr)]:\n"
          "    ests = []\n"
          "    for _ in range(400):\n"
          "        idx = rng.choice(len(Xtr), bs, replace=False)\n"
          "        ests.append(2 * Xtr[idx].T @ (Xtr[idx] @ np.ones(2) - ytr[idx]) / bs)\n"
          "    ests = np.array(ests)\n"
          "    print(f\"{bs:>7} {str(ests.mean(0).round(4)):>28} {ests.std(0).mean():20.4f}\")\n"
          "print(\"\\nEvery batch size gives the right answer on average; only the\")\n"
          "print(\"noise changes, and it shrinks like 1/sqrt(batch).\")"),

 ("md", "## Overfitting\n\nA model with enough capacity will memorise if you let it.\n"),
 ("code", "print(f\"{'hidden units':>13} {'train acc':>11} {'test acc':>10}\")\n"
          "for h in [1, 2, 8, 64, 512]:\n"
          "    _, tr, te = train(0.2, epochs=4000, h=h, subset=40)\n"
          "    print(f\"{h:>13} {tr:11.3f} {te:10.3f}\")\n"
          "print(\"\\nOn 40 training points, train accuracy reaches 1.0 while test\")\n"
          "print(\"accuracy peaks and then slips - the extra capacity went into\")\n"
          "print(\"memorising those 40 rows.\")"),
]

CV1_CELLS = [
 ("md", "# Convolutional Networks - the module, run\n\n"
        "A convolution written out in four lines, the parameter saving it buys, and the "
        "translation invariance that motivated it.\n"),
 ("code", "import numpy as np\n\n"
          "def conv2d(img, kernel):\n"
          "    kh, kw = kernel.shape\n"
          "    out = np.zeros((img.shape[0] - kh + 1, img.shape[1] - kw + 1))\n"
          "    for i in range(out.shape[0]):\n"
          "        for j in range(out.shape[1]):\n"
          "            out[i, j] = (img[i:i+kh, j:j+kw] * kernel).sum()\n"
          "    return out\n\n"
          "img = np.zeros((9, 9)); img[:, 4] = 1.0          # one vertical line\n"
          "vertical = np.array([[1., 0., -1.], [2., 0., -2.], [1., 0., -1.]])\n"
          "print(\"image:\\n\", img.astype(int))\n"
          "print(\"\\nvertical-edge response:\\n\", conv2d(img, vertical).astype(int))"),

 ("code", "horizontal = vertical.T\n"
          "print(\"the same detector rotated finds nothing:\\n\",\n"
          "      conv2d(img, horizontal).astype(int))\n"
          "print(\"\\nA kernel responds to the pattern it matches and ignores the rest.\")"),

 ("md", "## What weight sharing gives us\n\nThe same nine numbers, applied everywhere.\n"),
 ("code", "shifted = np.zeros((9, 9)); shifted[:, 6] = 1.0   # the same line, moved right\n"
          "a = conv2d(img, vertical)\n"
          "b = conv2d(shifted, vertical)\n"
          "print(\"response to the line at column 4:\", a[0])\n"
          "print(\"response to the line at column 6:\", b[0])\n"
          "print(\"the second is the first, shifted by 2:\",\n"
          "      np.allclose(a[0][:-2], b[0][2:]))\n"
          "print(\"\\nSame values, shifted along - the detector found it in both places.\")\n"
          "print(\"A fully-connected layer would have had to learn each position\")\n"
          "print(\"separately, because each pixel owns its own weight.\")"),
 ("code", "H = W = 28\n"
          "fc = H * W * 100                                  # 100 hidden units\n"
          "conv = 3 * 3 * 100                                # 100 filters, 3x3\n"
          "print(f\"fully connected, 28x28 -> 100 units : {fc:,} weights\")\n"
          "print(f\"100 convolutional 3x3 filters       : {conv:,} weights\")\n"
          "print(f\"ratio: {fc / conv:.0f}x fewer\")"),

 ("md", "## Count where the filter fits\n\nThe output size formula, checked against the loop.\n"),
 ("code", "def out_size(n, k, stride=1, pad=0):\n"
          "    return (n + 2 * pad - k) // stride + 1\n\n"
          "print(f\"{'input':>6} {'kernel':>7} {'stride':>7} {'pad':>5} {'formula':>8} {'actual':>7}\")\n"
          "for n, k, s, p in [(7, 3, 1, 0), (7, 3, 1, 1), (7, 3, 2, 0), (28, 5, 1, 2)]:\n"
          "    big = np.zeros((n + 2 * p, n + 2 * p))\n"
          "    ker = np.ones((k, k))\n"
          "    actual = conv2d(big, ker)[::s].shape[0]\n"
          "    print(f\"{n:>6} {k:>7} {s:>7} {p:>5} {out_size(n,k,s,p):>8} {actual:>7}\")\n"
          "print(\"\\npadding of (k-1)/2 with stride 1 keeps the size unchanged.\")"),

 ("md", "## How a local detector gains context\n\n"
        "Stacking grows the receptive field slowly; downsampling grows it fast.\n"),
 ("code", "print(f\"{'layers':>7} {'3x3 stacked':>13} {'3x3 + stride 2':>16}\")\n"
          "r_plain, r_down, stride = 1, 1, 1\n"
          "for layer in range(1, 9):\n"
          "    r_plain += 2\n"
          "    r_down += 2 * stride\n"
          "    stride *= 2\n"
          "    print(f\"{layer:>7} {r_plain:>13} {r_down:>16}\")\n"
          "print(\"\\nEight plain layers see 17 pixels. Eight with downsampling see 511 -\")\n"
          "print(\"which is why real networks shrink the map as they deepen.\")"),

 ("md", "## Pooling\n\nTake the strongest response in each window, and small shifts stop mattering.\n"),
 ("code", "def maxpool(a, k=2):\n"
          "    h, w = a.shape[0] // k, a.shape[1] // k\n"
          "    return a[:h*k, :w*k].reshape(h, k, w, k).max(axis=(1, 3))\n\n"
          "feat = conv2d(img, vertical)\n"
          "feat_shift = conv2d(np.roll(img, 1, axis=1), vertical)\n"
          "print(\"before pooling, shifting changes the map:\",\n"
          "      not np.allclose(feat, feat_shift))\n"
          "print(\"after pooling, the strongest responses agree:\",\n"
          "      np.allclose(np.sort(maxpool(feat).ravel()),\n"
          "                  np.sort(maxpool(feat_shift).ravel())))"),
]


PY3_CELLS = [
 ("md", "# Matplotlib and Seaborn - the module, run\n\n"
        "Unlike the other tours this one has little to print - the output is the picture. "
        "**Run each cell** and look at what it draws; the comments say what to look for.\n"),
 ("code", "import numpy as np\n"
          "import matplotlib.pyplot as plt\n\n"
          "rng = np.random.default_rng(0)\n"
          "hours = rng.uniform(0, 10, 300)\n"
          "score = 40 + 5 * hours + rng.normal(0, 8, 300)\n"
          "income = rng.lognormal(10.2, 0.9, 2000)\n"
          "bimodal = np.r_[rng.normal(-1.6, 0.55, 600), rng.normal(1.5, 0.55, 600)]\n"
          "epochs = np.arange(1, 61)\n"
          "loss = 2.4 * np.exp(-epochs / 9) + 0.004 * np.exp(-epochs / 90) + 0.0012\n"
          "print(\"data ready:\", hours.shape, income.shape, bimodal.shape)"),

 ("md", "## Figure and Axes\n\nOne canvas, one panel. `ax.set` labels it; `fig.tight_layout` stops overlap.\n"),
 ("code", "fig, ax = plt.subplots(figsize=(7, 4))\n"
          "ax.scatter(hours, score, alpha=0.35, s=14)\n"
          "ax.set(title=\"Practice time vs score\", xlabel=\"hours\", ylabel=\"score\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## Bin width changes the story\n\n"
        "The same 1,200 points three times. The first says one lump, the second says "
        "two peaks, the third says noise.\n"),
 ("code", "fig, axes = plt.subplots(1, 3, figsize=(12, 3.2))\n"
          "for ax, bins in zip(axes, [4, 34, 320]):\n"
          "    ax.hist(bimodal, bins=bins, edgecolor=\"white\", linewidth=0.3)\n"
          "    ax.set_title(f\"{bins} bins\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## Overplotting\n\nAt `alpha=1` a dense cloud saturates and you cannot see density at all.\n"),
 ("code", "big_x = rng.normal(0, 1, 20000)\n"
          "big_y = rng.normal(0, 1, 20000)\n"
          "fig, axes = plt.subplots(1, 3, figsize=(12, 3.6))\n"
          "axes[0].scatter(big_x, big_y, s=14);            axes[0].set_title(\"alpha=1\")\n"
          "axes[1].scatter(big_x, big_y, s=6, alpha=0.05); axes[1].set_title(\"alpha=0.05\")\n"
          "axes[2].hexbin(big_x, big_y, gridsize=40, cmap=\"Blues\", mincnt=1)\n"
          "axes[2].set_title(\"hexbin\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## Scales\n\n"
        "The same loss curve. On a linear axis it looks finished after epoch 25; on a "
        "log axis it is visibly still halving.\n"),
 ("code", "fig, axes = plt.subplots(1, 2, figsize=(11, 3.6))\n"
          "axes[0].plot(epochs, loss, lw=2); axes[0].set(title=\"linear\", xlabel=\"epoch\")\n"
          "axes[1].semilogy(epochs, loss, lw=2); axes[1].set(title=\"log\", xlabel=\"epoch\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## A truncated axis\n\nBars encode length, so a non-zero baseline misleads.\n"),
 ("code", "names, vals = [\"A\", \"B\", \"C\"], [95.0, 96.0, 97.0]\n"
          "fig, axes = plt.subplots(1, 2, figsize=(10, 3.4))\n"
          "axes[0].bar(names, vals); axes[0].set_ylim(94.5, 97.5)\n"
          "axes[0].set_title(\"truncated: looks like a huge difference\")\n"
          "axes[1].bar(names, vals); axes[1].set_ylim(0, 100)\n"
          "axes[1].set_title(\"from zero: the real difference\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## Residual plots\n\nThree shapes, three different messages.\n"),
 ("code", "pred = rng.uniform(0, 10, 400)\n"
          "panels = [(rng.normal(0, 0.8, 400), \"patternless: nothing left\"),\n"
          "          (-0.35 * pred + 1.75 + rng.normal(0, 0.5, 400), \"trend: systematically wrong\"),\n"
          "          (rng.normal(0, 0.12 * pred + 0.1), \"funnel: error scales with target\")]\n"
          "fig, axes = plt.subplots(1, 3, figsize=(12, 3.2), sharey=True)\n"
          "for ax, (resid, title) in zip(axes, panels):\n"
          "    ax.scatter(pred, resid, s=9, alpha=0.5)\n"
          "    ax.axhline(0, color=\"black\", lw=1.4)\n"
          "    ax.set_title(title, fontsize=10); ax.set_xlabel(\"prediction\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## Seaborn's aggregating default\n\n"
        "`lineplot` groups repeated x values and draws the mean with a band. For five "
        "training runs that is what you want; for a raw trace it is not.\n"),
 ("code", "import pandas as pd, seaborn as sns\n"
          "runs = pd.DataFrame({\n"
          "    \"epoch\": np.tile(epochs, 5),\n"
          "    \"loss\": np.concatenate([loss * rng.uniform(0.85, 1.15, len(epochs))\n"
          "                             for _ in range(5)]),\n"
          "})\n"
          "fig, axes = plt.subplots(1, 2, figsize=(11, 3.6))\n"
          "sns.lineplot(data=runs, x=\"epoch\", y=\"loss\", ax=axes[0])\n"
          "axes[0].set_title(\"default: mean of the 5 runs, with a band\")\n"
          "sns.lineplot(data=runs, x=\"epoch\", y=\"loss\", estimator=None,\n"
          "             units=np.tile(np.arange(5).repeat(len(epochs)), 1), ax=axes[1])\n"
          "axes[1].set_title(\"estimator=None: all 5 traces\")\n"
          "fig.tight_layout()\n"
          "plt.show()"),

 ("md", "## Saving\n\n`bbox_inches=\"tight\"` is what stops the labels being cropped.\n"),
 ("code", "fig, ax = plt.subplots(figsize=(6, 3.5))\n"
          "ax.hist(np.log1p(income), bins=40)\n"
          "ax.set(title=\"log1p(income)\", xlabel=\"log1p(income)\", ylabel=\"count\")\n"
          "fig.savefig(\"income.png\", dpi=160, bbox_inches=\"tight\")\n"
          "plt.close(fig)\n"
          "import os\n"
          "print(\"wrote income.png:\", os.path.getsize(\"income.png\"), \"bytes\")\n"
          "print(\"plt.close matters in loops - otherwise the figures accumulate.\")"),
]


PY6_CELLS = [
 ("md", "# PyTorch - the module, run\n\n"
        "> **Download this notebook and open it in Colab.** The in-browser runtime has "
        "NumPy, pandas and scikit-learn but no PyTorch, so the cells below will not run "
        "here. The outputs are written under each cell so the page is still readable.\n\n"
        "Tensors, autograd, modules and a full training loop, each checked.\n"),
 ("code", "import torch\n"
          "import torch.nn as nn\n"
          "import numpy as np\n\n"
          "print(\"torch\", torch.__version__)\n"
          "device = \"cuda\" if torch.cuda.is_available() else \"cpu\"\n"
          "print(\"device:\", device)\n\n"
          "x = torch.zeros(3, 4)\n"
          "print(\"\\nshape\", tuple(x.shape), \" dtype\", x.dtype, \" device\", x.device)\n"
          "print(\"numpy's default would be float64; torch's is\", x.dtype)"),

 ("md", "## Views and copies, expand and repeat\n"),
 ("code", "a = torch.arange(12).reshape(3, 4)\n"
          "v = a.t()\n"
          "print(\"transpose shares storage:\", v.data_ptr() == a.data_ptr())\n"
          "print(\"is it contiguous?        :\", v.is_contiguous())\n"
          "try:\n"
          "    v.view(12)\n"
          "except RuntimeError as e:\n"
          "    print(\"view on it raises        :\", str(e)[:60], \"...\")\n"
          "print(\"reshape copes            :\", tuple(v.reshape(12).shape))\n\n"
          "small = torch.arange(4).reshape(1, 4)\n"
          "exp = small.expand(1000, 4)\n"
          "rep = small.repeat(1000, 1)\n"
          "print(\"\\nexpand storage elements:\", exp.untyped_storage().nbytes() // 8)\n"
          "print(\"repeat storage elements:\", rep.untyped_storage().nbytes() // 8)\n"
          "print(\"same values:\", torch.equal(exp, rep))"),

 ("md", "## Autograd\n\n"
        "The worked example from the module: $f = (xy + x^2)z$ at $x=2$, $y=-3$, $z=4$.\n"),
 ("code", "x = torch.tensor(2.0, requires_grad=True)\n"
          "y = torch.tensor(-3.0, requires_grad=True)\n"
          "z = torch.tensor(4.0, requires_grad=True)\n\n"
          "f = (x * y + x ** 2) * z\n"
          "f.backward()\n"
          "print(\"f      =\", f.item())\n"
          "print(\"df/dx  =\", x.grad.item(), \" by hand: z(y+2x) = 4(1) = 4\")\n"
          "print(\"df/dy  =\", y.grad.item(), \" by hand: zx = 8\")\n"
          "print(\"df/dz  =\", z.grad.item(), \" by hand: xy+x^2 = -2\")"),
 ("code", "# gradients accumulate: the second backward ADDS to the first\n"
          "print(\"x.grad now        :\", x.grad.item())\n"
          "f2 = (x * y + x ** 2) * z\n"
          "f2.backward()\n"
          "print(\"after a 2nd pass  :\", x.grad.item(), \"<- doubled, not recomputed\")\n"
          "x.grad.zero_()\n"
          "print(\"after zero_()     :\", x.grad.item())\n\n"
          "with torch.no_grad():\n"
          "    q = (x * y) * z\n"
          "print(\"\\ninside no_grad, requires_grad is\", q.requires_grad)"),

 ("md", "## nn.Module\n\nWhat registers, and what silently does not.\n"),
 ("code", "class Net(nn.Module):\n"
          "    def __init__(self):\n"
          "        super().__init__()\n"
          "        self.fc = nn.Linear(4, 2)\n"
          "        self.register_buffer(\"mask\", torch.ones(4))   # saved, not learned\n"
          "        self.plain = torch.ones(4)                     # neither\n\n"
          "net = Net()\n"
          "print(\"parameters:\", [n for n, _ in net.named_parameters()])\n"
          "print(\"buffers   :\", [n for n, _ in net.named_buffers()])\n"
          "print(\"state_dict:\", list(net.state_dict().keys()))\n"
          "print(\"\\n'plain' appears in none of them - it will not move to a GPU\")\n"
          "print(\"and will not be saved.\")\n"
          "print(\"\\nparameter count:\", sum(p.numel() for p in net.parameters()))"),

 ("md", "## train() and eval()\n\nDropout and BatchNorm are the two layers that read the flag.\n"),
 ("code", "torch.manual_seed(0)\n"
          "drop = nn.Dropout(p=0.5)\n"
          "v = torch.ones(10)\n\n"
          "drop.train()\n"
          "outs = torch.stack([drop(v) for _ in range(1000)])\n"
          "print(\"train(): one sample  :\", drop(v).tolist()[:6], \"...\")\n"
          "print(\"train(): mean output :\", round(outs.mean().item(), 4),\n"
          "      \" (inputs were all 1.0)\")\n\n"
          "drop.eval()\n"
          "print(\"eval() : output      :\", drop(v).tolist()[:6], \"...\")\n"
          "print(\"\\nThe 1/(1-p) scaling is why the training mean already matches\")\n"
          "print(\"the evaluation output, with no adjustment needed at test time.\")"),

 ("md", "## The training loop\n\nThe six steps, on a problem with a known answer.\n"),
 ("code", "torch.manual_seed(0)\n"
          "X = torch.randn(200, 3)\n"
          "true_w = torch.tensor([2.0, -3.0, 0.5])\n"
          "Y = X @ true_w + 0.1 * torch.randn(200)\n\n"
          "model = nn.Linear(3, 1, bias=False)\n"
          "opt = torch.optim.Adam(model.parameters(), lr=0.05)\n"
          "crit = nn.MSELoss()\n\n"
          "for epoch in range(1, 401):\n"
          "    opt.zero_grad(set_to_none=True)          # 2. clear\n"
          "    pred = model(X).squeeze()                # 3. forward\n"
          "    loss = crit(pred, Y)                     # 4. scalar loss\n"
          "    loss.backward()                          # 5. reverse sweep\n"
          "    opt.step()                               # 6. update\n"
          "    if epoch % 100 == 0:\n"
          "        print(f\"  epoch {epoch:>4}  loss {loss.item():.6f}\")\n\n"
          "print(\"\\nlearned:\", model.weight.detach().numpy().round(3))\n"
          "print(\"true   :\", true_w.numpy())"),
 ("code", "# forgetting zero_grad: the gradient becomes a running sum\n"
          "m = nn.Linear(3, 1, bias=False)\n"
          "for step in range(1, 5):\n"
          "    loss = nn.MSELoss()(m(X).squeeze(), Y)\n"
          "    loss.backward()                          # no zero_grad anywhere\n"
          "    print(f\"  after {step} backward passes, |grad| = \"\n"
          "          f\"{m.weight.grad.norm().item():.4f}\")\n"
          "print(\"\\nIt grows every step. With an optimizer attached this looks\")\n"
          "print(\"exactly like a learning rate that is far too high.\")"),

 ("md", "## Saving\n\nSave the weights, not the object.\n"),
 ("code", "import tempfile, os\n"
          "path = os.path.join(tempfile.gettempdir(), \"m.pt\")\n"
          "torch.save(model.state_dict(), path)\n\n"
          "fresh = nn.Linear(3, 1, bias=False)\n"
          "print(\"before loading:\", fresh.weight.detach().numpy().round(3))\n"
          "fresh.load_state_dict(torch.load(path))\n"
          "print(\"after loading :\", fresh.weight.detach().numpy().round(3))\n"
          "print(\"agrees with the trained model:\",\n"
          "      torch.allclose(fresh.weight, model.weight))"),
]

PY4_CELLS = [
 ("md", "# Colab Notebooks - the module, as a template\n\n"
        "> **Download this and open it in Colab.** Most of it is a skeleton to copy into "
        "your own work, and the fresh-runtime rule can only really be exercised in a "
        "real Colab session.\n\n"
        "The cells below are in the order the module recommends: setup, seeds, versions, "
        "then the checks.\n"),
 ("md", "## 1. Setup\n\nEverything the notebook depends on, in one cell near the top.\n"),
 ("code", "from pathlib import Path\n"
          "import random\n"
          "import numpy as np\n\n"
          "SEED = 7\n"
          "# /content is Colab's working directory; fall back when running elsewhere\n"
          "DATA_DIR = Path(\"/content/data\") if Path(\"/content\").exists() else Path(\"data\")\n"
          "DATA_DIR.mkdir(parents=True, exist_ok=True)\n\n"
          "random.seed(SEED)\n"
          "np.random.seed(SEED)\n"
          "print(\"seeded:\", SEED, \" data dir:\", DATA_DIR)"),

 ("md", "## 2. Record the environment\n\nSo a changed number later means a changed method, not a changed library.\n"),
 ("code", "import sys\n"
          "print(sys.version.split()[0])\n"
          "for name in [\"numpy\", \"pandas\", \"sklearn\", \"matplotlib\"]:\n"
          "    try:\n"
          "        mod = __import__(name)\n"
          "        print(f\"  {name:12} {getattr(mod, '__version__', '?')}\")\n"
          "    except ImportError:\n"
          "        print(f\"  {name:12} not installed\")"),

 ("md", "## 3. Why the seed matters\n\n"
        "An unseeded split reports one draw from a spread. Here is how wide that spread "
        "is on a small validation set.\n"),
 ("code", "scores = []\n"
          "for trial in range(200):\n"
          "    rng = np.random.default_rng()            # deliberately unseeded\n"
          "    correct = rng.random(120) < 0.78         # a model that is right 78% of the time\n"
          "    scores.append(correct.mean())\n"
          "scores = np.array(scores)\n"
          "print(\"true accuracy      : 0.78\")\n"
          "print(\"lowest reported    :\", round(float(scores.min()), 3))\n"
          "print(\"highest reported   :\", round(float(scores.max()), 3))\n"
          "print(\"spread (95% of runs):\",\n"
          "      np.percentile(scores, [2.5, 97.5]).round(3))\n"
          "print(\"\\nTwo models three points apart cannot be separated by one run\")\n"
          "print(\"of this size. Seed the split, and report more than one number.\")"),

 ("md", "## 4. A state check\n\n"
        "Cheap insurance against a missing object. It is not a substitute for Restart "
        "and Run All, which is the only thing that catches a *stale* one.\n"),
 ("code", "def check_notebook_state(required_names, namespace):\n"
          "    \"\"\"Confirm the important objects exist before reporting a result.\"\"\"\n"
          "    missing = [n for n in required_names if n not in namespace]\n"
          "    if missing:\n"
          "        raise RuntimeError(f\"Missing expected objects: {missing}\")\n"
          "    print(\"Notebook state looks complete.\")\n\n"
          "check_notebook_state([\"SEED\", \"DATA_DIR\", \"np\"], globals())\n\n"
          "try:\n"
          "    check_notebook_state([\"SEED\", \"model\", \"valid_score\"], globals())\n"
          "except RuntimeError as e:\n"
          "    print(\"caught:\", e)"),

 ("md", "## 5. Output discipline\n\nShow the check, not the dump.\n"),
 ("code", "import pandas as pd\n\n"
          "df = pd.DataFrame({\"a\": np.arange(500), \"b\": np.random.default_rng(0).normal(size=500)})\n"
          "print(\"shape:\", df.shape)\n"
          "print(\"\\nhead:\")\n"
          "print(df.head(3).to_string(index=False))\n"
          "print(\"\\nsummary:\")\n"
          "print(df.describe().round(3).to_string())\n"
          "print(\"\\nThat is three compact views. Printing all 500 rows would bury them.\")"),

 ("md", "## 6. Markdown that earns marks\n\n"
        "Copy the shape of this cell. It names the imbalance, rules out a metric with a "
        "number, compares models on one split, and says where the gain came from.\n\n"
        "---\n\n"
        "### Model Choice\n\n"
        "The target is imbalanced at 9% positive, so accuracy is not informative — "
        "predicting all negatives already scores 0.91. I report F1 and recall.\n\n"
        "| Model | F1 | Recall |\n| --- | ---: | ---: |\n"
        "| Logistic regression | 0.42 | 0.38 |\n| Gradient boosting | 0.57 | 0.61 |\n\n"
        "Both rows use the same stratified 5-fold split. Gradient boosting wins mainly "
        "by recovering positives with a high notebook score but moderate practice hours.\n\n"
        "Inline maths is $F_1 = 2pr/(p+r)$, and display maths goes on its own lines:\n\n"
        "$$\\text{F1} = \\frac{2 \\cdot \\text{precision} \\cdot \\text{recall}}"
        "{\\text{precision} + \\text{recall}}$$\n\n---\n"),
 ("md", "## 7. Before you submit\n\n"
        "1. `Runtime -> Restart and run all`.\n"
        "2. Check every cell ran, top to bottom, with no red.\n"
        "3. Check the numbers in your conclusion match the numbers the cells just printed.\n\n"
        "A notebook that only works because of a since-deleted cell scores zero, "
        "however good the modelling was.\n"),
]


MODULES = {
 "1.6": {"module_id": "pytorch-essentials", "slug": "py6-pytorch-tour",
         "title": "PyTorch Tour",
         "description": "Tensors, autograd, modules and a training loop. Download to Colab to run.",
         "cells": PY6_CELLS},
 "1.4": {"module_id": "colab-markdown-notebooks", "slug": "py4-colab-template",
         "title": "Colab Notebook Template",
         "description": "The skeleton the module recommends. Download to Colab to use.",
         "cells": PY4_CELLS},

 "1.3": {"module_id": "plotting-matplotlib-seaborn", "slug": "py3-plotting-tour",
         "title": "Matplotlib and Seaborn Tour",
         "description": "Runnable cells that draw each plot in the module. Run them and look.",
         "cells": PY3_CELLS},

 "1.27": {"module_id": "model-training", "slug": "dl4-training-tour",
          "title": "Training and Generalization Tour",
          "description": "The same model trained at four learning rates, and the curves that diagnose each.",
          "cells": DL4_CELLS},
 "1.25": {"module_id": "convolutional-neural-networks", "slug": "cv1-cnn-tour",
          "title": "Convolutional Networks Tour",
          "description": "Convolution in four lines, weight sharing, receptive fields and pooling.",
          "cells": CV1_CELLS},

 "1.21": {"module_id": "neural-networks-perceptrons-mlps-activations", "slug": "dl1-mlp-tour",
          "title": "MLPs and Activations Tour",
          "description": "XOR separated by hand, then a network trained on it in NumPy.",
          "cells": DL1_CELLS},
 "1.25": {"module_id": "neural-network-regularization", "slug": "dl2-regularization-tour",
          "title": "Regularization and BatchNorm Tour",
          "description": "An overfit built on purpose, then every remedy measured against it.",
          "cells": DL2_CELLS},

 "1.13": {"module_id": "data-processing-features", "slug": "ml1-preprocessing-tour",
          "title": "Data Preprocessing Tour",
          "description": "The sentinel age column, what each repair costs, and a target encoder leaking the label.",
          "cells": ML1_CELLS},
 "1.11": {"module_id": "expectations-multivariate-distributions", "slug": "ps2-expectation-tour",
          "title": "Expectation and Joint Distributions Tour",
          "description": "The two thermometers, variance of a sum, zero correlation with perfect dependence, and the CLT.",
          "cells": PS2_CELLS},

 "1.20": {"module_id": "k-means-clustering", "slug": "ml8-clustering-tour",
          "title": "Clustering Tour",
          "description": "Lloyd's algorithm written out, what k-means assumes, and where DBSCAN wins.",
          "cells": ML8_CELLS},
 "1.12": {"module_id": "statistics-hypothesis-testing", "slug": "ps3-inference-tour",
          "title": "Statistical Inference Tour",
          "description": "Confidence interval coverage, Bessel, p-value uniformity and the bootstrap, all simulated.",
          "cells": PS3_CELLS},

 "1.18": {"module_id": "kernel-methods-svms", "slug": "ml6-svm-tour",
          "title": "SVMs and Kernels Tour",
          "description": "The margin, its support vectors, C, and the kernel computed two ways.",
          "cells": ML6_CELLS},
 "1.19": {"module_id": "tree-based-models-ensembles", "slug": "ml7-trees-tour",
          "title": "Trees and Ensembles Tour",
          "description": "Impurity by hand, depth driving the overfit, and the variance averaging removes.",
          "cells": ML7_CELLS},

 "1.17": {"module_id": "bias-variance-model-selection", "slug": "ml5-bias-variance-tour",
          "title": "Bias, Variance, and Model Selection Tour",
          "description": "The decomposition measured, not just stated.",
          "cells": ML5_CELLS},
 "1.8": {"module_id": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
         "slug": "ma2-eigenvalues-tour", "title": "Eigenvalues Tour",
         "description": "The worked example by hand, and the spectral theorem checked.",
         "cells": MA2_CELLS},

 "1.14": {"module_id": "linear-regression", "slug": "ml2-linear-regression-tour",
          "title": "Linear Regression Tour",
          "description": "The overview's four points fitted, with the geometry and ridge checked.",
          "cells": ML2_CELLS},
 "1.15": {"module_id": "logistic-regression", "slug": "ml3-logistic-regression-tour",
          "title": "Logistic Regression Tour",
          "description": "The sigmoid, the gradient, convexity, separability and the threshold.",
          "cells": ML3_CELLS},

 "1.24": {"module_id": "optimization-adam-sgd", "slug": "dl5-optimization-tour",
          "title": "Optimization Tour",
          "description": "Every update rule in the module, driven over the narrow valley.",
          "cells": DL5_CELLS},

 "1.10": {"module_id": "probability-foundations", "slug": "ps1-probability-tour",
          "title": "Probability and Bayes Tour",
          "description": "The Bayes example counted, then simulated.",
          "cells": PS1_CELLS},
 "1.16": {"module_id": "k-nearest-neighbours", "slug": "ml4-knn-tour",
          "title": "k-Nearest Neighbours Tour",
          "description": "The algorithm implemented, k swept, and the curse measured.",
          "cells": ML4_CELLS},

 "1.9": {
   "module_id": "calculus-gradients",
   "slug": "ma3-calculus-tour",
   "title": "Calculus and Gradients Tour",
   "description": "Every derivative in the module, checked against finite differences.",
   "cells": MA3_CELLS,
 },

 "1.5": {
   "module_id": "scikit-learn-api-ml-pipelines",
   "slug": "py5-sklearn-tour",
   "title": "Scikit-Learn Tour",
   "description": "Every idea in the module, fitted on a small dataset with the numbers shown.",
   "cells": PY5_CELLS,
 },

 "1.7": {
   "module_id": "linear-algebra-i-vectors-matrices-systems-transformations",
   "slug": "ma1-vectors-tour",
   "title": "Vectors and Matrices Tour",
   "description": "Every idea in the module, implemented and checked on small numbers.",
   "cells": MA1_CELLS,
 },

 "1.2": {
   "module_id": "pandas-data-cleaning-storing",
   "slug": "py2-pandas-tour",
   "title": "Pandas Tour",
   "description": "Every pandas call in the module, in order, with its output.",
   "intro": ("# Pandas - every call in the module, in order\n\n"
             "This notebook runs every call in **1.2 Pandas** against one small table, "
             "and writes the result underneath each line as `# ->`.\n\n"
             "There is nothing to solve. Read it as a transcript, or edit any cell and "
             "run it yourself.\n"),
   "preamble": ("import numpy as np\nimport pandas as pd\n"
                "pd.set_option(\"display.width\", 72)\n\n" + SMALL_DF + "\ndf"),
   "reset": SMALL_DF,
   "skip_sections": {"Reading and Writing", "The Chained Indexing Trap",
                     "Handing the Table to a Model", "Putting It Together"},
   "skip_contains": ["train[", "url", "right.key", "validate=", "df_a", "df_b",
                     "left_on", "left.join", "df.at[", "df.iat[", "df.loc[7", "\"notes\"",
                     "numeric_cols", "categorical_cols", "long.", "df.query",
                     "pd.crosstab", "df.stack", "df.unstack", "\"_\".join",
                     "df.columns =", "df.memory_usage", "pd.get_dummies",
                     "df.sample(frac", "df.to_numpy", "X = df", "y = df"],
   "raises": {'df["age"] = df["age"].astype("int64")'},
   "inputs": {"Joining Tables": JOIN_TABLES,
              "Grouping: agg, transform, filter": GROUP_DF,
              "Text Columns": TEXT_DF,
              "Dates and Time Series": TIME_DF,
              "Reshaping": WIDE_DF,
              "Dtypes": DTYPE_DF},
   "extra": [
     ("Grouping, end to end",
      'df["revenue"] = df["units"] * df["price"]\n'
      'print("revenue:", df["revenue"].tolist())\n\n'
      'summary = df.groupby("region").agg(n=("revenue", "size"),\n'
      '                                   mean=("revenue", "mean"))\n'
      'print("\\nper region:\\n", summary)\n\n'
      'group_mean = df.groupby("region")["revenue"].transform("mean")\n'
      'print("\\nrow-aligned group mean:", group_mean.round(2).tolist())'),
     ("Joining, and checking the row count",
      'left = pd.DataFrame({"key": ["a", "b", "c", "d"], "x": [1, 2, 3, 4]})\n'
      'right = pd.DataFrame({"key": ["b", "c", "e"], "y": [10, 20, 30]})\n'
      'dup = pd.DataFrame({"key": ["b", "b", "b", "c"], "y": [1, 2, 3, 4]})\n'
      'for how in ["inner", "left", "right", "outer"]:\n'
      '    print(how.ljust(6), len(left.merge(right, on="key", how=how)), "rows")\n'
      'print("\\nleft rows:", len(left))\n'
      'print("left-joined onto a duplicated key:",\n'
      '      len(left.merge(dup, on="key", how="left")), "rows")'),
     ("Long and wide",
      'wide = pd.DataFrame({"id": [1, 2], "m1": [10, 20], "m2": [30, 40]})\n'
      'print("wide:\\n", wide)\n'
      'long = wide.melt(id_vars="id", value_vars=["m1", "m2"], var_name="metric")\n'
      'print("\\nlong:\\n", long)\n'
      'back = long.pivot(index="id", columns="metric", values="value")\n'
      'print("\\nback to wide:\\n", back)'),
     ("Missing data, and keeping the fact of it",
      'print("missing per column:\\n", df.isna().sum())\n'
      'fill = df["price"].median()\n'
      'print("\\nmedian price:", fill)\n'
      'out = df.assign(price_was_missing=df["price"].isna().astype(int),\n'
      '                price=df["price"].fillna(fill))\n'
      'print("\\n", out[["id", "price", "price_was_missing"]])'),
   ],
 },
}


if __name__ == "__main__":
    key = sys.argv[1]
    cfg = MODULES[key]
    if cfg.get("cells"):
        build_authored(cfg, {})
    else:
        build(key, cfg, {})
