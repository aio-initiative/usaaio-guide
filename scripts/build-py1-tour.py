"""Regenerates notebooks/py1-function-tour.ipynb from the NumPy module.

Every call in 1.1 is pulled out in document order, executed, and written back
with its result as a `# ->` comment, so the notebook is a readable transcript
without anyone having to run it.
"""
import io, json, re, pathlib, contextlib, numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[1]
MODULE = ROOT / "content" / "1_Round_1" / "1.1-PY1-programming-essentials.md"
SKIP_SECTIONS = {"## Recipes", "## Putting It Together", "## Broadcasting"}


def extract():
    """Every (section, sub-group, comment, call) in the module, in document order."""
    items, section, sub, in_block, pending = [], "", "", False, None
    for ln in MODULE.read_text().split("\n"):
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
        if not in_block or f"## {section}" in SKIP_SECTIONS:
            continue
        st = ln.strip()
        if st.startswith("#"):
            pending = st.lstrip("# ").strip()
        elif st:
            items.append({"section": section, "sub": sub,
                          "comment": pending or "", "code": st})
            pending = None
    return items

items = extract()

SECTION_INPUTS = {
 "Creating Arrays": "a = np.arange(6).reshape(2, 3)",
 "Array Attributes": "a = np.arange(12, dtype=float).reshape(3, 4)",
 "Dtypes": "a = np.array([2.9, -1.5, 3.7])",
 "Reshaping and Rearranging": "a = np.arange(12).reshape(3, 4)",
 "Joining and Splitting": "a = np.arange(6).reshape(3, 2)\nb = np.arange(6, 12).reshape(3, 2)",
 "Indexing and Slicing": "a = np.arange(20).reshape(5, 4)",
 "Boolean Masks and Fancy Indexing": "a = np.arange(-4, 8).reshape(3, 4)",
 "Reductions and the axis Argument": "a = np.arange(12, dtype=float).reshape(3, 4)\nw = np.arange(1, 13, dtype=float).reshape(3, 4)",
 "Sorting and Ranking": "a = np.array([7, 2, 9, 4, 1, 8, 3])",
 "Finding Positions": "a = np.array([[7, 2, 9], [4, 1, 8]])\nsorted_a = np.array([1, 3, 5, 7, 9])\nv = 6",
 "Counting and Grouping": "a = np.array([3, 1, 3, 2, 1, 3])\nidx = np.array([0, 1, 1, 2, 2, 2])\nw = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])",
 "Elementwise Math": "a = np.array([1.0, 4.0, 9.0])\nb = np.array([2.0, 2.0, 2.0])",
 "Comparison and Logic": "a = np.array([1.0, np.nan, np.inf])\nb = np.array([1.0, 2.0, 3.0])\nx = np.array([True, False])\ny = np.array([True, True])",
 "Matrix Products": "A = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nX = np.arange(6, dtype=float).reshape(2, 3)",
 "Norms and Solving": "A = np.array([[3.0, 1.0], [1.0, 2.0]])\nb = np.array([9.0, 8.0])\na = np.array([3.0, 4.0])\nX = np.array([[3.0, 4.0], [6.0, 8.0]])",
 "Decompositions and Matrix Properties": "A = np.array([[2.0, 1.0], [1.0, 2.0]])",
 "Random Numbers": "rng = np.random.default_rng(0)\na = np.arange(10)\nn, p, lam = 6, 0.5, 3.0\nmu, sigma, scale, size = 0.0, 1.0, 2.0, 5",
}

# A few sub-groups need their own input so the module's comment stays true.
SUB_INPUTS = {
 ("Reshaping and Rearranging", "Reordering the axes"): "a = np.arange(24).reshape(2, 3, 4)",
 ("Reshaping and Rearranging", "Adding and removing length-1 axes"): "a = np.array([5, 6, 7])",
 ("Joining and Splitting", "Splitting and repeating"): "a = np.arange(6).reshape(3, 2)\nidx = np.arange(200)",
 ("Elementwise Math", "Exponentials, logs, roots"): "a = np.array([1.0, 4.0, 9.0])\nx = np.array([1.0, -1.0])\ny = np.array([1.0, 1.0])",
 ("Elementwise Math", "Rounding and limiting"): "a = np.array([-1.27, 0.5, 2.84])\nb = np.array([0.0, 1.0, 1.0])",
 ("Boolean Masks and Fancy Indexing", "Fancy indexing"): "a = np.arange(12).reshape(3, 4)\nn = 3\nlabels = np.array([0, 2, 1])",
}

HELPERS = '''import numpy as np
'''

# Recipes and the closing script are runnable snippets rather than single calls.
RECIPES = [
 ("Standardise every column to mean 0, standard deviation 1",
  'X = np.array([[1.0, 10.0], [3.0, 20.0], [5.0, 60.0]])\n'
  'print("X =\\n", X)\n'
  'Z = (X - X.mean(axis=0, keepdims=True)) / X.std(axis=0, keepdims=True)\n'
  'print("\\nZ =\\n", Z)\n'
  'print("\\ncolumn means:", Z.mean(axis=0), " column stds:", Z.std(axis=0))'),
 ("Turn integer labels into one-hot rows",
  'y = np.array([0, 2, 1, 2])\nk = 3\n'
  'print("y =", y, " k =", k)\n'
  'Y = np.zeros((y.size, k))\nY[np.arange(y.size), y] = 1.0\n'
  'print("\\nY =\\n", Y)'),
 ("Every pairwise squared distance, using one matrix product",
  'X = np.array([[0.0, 0.0], [3.0, 4.0]])\nY = np.array([[0.0, 0.0], [1.0, 1.0], [3.0, 4.0]])\n'
  'print("X =\\n", X, "\\n\\nY =\\n", Y)\n'
  'x2 = np.einsum("ij,ij->i", X, X)[:, None]\n'
  'y2 = np.einsum("ij,ij->i", Y, Y)[None, :]\n'
  'D = np.maximum(x2 - 2.0 * (X @ Y.T) + y2, 0.0)\n'
  'print("\\nD (squared distances) =\\n", D)'),
 ("Softmax that cannot overflow",
  'z = np.array([1000.0, 1001.0, 999.0])\n'
  'print("z =", z)\n'
  'e = np.exp(z - z.max(axis=-1, keepdims=True))\n'
  'P = e / e.sum(axis=-1, keepdims=True)\n'
  'print("\\nP =", P, "  sums to", P.sum())\n'
  'with np.errstate(over="ignore"):\n'
  '    print("\\nwithout the shift, np.exp(z) =", np.exp(z))'),
 ("Shuffled mini-batches of row indices",
  'rng = np.random.default_rng(0)\nn, batch = 10, 4\n'
  'def batches(n, batch, rng):\n'
  '    idx = rng.permutation(n)\n'
  '    for s in range(0, n, batch):\n'
  '        yield idx[s : s + batch]\n'
  'for bi, block in enumerate(batches(n, batch, rng)):\n'
  '    print("batch", bi, "->", block)'),
 ("The mean feature vector of each class, with no loop over classes",
  'X = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0], [7.0, 8.0]])\n'
  'y = np.array([0, 1, 0, 1])\nk = 2\n'
  'print("X =\\n", X, "\\ny =", y)\n'
  'counts = np.bincount(y, minlength=k)[:, None]\n'
  'means = np.zeros((k, X.shape[1]))\n'
  'np.add.at(means, y, X)\nmeans /= counts\n'
  'print("\\nclass means =\\n", means)'),
 ("The k largest entries of each row",
  'S = np.array([[5, 1, 9, 3], [2, 8, 0, 7]])\nk = 2\n'
  'print("S =\\n", S)\n'
  'top = np.argpartition(-S, k, axis=1)[:, :k]\n'
  'print("\\ncolumn indices of the top", k, "per row =\\n", top)\n'
  'print("their values =\\n", np.take_along_axis(S, top, axis=1))'),
 ("A 70/15/15 split of the row indices",
  'rng = np.random.default_rng(0)\nn = 20\n'
  'idx = rng.permutation(n)\n'
  'tr, va, te = np.split(idx, [int(0.7 * n), int(0.85 * n)])\n'
  'print("train:", tr, "\\nval:  ", va, "\\ntest: ", te)\n'
  'print("\\nsizes:", len(tr), len(va), len(te))'),
]

CLOSER = '''rng = np.random.default_rng(0)

X = rng.normal(0, 1, (200, 5))            # (200, 5)  features
w = np.array([1.5, -2.0, 0.0, 0.5, 3.0])  # (5,)      true weights
y = X @ w + rng.normal(0, 0.5, 200)       # (200,)    noisy targets

idx = rng.permutation(200)                # (200,)    shuffled row order
tr, te = idx[:160], idx[160:]             # (160,) (40,)

mu = X[tr].mean(axis=0, keepdims=True)    # (1, 5)    TRAIN rows only
sd = X[tr].std(axis=0, keepdims=True)     # (1, 5)
Xtr, Xte = (X[tr] - mu) / sd, (X[te] - mu) / sd

A = np.hstack([Xtr, np.ones((160, 1))])   # (160, 6)  + intercept column
coef, *_ = np.linalg.lstsq(A, y[tr], rcond=None)

B = np.hstack([Xte, np.ones((40, 1))])    # (40, 6)
pred = B @ coef                           # (40,)
rmse = np.sqrt(np.mean((pred - y[te]) ** 2))
print("test RMSE:", round(float(rmse), 4))
print("fitted coefficients:", np.round(coef[:5], 2))
print("true weights:      ", w)
'''

np.set_printoptions(threshold=40, edgeitems=3, linewidth=66)
ns = {}
def run(code):
    """Execute a cell in the shared namespace and capture what it printed."""
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, ns)
    return buf.getvalue()

def md(text):
    return {"cell_type": "markdown", "metadata": {}, "source": text.splitlines(keepends=True)}

def code(src, capture=True, inline_output=False):
    out = run(src) if capture else ""
    if inline_output and out:
        # show what it printed in the source too, so the page needs no run
        body = "\n".join("# " + ln if ln else "#" for ln in out.rstrip("\n").split("\n"))
        src = src.rstrip("\n") + "\n\n# output:\n" + body + "\n"
    cell = {"cell_type": "code", "execution_count": None, "metadata": {},
            "source": src.rstrip("\n").splitlines(keepends=True), "outputs": []}
    if out:
        cell["outputs"] = [{"output_type": "stream", "name": "stdout",
                            "text": out.splitlines(keepends=True)}]
    return cell

cells = [
    md("# NumPy Programming — every function, in module order\n\n"
       "This notebook runs through every call in **1.1 NumPy Programming**, in the "
       "same order and with the same comments, and shows what each one returns.\n\n"
       "There is nothing to solve here. Each group shows the inputs it uses, then "
       "every call with the value it returns written underneath as `# ->`. "
       "Read it as a transcript, or edit any cell and run it yourself.\n"),
    code(HELPERS),
]

def comment_block(text, first, cont, width=76):
    """Render a repr as comment lines, wrapping anything too wide."""
    out = []
    for i, line in enumerate(text.split("\n")):
        prefix = first if i == 0 else cont
        while len(prefix) + len(line) > width:
            cut = line.rfind(" ", 0, width - len(prefix))
            if cut <= 0:
                break
            out.append(prefix + line[:cut])
            line = line[cut + 1:]
            prefix = cont
        out.append(prefix + line)
    return out


def transcript(expr):
    """`expr` followed by the value it produces, as comment lines."""
    try:
        value = eval(expr, ns)
    except SyntaxError:
        exec(expr, ns)
        return ["# -> (statement: it changes a variable rather than returning)"]
    return comment_block(repr(value), "# -> ", "#    ")


section = sub = None
groups = []
for it in items:
    key = (it["section"], it["sub"])
    if not groups or groups[-1][0] != key:
        groups.append((key, []))
    groups[-1][1].append(it)

for (sec, sub), group in groups:
    if sec != section:
        section = sec
        cells.append(md(f"## {sec}\n"))
    if sub:
        cells.append(md(f"**{sub}.**\n"))

    setup = SUB_INPUTS.get((sec, sub), SECTION_INPUTS[sec])
    body_code = "\n".join(b["code"] for b in group)

    def names_of(line):
        """Left-hand names of an assignment, handling `a, b = ...` too."""
        return [n.strip() for n in line.split("=")[0].split(",") if n.strip()]

    kept, kept_names = [], []
    for line in setup.split("\n"):
        used = [n for n in names_of(line)
                if re.search(rf"\b{re.escape(n)}\b", body_code)]
        if used:
            kept.append(line)
            kept_names.extend(used)

    exec(setup, ns)                      # always run it, so later groups still work

    src = []
    if kept:
        src.append("# inputs for this group")
        src += kept
        for n in kept_names:
            src += comment_block(repr(ns[n]), f"# {n} -> ",
                                 "# " + " " * (len(n) + 4))
        src.append("")

    for i, b in enumerate(group):
        src.append(f"# {b['comment']}")
        src.append(b["code"])
        src += transcript(b["code"])
        if i < len(group) - 1:
            src.append("")
    cells.append(code("\n".join(src), capture=False))

cells.append(md("## Recipes\n\nThe composite patterns from the end of the module.\n"))
for title, src in RECIPES:
    cells.append(md(f"**{title}.**\n"))
    cells.append(code(src, inline_output=True))

cells.append(md("## Putting It Together\n\nThe closing script from the module, run end to end.\n"))
cells.append(code(CLOSER, inline_output=True))

nb = {
    "cells": cells,
    "metadata": {
        "usaaio": {"module": "programming-essentials",
                   "title": "NumPy Function Tour",
                   "description": "Every function in the NumPy module, in order, with its output."},
        "kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
        "language_info": {"name": "python"},
    },
    "nbformat": 4, "nbformat_minor": 5,
}
path = ROOT / "notebooks" / "py1-function-tour.ipynb"
path.write_text(json.dumps(nb, indent=1) + "\n")
print("wrote", path)
print("cells:", len(cells), " code cells:", sum(1 for c in cells if c["cell_type"] == "code"))
