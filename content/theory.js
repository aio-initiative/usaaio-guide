(function () {
  const problems = [
    {
        "id": "theory-vectors-norms-projections",
        "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
        "title": "Vectors, Norms, and Orthogonal Projection",
        "difficulty": "Easy",
        "minutes": 40,
        "overview": [
            "Project a vector onto a direction by hand, prove the leftover residual is orthogonal to it, and write the same computation as vectorized NumPy."
        ],
        "setup": [
            {
                "p": "Throughout this problem, work in $\\mathbb{R}^3$ with the vectors"
            },
            {
                "tex": "v = \\begin{bmatrix} 3 \\\\ 1 \\\\ -2 \\end{bmatrix}, \\qquad x = \\begin{bmatrix} 2 \\\\ 1 \\\\ -1 \\end{bmatrix}."
            },
            {
                "p": "Let $\\hat{e} \\in \\mathbb{R}^3$ be the unit vector pointing in the same direction as $v$."
            }
        ],
        "parts": [
            {
                "id": "1.1",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "We can write $\\hat{e}$ in the form"
                    },
                    {
                        "tex": "\\hat{e} = \\frac{1}{\\sqrt{a}} \\begin{bmatrix} b \\\\ c \\\\ d \\end{bmatrix},"
                    },
                    {
                        "p": "where $a$ is a positive integer, $b, c, d$ are integers, and $\\gcd(a, b^2, c^2, d^2) = 1$. What is the value of $a + b + c + d$?"
                    },
                    {
                        "choices": [
                            "A. 12.",
                            "B. 14.",
                            "C. 16.",
                            "D. 18.",
                            "E. 20."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "The squared length of $v$ is $3^2 + 1^2 + (-2)^2 = 9 + 1 + 4 = 14$, so $\\lVert v \\rVert_2 = \\sqrt{14}$ and"
                    },
                    {
                        "tex": "\\hat{e} = \\frac{v}{\\lVert v \\rVert_2} = \\frac{1}{\\sqrt{14}} \\begin{bmatrix} 3 \\\\ 1 \\\\ -2 \\end{bmatrix}."
                    },
                    {
                        "p": "Here $a = 14$, $b = 3$, $c = 1$, $d = -2$, and $\\gcd(14, 9, 1, 4) = 1$, so the form is already reduced. Then $a + b + c + d = 14 + 3 + 1 - 2 = 16$."
                    },
                    {
                        "result": "C. 16."
                    }
                ]
            },
            {
                "id": "1.2",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Compute the projection of $x$ onto $\\hat{e}$, that is, the inner product $\\hat{e}^\\top x$. Your answer can be written as"
                    },
                    {
                        "tex": "\\frac{b}{\\sqrt{a}},"
                    },
                    {
                        "p": "where $a$ is a positive integer, $b$ is an integer, and $\\gcd(a, b^2) = 1$. What is the value of $a + b$?"
                    },
                    {
                        "choices": [
                            "A. 17.",
                            "B. 20.",
                            "C. 23.",
                            "D. 26.",
                            "E. 32."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Take the inner product with the unit vector from Part 1:"
                    },
                    {
                        "tex": "\\hat{e}^\\top x = \\frac{1}{\\sqrt{14}}\\left( 3 \\cdot 2 + 1 \\cdot 1 + (-2)(-1) \\right) = \\frac{6 + 1 + 2}{\\sqrt{14}} = \\frac{9}{\\sqrt{14}}."
                    },
                    {
                        "p": "So $a = 14$ and $b = 9$. Check the reduction condition: $\\gcd(14, 81) = 1$. Therefore $a + b = 14 + 9 = 23$."
                    },
                    {
                        "result": "C. 23."
                    }
                ]
            },
            {
                "id": "1.3",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Let $r$ be the residual left after $x$ is projected onto $\\hat{e}$, that is $r = x - (\\hat{e}^\\top x)\\hat{e}$. We can write $r$ in the form"
                    },
                    {
                        "tex": "r = \\frac{1}{a} \\begin{bmatrix} b \\\\ c \\\\ d \\end{bmatrix},"
                    },
                    {
                        "p": "where $a$ is a positive integer, $b, c, d$ are integers, and $\\gcd(a, b, c, d) = 1$. What is the value of $a + b + c + d$?"
                    },
                    {
                        "choices": [
                            "A. 14.",
                            "B. 19.",
                            "C. 24.",
                            "D. 31.",
                            "E. 42."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "From Parts 1 and 2, the projection vector is"
                    },
                    {
                        "tex": "(\\hat{e}^\\top x)\\,\\hat{e} = \\frac{9}{\\sqrt{14}} \\cdot \\frac{1}{\\sqrt{14}} \\begin{bmatrix} 3 \\\\ 1 \\\\ -2 \\end{bmatrix} = \\frac{9}{14} \\begin{bmatrix} 3 \\\\ 1 \\\\ -2 \\end{bmatrix} = \\frac{1}{14}\\begin{bmatrix} 27 \\\\ 9 \\\\ -18 \\end{bmatrix}."
                    },
                    {
                        "p": "Subtract it from $x = \\frac{1}{14}(28, 14, -14)^\\top$:"
                    },
                    {
                        "tex": "r = \\frac{1}{14}\\begin{bmatrix} 28 - 27 \\\\ 14 - 9 \\\\ -14 + 18 \\end{bmatrix} = \\frac{1}{14}\\begin{bmatrix} 1 \\\\ 5 \\\\ 4 \\end{bmatrix}."
                    },
                    {
                        "p": "Here $\\gcd(14, 1, 5, 4) = 1$, so $a + b + c + d = 14 + 1 + 5 + 4 = 24$. As a sanity check, $r^\\top v = \\frac{1}{14}(3 + 5 - 8) = 0$, which is exactly what Part 4 proves must happen."
                    },
                    {
                        "result": "C. 24."
                    }
                ]
            },
            {
                "id": "1.4",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $\\hat{e}$ be any unit vector and let $x$ be any vector. Prove that the residual"
                    },
                    {
                        "tex": "r = x - (\\hat{e}^\\top x)\\,\\hat{e}"
                    },
                    {
                        "p": "is orthogonal to $\\hat{e}$."
                    }
                ],
                "answer": [
                    {
                        "p": "Take the inner product of $r$ with $\\hat{e}$ and expand using linearity:"
                    },
                    {
                        "tex": "\\hat{e}^\\top r = \\hat{e}^\\top \\big( x - (\\hat{e}^\\top x)\\hat{e} \\big) = \\hat{e}^\\top x - (\\hat{e}^\\top x)\\,\\hat{e}^\\top \\hat{e}."
                    },
                    {
                        "p": "The scalar $\\hat{e}^\\top x$ pulls out of the second term because it is just a number. Since $\\hat{e}$ is a unit vector, $\\hat{e}^\\top \\hat{e} = \\lVert \\hat{e} \\rVert_2^2 = 1$, so"
                    },
                    {
                        "tex": "\\hat{e}^\\top r = \\hat{e}^\\top x - (\\hat{e}^\\top x) \\cdot 1 = 0."
                    },
                    {
                        "p": "Therefore $r \\perp \\hat{e}$. Note where the unit-length assumption was used: for a general non-unit $v$ the correct projection coefficient is $\\frac{v^\\top x}{v^\\top v}$, and the same cancellation happens."
                    }
                ]
            },
            {
                "id": "1.5",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Using Part 4, prove the Pythagorean identity"
                    },
                    {
                        "tex": "\\lVert x \\rVert_2^2 = (\\hat{e}^\\top x)^2 + \\lVert r \\rVert_2^2,"
                    },
                    {
                        "p": "and then verify it numerically for the specific $x$ and $r$ from Parts 2 and 3."
                    }
                ],
                "answer": [
                    {
                        "p": "Write $x$ as the sum of its two pieces, $x = (\\hat{e}^\\top x)\\hat{e} + r$, and expand the squared norm:"
                    },
                    {
                        "tex": "\\lVert x \\rVert_2^2 = \\big\\lVert (\\hat{e}^\\top x)\\hat{e} + r \\big\\rVert_2^2 = (\\hat{e}^\\top x)^2 \\lVert \\hat{e} \\rVert_2^2 + 2(\\hat{e}^\\top x)\\,\\hat{e}^\\top r + \\lVert r \\rVert_2^2."
                    },
                    {
                        "p": "The cross term vanishes because $\\hat{e}^\\top r = 0$ by Part 4, and $\\lVert \\hat{e} \\rVert_2^2 = 1$, leaving $\\lVert x \\rVert_2^2 = (\\hat{e}^\\top x)^2 + \\lVert r \\rVert_2^2$."
                    },
                    {
                        "p": "Numerically: $\\lVert x \\rVert_2^2 = 4 + 1 + 1 = 6$; $(\\hat{e}^\\top x)^2 = 81/14$; and"
                    },
                    {
                        "tex": "\\lVert r \\rVert_2^2 = \\frac{1^2 + 5^2 + 4^2}{14^2} = \\frac{42}{196} = \\frac{3}{14}."
                    },
                    {
                        "p": "Indeed $\\frac{81}{14} + \\frac{3}{14} = \\frac{84}{14} = 6$. This identity is the whole reason PCA can talk about \"variance explained\" and \"reconstruction error\" as two halves of one budget."
                    }
                ]
            },
            {
                "id": "1.6",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Define the cosine similarity of two nonzero vectors $u$ and $w$ as"
                    },
                    {
                        "tex": "\\operatorname{sim}(u, w) = \\frac{u^\\top w}{\\lVert u \\rVert_2 \\lVert w \\rVert_2}."
                    },
                    {
                        "p": "Determine the range of $\\operatorname{sim}(u, w)$, and state exactly when each endpoint is attained."
                    }
                ],
                "answer": [
                    {
                        "p": "Apply the Cauchy-Schwarz inequality, $\\lvert u^\\top w \\rvert \\le \\lVert u \\rVert_2 \\lVert w \\rVert_2$. Dividing by the (positive) product of norms gives"
                    },
                    {
                        "tex": "-1 \\le \\operatorname{sim}(u, w) \\le 1."
                    },
                    {
                        "p": "A cleaner way to see it: let $\\hat{u} = u / \\lVert u \\rVert_2$ and $\\hat{w} = w / \\lVert w \\rVert_2$, so $\\operatorname{sim} = \\hat{u}^\\top \\hat{w}$. By Part 5 applied with $\\hat{e} = \\hat{u}$ and $x = \\hat{w}$,"
                    },
                    {
                        "tex": "1 = \\lVert \\hat{w} \\rVert_2^2 = (\\hat{u}^\\top \\hat{w})^2 + \\lVert r \\rVert_2^2 \\ \\Longrightarrow \\ (\\hat{u}^\\top \\hat{w})^2 = 1 - \\lVert r \\rVert_2^2 \\le 1."
                    },
                    {
                        "p": "Equality forces $\\lVert r \\rVert_2 = 0$, i.e. $\\hat{w} = \\pm \\hat{u}$: the value $+1$ is attained exactly when $u$ and $w$ point the same way, and $-1$ exactly when they point in opposite directions."
                    },
                    {
                        "result": "$\\operatorname{sim}(u, w) \\in [-1, 1]$, with $+1$ iff $w = \\alpha u$ for some $\\alpha > 0$ and $-1$ iff $w = \\alpha u$ for some $\\alpha < 0$."
                    }
                ]
            },
            {
                "id": "1.7",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "For the vector $x = (2, 1, -1)^\\top$, compute $\\lVert x \\rVert_1$, $\\lVert x \\rVert_2$, and $\\lVert x \\rVert_\\infty$. Then prove that for every $x \\in \\mathbb{R}^d$,"
                    },
                    {
                        "tex": "\\lVert x \\rVert_\\infty \\le \\lVert x \\rVert_2 \\le \\lVert x \\rVert_1."
                    }
                ],
                "answer": [
                    {
                        "p": "For this $x$: $\\lVert x \\rVert_1 = 2 + 1 + 1 = 4$, $\\lVert x \\rVert_2 = \\sqrt{4 + 1 + 1} = \\sqrt{6} \\approx 2.449$, and $\\lVert x \\rVert_\\infty = \\max(2, 1, 1) = 2$. So $2 \\le 2.449 \\le 4$."
                    },
                    {
                        "p": "Left inequality. Let $m = \\arg\\max_i \\lvert x_i \\rvert$. Then"
                    },
                    {
                        "tex": "\\lVert x \\rVert_\\infty^2 = x_m^2 \\le \\sum_{i} x_i^2 = \\lVert x \\rVert_2^2,"
                    },
                    {
                        "p": "since every dropped term is nonnegative. Taking square roots preserves the inequality."
                    },
                    {
                        "p": "Right inequality. Square the $\\ell_1$ norm:"
                    },
                    {
                        "tex": "\\lVert x \\rVert_1^2 = \\Big( \\sum_i \\lvert x_i \\rvert \\Big)^2 = \\sum_i x_i^2 + \\sum_{i \\ne j} \\lvert x_i \\rvert \\lvert x_j \\rvert \\ \\ge \\ \\sum_i x_i^2 = \\lVert x \\rVert_2^2,"
                    },
                    {
                        "p": "because the cross terms are all nonnegative. Taking square roots gives $\\lVert x \\rVert_1 \\ge \\lVert x \\rVert_2$."
                    },
                    {
                        "p": "This ordering is why $\\ell_1$ is the \"expensive\" penalty: for a fixed budget it forces mass onto few coordinates, which is the sparsity effect you meet again in Lasso."
                    }
                ]
            },
            {
                "id": "1.8",
                "kind": "explanation",
                "requirement": "Reasoning is required. Coding is not needed.",
                "prompt": [
                    {
                        "p": "Suppose you have $N$ word embeddings stored as the rows of $X \\in \\mathbb{R}^{N \\times 100}$, and you want the matrix $S \\in \\mathbb{R}^{N \\times N}$ of pairwise cosine similarities."
                    },
                    {
                        "p": "Explain why it is better to first normalize every row to unit length, forming $W$, and then compute $S = W W^\\top$, rather than computing $X X^\\top$ and dividing afterwards. Mention both the cost and the interpretation of the diagonal of $S$."
                    }
                ],
                "answer": [
                    {
                        "p": "Cost. Normalizing costs $O(Nd)$ once: each of the $N$ rows is scaled by one number. If instead you form $G = X X^\\top$ and then divide entry $(i, j)$ by $\\lVert x^{(i)} \\rVert \\lVert x^{(j)} \\rVert$, you pay $O(N^2)$ divisions on top of the matrix product, and $N^2 \\gg Nd$ for a large vocabulary. You are doing $N^2$ work to undo something that $N$ scalings would have prevented."
                    },
                    {
                        "p": "Interpretation. After normalization, $S_{ij} = \\hat{v}^{(i)\\top} \\hat{v}^{(j)}$ is exactly the cosine similarity, so $S$ is directly the object you wanted, and its diagonal is"
                    },
                    {
                        "tex": "S_{ii} = \\hat{v}^{(i)\\top} \\hat{v}^{(i)} = \\lVert \\hat{v}^{(i)} \\rVert_2^2 = 1."
                    },
                    {
                        "p": "An all-ones diagonal is a free correctness check: if any diagonal entry is not $1$, a row failed to normalize (most often a zero row, where the division is $0/0$). With the un-normalized $G$ the diagonal is $\\lVert x^{(i)} \\rVert_2^2$, which varies per token and tells you nothing about similarity — frequent words simply have longer vectors, so raw inner products would rank them as similar to everything."
                    }
                ]
            },
            {
                "id": "1.9",
                "kind": "coding",
                "requirement": "Write one line of code. Do not use np.linalg, and do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "X = np.array([[3.0, 1.0, -2.0], [2.0, 1.0, -1.0], [0.0, 4.0, 3.0]])"
                            ]
                        }
                    },
                    {
                        "p": "Write code to compute the row-normalized matrix"
                    },
                    {
                        "tex": "W = \\begin{bmatrix} \\hat{v}^{(0)\\top} \\\\ \\hat{v}^{(1)\\top} \\\\ \\vdots \\\\ \\hat{v}^{(N-1)\\top} \\end{bmatrix}, \\qquad \\hat{v}^{(n)} = \\frac{v^{(n)}}{\\lVert v^{(n)} \\rVert_2},"
                    },
                    {
                        "p": "where $v^{(n)\\top}$ is row $n$ of $X$. Name the result $\\texttt{W}$."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "W = X / np.sqrt((X ** 2).sum(axis=1, keepdims=True))"
                            ]
                        }
                    },
                    {
                        "p": "Three details carry the whole line. $\\texttt{(X ** 2).sum(axis=1)}$ sums along each row, giving the $N$ squared norms without a loop. $\\texttt{keepdims=True}$ keeps the result shaped $(N, 1)$ instead of $(N,)$, so broadcasting aligns it against the rows of $X$ — drop it and NumPy would try to broadcast a length-$N$ vector across the $d$ columns, which either errors or silently divides the wrong axis when $N = d$. And $\\texttt{np.sqrt}$ replaces the banned $\\texttt{np.linalg.norm}$."
                    },
                    {
                        "p": "For the given $X$, row 0 has norm $\\sqrt{14}$, row 1 has norm $\\sqrt{6}$, and row 2 has norm $5$, so $W$ has rows $(3, 1, -2)/\\sqrt{14}$, $(2, 1, -1)/\\sqrt{6}$, and $(0, 0.8, 0.6)$."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-matrix-linear-maps",
        "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "title": "Matrices as Linear Maps, Rank, and Outer-Product Decomposition",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Recover a matrix from the linear map it performs, find its rank and null space, and split it into the fewest possible rank-one pieces."
        ],
        "setup": [
            {
                "p": "Consider a matrix $A \\in \\mathbb{R}^{3 \\times 4}$. For any vector"
            },
            {
                "tex": "x = \\begin{bmatrix} x_0 \\\\ x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix}, \\qquad \\text{we have} \\qquad Ax = \\begin{bmatrix} x_2 - x_3 \\\\ x_3 \\\\ x_0 + 2x_1 \\end{bmatrix}."
            }
        ],
        "parts": [
            {
                "id": "2.1",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Compute $A$."
                    }
                ],
                "answer": [
                    {
                        "p": "Row $i$ of $A$ holds the coefficients of $x_0, x_1, x_2, x_3$ in the $i$-th output coordinate. Reading them off:"
                    },
                    {
                        "tex": "A = \\begin{bmatrix} 0 & 0 & 1 & -1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 2 & 0 & 0 \\end{bmatrix}."
                    },
                    {
                        "p": "Equivalently, column $j$ of $A$ is $Ae_j$: feeding in $e_0 = (1,0,0,0)^\\top$ gives $(0, 0, 1)^\\top$, which is the first column, and so on. That column-by-column reading is the faster check on a bigger matrix."
                    }
                ]
            },
            {
                "id": "2.2",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute $\\operatorname{rank}(A)$."
                    }
                ],
                "answer": [
                    {
                        "p": "The three rows are $(0,0,1,-1)$, $(0,0,0,1)$, and $(1,2,0,0)$. Suppose $\\alpha_0 r_0 + \\alpha_1 r_1 + \\alpha_2 r_2 = 0$. Coordinate $0$ forces $\\alpha_2 = 0$; coordinate $2$ then forces $\\alpha_0 = 0$; coordinate $3$ gives $-\\alpha_0 + \\alpha_1 = 0$, so $\\alpha_1 = 0$."
                    },
                    {
                        "p": "The rows are linearly independent, so the row rank is $3$, and $\\operatorname{rank}(A) = 3$. Since $A$ has only $3$ rows this is the largest possible value: $A$ has full row rank, and the map $x \\mapsto Ax$ is onto $\\mathbb{R}^3$."
                    },
                    {
                        "result": "$\\operatorname{rank}(A) = 3$."
                    }
                ]
            },
            {
                "id": "2.3",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Determine $\\dim \\mathcal{N}(A)$, where $\\mathcal{N}(A) = \\{ x : Ax = 0 \\}$ is the null space, and give a basis for it."
                    }
                ],
                "answer": [
                    {
                        "p": "By the rank-nullity theorem, for $A \\in \\mathbb{R}^{m \\times n}$,"
                    },
                    {
                        "tex": "\\operatorname{rank}(A) + \\dim \\mathcal{N}(A) = n = 4,"
                    },
                    {
                        "p": "so $\\dim \\mathcal{N}(A) = 4 - 3 = 1$."
                    },
                    {
                        "p": "To find the basis, solve $Ax = 0$ from the bottom up: $x_3 = 0$ from the second coordinate; then $x_2 - x_3 = 0$ gives $x_2 = 0$; then $x_0 + 2x_1 = 0$ gives $x_0 = -2x_1$. Setting $x_1 = 1$,"
                    },
                    {
                        "tex": "\\mathcal{N}(A) = \\operatorname{span}\\left\\{ \\begin{bmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} \\right\\}."
                    },
                    {
                        "p": "Check: $A(-2, 1, 0, 0)^\\top = (0 - 0,\\ 0,\\ -2 + 2)^\\top = (0,0,0)^\\top$. The map collapses one direction of $\\mathbb{R}^4$, which is exactly why it cannot be inverted."
                    }
                ]
            },
            {
                "id": "2.4",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "We can write $A$ in the decomposition form"
                    },
                    {
                        "tex": "A = \\sum_{i=0}^{I-1} u^{(i)} v^{(i)\\top},"
                    },
                    {
                        "p": "where $u^{(i)} \\in \\mathbb{R}^3$ and $v^{(i)} \\in \\mathbb{R}^4$ are column vectors. Compute"
                    },
                    {
                        "olist": [
                            "the smallest possible $I$;",
                            "$u^{(i)}$ and $v^{(i)}$ for all $i \\in \\{0, 1, \\dots, I-1\\}$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Each term $u^{(i)} v^{(i)\\top}$ is an outer product, hence a matrix of rank at most $1$. Rank is subadditive, so $\\operatorname{rank}(A) \\le I$, and by Part 2 we need $I \\ge 3$."
                    },
                    {
                        "p": "$I = 3$ is achievable: take $u^{(i)} = e_i$, the $i$-th standard basis vector of $\\mathbb{R}^3$, and $v^{(i)\\top}$ the $i$-th row of $A$. Then $e_i v^{(i)\\top}$ is the matrix that is zero everywhere except row $i$, and summing the three rebuilds $A$."
                    },
                    {
                        "tex": "u^{(0)} = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix},\\ v^{(0)} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\\\ -1 \\end{bmatrix}; \\quad u^{(1)} = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\end{bmatrix},\\ v^{(1)} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 1 \\end{bmatrix}; \\quad u^{(2)} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\end{bmatrix},\\ v^{(2)} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 0 \\\\ 0 \\end{bmatrix}."
                    },
                    {
                        "result": "$I = 3$, with the $u^{(i)}, v^{(i)}$ above (the decomposition is not unique — the SVD gives another valid choice with the same $I$)."
                    }
                ]
            },
            {
                "id": "2.5",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that for any matrix $A$, the smallest $I$ for which a decomposition $A = \\sum_{i=0}^{I-1} u^{(i)} v^{(i)\\top}$ exists is exactly $\\operatorname{rank}(A)$."
                    }
                ],
                "answer": [
                    {
                        "p": "Two inequalities."
                    },
                    {
                        "p": "$I \\ge \\operatorname{rank}(A)$. Every column of $u v^\\top$ is a multiple of $u$, so $\\operatorname{rank}(uv^\\top) \\le 1$. Rank is subadditive, $\\operatorname{rank}(M + N) \\le \\operatorname{rank}(M) + \\operatorname{rank}(N)$, because the column space of $M + N$ is contained in the sum of the two column spaces. Applying this $I - 1$ times gives $\\operatorname{rank}(A) \\le I$."
                    },
                    {
                        "p": "$I \\le \\operatorname{rank}(A)$. Let $r = \\operatorname{rank}(A)$ and let $u^{(0)}, \\dots, u^{(r-1)}$ be a basis of the column space $\\mathcal{C}(A)$. Every column $a_j$ of $A$ lies in $\\mathcal{C}(A)$, so it has a unique expansion $a_j = \\sum_{i} c_{ij} u^{(i)}$. Collecting the coefficients into vectors $v^{(i)}$ with $v^{(i)}_j = c_{ij}$ gives"
                    },
                    {
                        "tex": "A = \\begin{bmatrix} a_0 & \\cdots & a_{n-1} \\end{bmatrix} = \\sum_{i=0}^{r-1} u^{(i)} v^{(i)\\top},"
                    },
                    {
                        "p": "a decomposition with $I = r$ terms. Both bounds together give minimum $I = \\operatorname{rank}(A)$."
                    }
                ]
            },
            {
                "id": "2.6",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Let $A \\in \\mathbb{R}^{m \\times n}$ have rank $r$. Storing $A$ densely costs $mn$ numbers; storing the $r$ outer-product factors costs $r(m + n)$ numbers."
                    },
                    {
                        "p": "Determine exactly when the factored form is cheaper, and evaluate the condition for a $4096 \\times 4096$ weight matrix with $r = 8$ (the setting a LoRA adapter targets)."
                    }
                ],
                "answer": [
                    {
                        "p": "The factored form stores $r$ vectors of length $m$ and $r$ of length $n$, so it is cheaper exactly when"
                    },
                    {
                        "tex": "r(m + n) < mn \\quad \\Longleftrightarrow \\quad r < \\frac{mn}{m + n}."
                    },
                    {
                        "p": "For $m = n$ this simplifies to $r < m/2$: a square matrix pays off as soon as its rank is below half its dimension."
                    },
                    {
                        "p": "For $m = n = 4096$ and $r = 8$: dense storage is $4096^2 = 16{,}777{,}216$ numbers, factored storage is $8 \\cdot 8192 = 65{,}536$ numbers, a $256\\times$ reduction. The threshold $mn/(m+n) = 2048$ is far above $8$, which is why low-rank adapters are so cheap, and also why they can only express updates that genuinely live in a low-dimensional subspace."
                    }
                ]
            },
            {
                "id": "2.7",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Let $B \\in \\mathbb{R}^{4 \\times 5}$ with $\\operatorname{rank}(B) = 2$, and let $A$ be the matrix from this problem. Which statement about $\\operatorname{rank}(AB)$ is correct?"
                    },
                    {
                        "choices": [
                            "A. $\\operatorname{rank}(AB) = 3$, because $A$ has full row rank.",
                            "B. $\\operatorname{rank}(AB) = 5$, because $AB \\in \\mathbb{R}^{3 \\times 5}$.",
                            "C. $\\operatorname{rank}(AB) \\le 2$.",
                            "D. $\\operatorname{rank}(AB) = \\operatorname{rank}(A) + \\operatorname{rank}(B) = 5$.",
                            "E. There is not enough information to bound $\\operatorname{rank}(AB)$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Rank is submultiplicative under products:"
                    },
                    {
                        "tex": "\\operatorname{rank}(AB) \\le \\min\\big( \\operatorname{rank}(A), \\operatorname{rank}(B) \\big) = \\min(3, 2) = 2."
                    },
                    {
                        "p": "The reason is that the columns of $AB$ are $A$ applied to the columns of $B$, so $\\mathcal{C}(AB) \\subseteq A\\,\\mathcal{C}(B)$, whose dimension cannot exceed $\\dim \\mathcal{C}(B) = 2$."
                    },
                    {
                        "p": "A is wrong because full row rank in $A$ cannot manufacture rank that $B$ does not have. B and D confuse rank with matrix shape — rank never exceeds $\\min(m, n)$, and ranks do not add under multiplication. This bound is why stacking two low-rank layers with no nonlinearity between them buys you nothing."
                    },
                    {
                        "result": "C. $\\operatorname{rank}(AB) \\le 2$."
                    }
                ]
            },
            {
                "id": "2.8",
                "kind": "coding",
                "requirement": "Do not use np.linalg, do not use the @ operator or .T, and do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "A = np.array([[0, 0, 1, -1], [0, 0, 0, 1], [1, 2, 0, 0]], dtype=float)",
                                "x = np.array([1.0, 2.0, 3.0, 4.0])"
                            ]
                        }
                    },
                    {
                        "p": "Write one line of code that computes the matrix-vector product $Ax$ and names it $\\texttt{y}$."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "y = (A * x).sum(axis=1)"
                            ]
                        }
                    },
                    {
                        "p": "Broadcasting does the work. $\\texttt{x}$ has shape $(4,)$ and $\\texttt{A}$ has shape $(3, 4)$, so NumPy stretches $\\texttt{x}$ across the three rows, giving an elementwise product whose entry $(i, j)$ is $A_{ij} x_j$. Summing along $\\texttt{axis=1}$ collapses the $j$ index, which is precisely $y_i = \\sum_j A_{ij} x_j$."
                    },
                    {
                        "p": "For the given values, $y = (3 - 4,\\ 4,\\ 1 + 4)^\\top = (-1, 4, 5)^\\top$. Note this trick costs $mn$ memory for the intermediate product, so it is a constraint-satisfying answer rather than the way you would write production code — there, $\\texttt{A @ x}$ calls BLAS and allocates nothing."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-eigen-spectral",
        "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "title": "Eigenvalues, Eigenvectors, and the Spectral Theorem",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Diagonalize a small symmetric matrix by hand, prove its eigenvectors are orthogonal, and derive how fast power iteration converges."
        ],
        "setup": [
            {
                "p": "Throughout, let"
            },
            {
                "tex": "S = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix} \\in \\mathbb{R}^{2 \\times 2}."
            }
        ],
        "parts": [
            {
                "id": "3.1",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Compute the eigenvalues of $S$. Let $\\lambda_{\\max}$ and $\\lambda_{\\min}$ denote the larger and smaller one. What is the value of $\\lambda_{\\max} + 2\\lambda_{\\min}$?"
                    },
                    {
                        "choices": [
                            "A. 6.",
                            "B. 8.",
                            "C. 10.",
                            "D. 12.",
                            "E. 14."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Solve the characteristic equation $\\det(S - \\lambda I) = 0$:"
                    },
                    {
                        "tex": "\\det \\begin{bmatrix} 3 - \\lambda & 1 \\\\ 1 & 3 - \\lambda \\end{bmatrix} = (3-\\lambda)^2 - 1 = \\lambda^2 - 6\\lambda + 8 = (\\lambda - 4)(\\lambda - 2) = 0."
                    },
                    {
                        "p": "So $\\lambda_{\\max} = 4$ and $\\lambda_{\\min} = 2$, giving $\\lambda_{\\max} + 2\\lambda_{\\min} = 4 + 4 = 8$."
                    },
                    {
                        "result": "B. 8."
                    }
                ]
            },
            {
                "id": "3.2",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute unit eigenvectors $q_1$ and $q_2$ associated with $\\lambda_{\\max}$ and $\\lambda_{\\min}$."
                    }
                ],
                "answer": [
                    {
                        "p": "For $\\lambda = 4$, solve $(S - 4I)q = 0$:"
                    },
                    {
                        "tex": "\\begin{bmatrix} -1 & 1 \\\\ 1 & -1 \\end{bmatrix} \\begin{bmatrix} q_{1} \\\\ q_{2} \\end{bmatrix} = 0 \\ \\Longrightarrow \\ q_1 = q_2."
                    },
                    {
                        "p": "So the eigenspace is spanned by $(1,1)^\\top$; normalizing gives $q_1 = \\frac{1}{\\sqrt{2}}(1, 1)^\\top$."
                    },
                    {
                        "p": "For $\\lambda = 2$, $(S - 2I)q = 0$ reads $q_1 + q_2 = 0$, spanned by $(1,-1)^\\top$, so $q_2 = \\frac{1}{\\sqrt{2}}(1, -1)^\\top$."
                    },
                    {
                        "p": "Check: $S(1,1)^\\top = (4,4)^\\top = 4(1,1)^\\top$ and $S(1,-1)^\\top = (2,-2)^\\top = 2(1,-1)^\\top$. Notice $q_1^\\top q_2 = \\frac{1}{2}(1 - 1) = 0$ — the orthogonality proved in Part 5."
                    }
                ]
            },
            {
                "id": "3.3",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "For a general $2 \\times 2$ matrix $M$ with eigenvalues $\\lambda_1, \\lambda_2$, prove that"
                    },
                    {
                        "tex": "\\operatorname{tr}(M) = \\lambda_1 + \\lambda_2, \\qquad \\det(M) = \\lambda_1 \\lambda_2,"
                    },
                    {
                        "p": "and verify both for $S$."
                    }
                ],
                "answer": [
                    {
                        "p": "Write $M = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$. Expanding the characteristic polynomial,"
                    },
                    {
                        "tex": "\\det(M - \\lambda I) = (a - \\lambda)(d - \\lambda) - bc = \\lambda^2 - (a + d)\\lambda + (ad - bc)."
                    },
                    {
                        "p": "The same polynomial factors over its roots as $(\\lambda - \\lambda_1)(\\lambda - \\lambda_2) = \\lambda^2 - (\\lambda_1 + \\lambda_2)\\lambda + \\lambda_1\\lambda_2$. Matching coefficients of $\\lambda^1$ and $\\lambda^0$ gives $\\lambda_1 + \\lambda_2 = a + d = \\operatorname{tr}(M)$ and $\\lambda_1 \\lambda_2 = ad - bc = \\det(M)$."
                    },
                    {
                        "p": "For $S$: $\\operatorname{tr}(S) = 3 + 3 = 6 = 4 + 2$ and $\\det(S) = 9 - 1 = 8 = 4 \\cdot 2$. These two identities are the fastest sanity check on any hand-computed eigenvalues, and they generalize to $n \\times n$."
                    }
                ]
            },
            {
                "id": "3.4",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Write the spectral decomposition $S = Q \\Lambda Q^\\top$ explicitly, where $Q$ is orthonormal and $\\Lambda$ is diagonal with entries sorted in decreasing order."
                    }
                ],
                "answer": [
                    {
                        "p": "Stack the unit eigenvectors from Part 2 as columns, largest eigenvalue first:"
                    },
                    {
                        "tex": "Q = \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}, \\qquad \\Lambda = \\begin{bmatrix} 4 & 0 \\\\ 0 & 2 \\end{bmatrix}."
                    },
                    {
                        "p": "Verify $Q^\\top Q = I$ (the columns are unit length and orthogonal), and"
                    },
                    {
                        "tex": "Q\\Lambda Q^\\top = \\frac{1}{2}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}\\begin{bmatrix} 4 & 0 \\\\ 0 & 2 \\end{bmatrix}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix} = \\frac{1}{2}\\begin{bmatrix} 6 & 2 \\\\ 2 & 6 \\end{bmatrix} = S."
                    },
                    {
                        "p": "Read geometrically: $Q^\\top$ rotates into the eigenbasis, $\\Lambda$ stretches each axis independently, $Q$ rotates back."
                    }
                ]
            },
            {
                "id": "3.5",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $M$ be a real symmetric matrix and let $q_i, q_j$ be eigenvectors with eigenvalues $\\lambda_i \\ne \\lambda_j$. Prove that $q_i^\\top q_j = 0$."
                    }
                ],
                "answer": [
                    {
                        "p": "Compute the scalar $q_i^\\top M q_j$ two ways. Using $Mq_j = \\lambda_j q_j$:"
                    },
                    {
                        "tex": "q_i^\\top M q_j = \\lambda_j\\, q_i^\\top q_j."
                    },
                    {
                        "p": "Using symmetry $M = M^\\top$ and $Mq_i = \\lambda_i q_i$:"
                    },
                    {
                        "tex": "q_i^\\top M q_j = (M^\\top q_i)^\\top q_j = (M q_i)^\\top q_j = \\lambda_i\\, q_i^\\top q_j."
                    },
                    {
                        "p": "Setting the two equal gives $(\\lambda_i - \\lambda_j)\\, q_i^\\top q_j = 0$. Since $\\lambda_i \\ne \\lambda_j$ the first factor is nonzero, so $q_i^\\top q_j = 0$."
                    },
                    {
                        "p": "Symmetry is doing all the work — for a non-symmetric matrix the second computation fails and eigenvectors generally are not orthogonal. Repeated eigenvalues are not a problem either: within a repeated eigenspace you may simply choose an orthonormal basis, which is how the spectral theorem gets a fully orthonormal $Q$."
                    }
                ]
            },
            {
                "id": "3.6",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Using the spectral decomposition, prove that a symmetric $M$ satisfies $x^\\top M x > 0$ for all $x \\ne 0$ (that is, $M$ is positive definite) if and only if all its eigenvalues are strictly positive. Then state whether $S$ is positive definite."
                    }
                ],
                "answer": [
                    {
                        "p": "Substitute $M = Q\\Lambda Q^\\top$ and change coordinates with $z = Q^\\top x$:"
                    },
                    {
                        "tex": "x^\\top M x = x^\\top Q \\Lambda Q^\\top x = z^\\top \\Lambda z = \\sum_{i} \\lambda_i z_i^2."
                    },
                    {
                        "p": "Because $Q$ is orthogonal, $x \\mapsto z$ is a bijection and $z = 0$ only when $x = 0$."
                    },
                    {
                        "p": "($\\Leftarrow$) If every $\\lambda_i > 0$, then $\\sum_i \\lambda_i z_i^2 > 0$ whenever some $z_i \\ne 0$, i.e. whenever $x \\ne 0$."
                    },
                    {
                        "p": "($\\Rightarrow$) If some $\\lambda_k \\le 0$, choose $x = q_k$, so $z = e_k$ and $x^\\top M x = \\lambda_k \\le 0$, contradicting positive definiteness."
                    },
                    {
                        "p": "For $S$ the eigenvalues are $4$ and $2$, both positive, so $S$ is positive definite. Concretely $x^\\top S x = 4z_1^2 + 2z_2^2$ where $z$ is $x$ written in the eigenbasis. This is exactly the condition that makes a quadratic loss bowl-shaped with a unique minimum."
                    }
                ]
            },
            {
                "id": "3.7",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Power iteration starts from a vector $x^{(0)}$ and repeats $x^{(k+1)} = \\frac{S x^{(k)}}{\\lVert S x^{(k)} \\rVert_2}$."
                    },
                    {
                        "p": "Assume $x^{(0)} = c_1 q_1 + c_2 q_2$ with $c_1 \\ne 0$. Prove that $x^{(k)}$ converges to $\\pm q_1$, and determine the rate of convergence for this particular $S$."
                    }
                ],
                "answer": [
                    {
                        "p": "Normalization only rescales, so track the unnormalized iterate $S^k x^{(0)}$. Since $S q_i = \\lambda_i q_i$, applying $S$ $k$ times gives"
                    },
                    {
                        "tex": "S^k x^{(0)} = c_1 \\lambda_1^k q_1 + c_2 \\lambda_2^k q_2 = \\lambda_1^k \\left( c_1 q_1 + c_2 \\Big(\\frac{\\lambda_2}{\\lambda_1}\\Big)^{k} q_2 \\right)."
                    },
                    {
                        "p": "Because $\\lvert \\lambda_2 / \\lambda_1 \\rvert < 1$, the second term decays geometrically and the bracket tends to $c_1 q_1$. Normalizing kills the $\\lambda_1^k$ prefactor and the magnitude of $c_1$, leaving $x^{(k)} \\to \\pm q_1$ (the sign depends on $\\operatorname{sign}(c_1)$, and flips each step if $\\lambda_1 < 0$)."
                    },
                    {
                        "p": "The error in the $q_2$ direction shrinks by the factor"
                    },
                    {
                        "tex": "\\left\\lvert \\frac{\\lambda_2}{\\lambda_1} \\right\\rvert^{k} = \\left( \\frac{2}{4} \\right)^{k} = 2^{-k},"
                    },
                    {
                        "p": "so each iteration halves the component orthogonal to $q_1$ — roughly one extra correct bit per step. Two consequences worth remembering: convergence is slow when the top two eigenvalues are close ($\\lambda_2/\\lambda_1 \\to 1$), and the method fails outright if $c_1 = 0$, which is why implementations start from a random vector (an exactly-zero component has probability zero)."
                    }
                ]
            },
            {
                "id": "3.8",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Let $M$ be symmetric with eigenvalues $\\lambda_1, \\dots, \\lambda_n$ and let $c \\in \\mathbb{R}$. Which statement about $M + cI$ is correct?"
                    },
                    {
                        "choices": [
                            "A. Its eigenvalues are $c\\lambda_i$, with the same eigenvectors.",
                            "B. Its eigenvalues are $\\lambda_i + c$, with the same eigenvectors.",
                            "C. Its eigenvalues are $\\lambda_i + c$, but the eigenvectors change.",
                            "D. Its eigenvalues are unchanged, but the eigenvectors shift by $c$.",
                            "E. The eigenvalues cannot be determined from those of $M$ alone."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "If $Mq = \\lambda q$ then"
                    },
                    {
                        "tex": "(M + cI)q = Mq + cq = (\\lambda + c) q,"
                    },
                    {
                        "p": "so $q$ is still an eigenvector and its eigenvalue is shifted by $c$. Nothing rotates."
                    },
                    {
                        "p": "This is exactly the mechanism behind ridge regression: $X^\\top X + \\lambda I$ pushes every eigenvalue up by $\\lambda$, so near-zero eigenvalues (the ill-conditioned directions) become $\\lambda$ and the matrix becomes safely invertible, with condition number improving from $\\sigma_{\\max}^2/\\sigma_{\\min}^2$ to $(\\sigma_{\\max}^2 + \\lambda)/(\\sigma_{\\min}^2 + \\lambda)$."
                    },
                    {
                        "result": "B. Eigenvalues $\\lambda_i + c$, eigenvectors unchanged."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-svd-lowrank",
        "moduleId": "singular-value-decomposition",
        "title": "SVD, the Frobenius Norm, and Optimal Low-Rank Approximation",
        "difficulty": "Hard",
        "minutes": 55,
        "overview": [
            "Link the SVD of an embedding matrix to the eigenvalues of its similarity matrix, then derive the best low-rank approximation and its exact error."
        ],
        "setup": [
            {
                "p": "Let $W \\in \\mathbb{R}^{N \\times d}$ with $N > d$, and suppose every row of $W$ has unit $\\ell_2$ norm. Define the similarity matrix"
            },
            {
                "tex": "S = W W^\\top \\in \\mathbb{R}^{N \\times N}."
            },
            {
                "p": "Let the (thin) singular value decomposition of $W$ be $W = U \\Sigma V^\\top$, where $U \\in \\mathbb{R}^{N \\times d}$ has orthonormal columns, $V \\in \\mathbb{R}^{d \\times d}$ is orthogonal, and $\\Sigma = \\operatorname{diag}(\\sigma_0, \\dots, \\sigma_{d-1})$ with $\\sigma_0 \\ge \\sigma_1 \\ge \\dots \\ge \\sigma_{d-1} \\ge 0$."
            }
        ],
        "parts": [
            {
                "id": "4.1",
                "kind": "derivation",
                "requirement": "Reasoning is required. Coding is not needed.",
                "prompt": [
                    {
                        "p": "Express $S$ in terms of $U$ and $\\Sigma$, and state the eigenvalues of $S$."
                    }
                ],
                "answer": [
                    {
                        "p": "Substitute the SVD and use $V^\\top V = I$:"
                    },
                    {
                        "tex": "S = W W^\\top = U \\Sigma V^\\top \\big( U \\Sigma V^\\top \\big)^\\top = U \\Sigma V^\\top V \\Sigma^\\top U^\\top = U \\Sigma^2 U^\\top."
                    },
                    {
                        "p": "Since $U$ has orthonormal columns and $\\Sigma^2$ is diagonal with decreasing entries, this *is* a spectral decomposition of $S$ restricted to the column space of $U$. The nonzero eigenvalues of $S$ are $\\sigma_i^2$ for $i = 0, \\dots, d-1$, with eigenvectors the columns of $U$; the remaining $N - d$ eigenvalues are $0$."
                    },
                    {
                        "result": "$S = U\\Sigma^2 U^\\top$; eigenvalues $\\sigma_0^2 \\ge \\dots \\ge \\sigma_{d-1}^2$, then $N - d$ zeros."
                    }
                ]
            },
            {
                "id": "4.2",
                "kind": "derivation",
                "requirement": "Mathematical reasoning is required. Coding is not allowed.",
                "prompt": [
                    {
                        "p": "Is $S$ invertible? Justify your answer."
                    }
                ],
                "answer": [
                    {
                        "p": "No. Rank is submultiplicative, so"
                    },
                    {
                        "tex": "\\operatorname{rank}(S) = \\operatorname{rank}(WW^\\top) \\le \\operatorname{rank}(W) \\le \\min(N, d) = d < N."
                    },
                    {
                        "p": "An $N \\times N$ matrix of rank strictly less than $N$ is singular. Equivalently, from Part 1 the matrix has at least $N - d$ zero eigenvalues, and $\\det(S) = \\prod_i \\lambda_i = 0$."
                    },
                    {
                        "p": "Concretely, the null space is nonempty: any $z$ orthogonal to all $d$ columns of $U$ (such a $z$ exists because $d < N$) satisfies $Sz = U\\Sigma^2 U^\\top z = 0$. Intuitively, $N$ tokens described by only $d = 100$ numbers each cannot have $N$ independent similarity profiles."
                    }
                ]
            },
            {
                "id": "4.3",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Because every row of $W$ is a unit vector, what is $\\operatorname{tr}(S)$, and what does that tell you about $\\sum_i \\sigma_i^2$?"
                    }
                ],
                "answer": [
                    {
                        "p": "Entry $S_{ii}$ is the inner product of row $i$ of $W$ with itself, which is $\\lVert \\hat{v}^{(i)} \\rVert_2^2 = 1$. So the diagonal is all ones and"
                    },
                    {
                        "tex": "\\operatorname{tr}(S) = N."
                    },
                    {
                        "p": "The trace also equals the sum of the eigenvalues, which by Part 1 are the $\\sigma_i^2$ (plus zeros), so"
                    },
                    {
                        "tex": "\\sum_{i=0}^{d-1} \\sigma_i^2 = N."
                    },
                    {
                        "p": "This is a useful invariant: the total \"energy\" is fixed by the number of tokens, so the question is never how much energy there is but how unevenly it is spread across the $d$ directions. A steeply decaying spectrum is exactly what makes truncation cheap."
                    }
                ]
            },
            {
                "id": "4.4",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "The Frobenius norm of a matrix $M$ is $\\lVert M \\rVert_F = \\sqrt{\\sum_{i}\\sum_{j} M_{ij}^2}$."
                    },
                    {
                        "p": "Mathematically express $\\lVert S \\rVert_F$ in terms of the singular values of $W$."
                    }
                ],
                "answer": [
                    {
                        "p": "Start from the identity $\\lVert M \\rVert_F^2 = \\operatorname{tr}(M^\\top M)$, which holds because $(M^\\top M)_{jj} = \\sum_i M_{ij}^2$ and the trace sums those column sums."
                    },
                    {
                        "p": "$S$ is symmetric, so $\\lVert S \\rVert_F^2 = \\operatorname{tr}(S^2)$. Using $S = U\\Sigma^2 U^\\top$ and $U^\\top U = I$,"
                    },
                    {
                        "tex": "S^2 = U\\Sigma^2 U^\\top U \\Sigma^2 U^\\top = U \\Sigma^4 U^\\top,"
                    },
                    {
                        "p": "and by the cyclic property of the trace, $\\operatorname{tr}(U\\Sigma^4 U^\\top) = \\operatorname{tr}(\\Sigma^4 U^\\top U) = \\operatorname{tr}(\\Sigma^4)$. Therefore"
                    },
                    {
                        "tex": "\\lVert S \\rVert_F = \\sqrt{\\sum_{i=0}^{d-1} \\sigma_i^4}."
                    },
                    {
                        "p": "The general statement is that the Frobenius norm of any matrix is the $\\ell_2$ norm of its singular values; here $S$ has singular values $\\sigma_i^2$, so squaring them again produces the fourth powers."
                    }
                ]
            },
            {
                "id": "4.5",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "We want to approximate $S$ using only $rN$ numbers, where $r \\ll d$. Let $W_r \\in \\mathbb{R}^{N \\times r}$ be built from $W$, and set $S_r = W_r W_r^\\top$."
                    },
                    {
                        "p": "For each given $r$, construct $W_r$ so that the relative squared Frobenius error"
                    },
                    {
                        "tex": "\\frac{\\lVert S - S_r \\rVert_F^2}{\\lVert S \\rVert_F^2}"
                    },
                    {
                        "p": "is minimized, and give that minimum value in terms of the singular values."
                    }
                ],
                "answer": [
                    {
                        "p": "Keep the $r$ largest singular directions. Let $U_r \\in \\mathbb{R}^{N \\times r}$ be the first $r$ columns of $U$, $\\Sigma_r = \\operatorname{diag}(\\sigma_0, \\dots, \\sigma_{r-1})$, and $V_r$ the first $r$ columns of $V$. Take"
                    },
                    {
                        "tex": "W_r = U_r \\Sigma_r V_r^\\top \\quad \\text{(or simply } W_r = U_r \\Sigma_r \\text{)}, \\qquad S_r = W_r W_r^\\top = U_r \\Sigma_r^2 U_r^\\top."
                    },
                    {
                        "p": "Both choices give the same $S_r$, since $V_r^\\top V_r = I_r$."
                    },
                    {
                        "p": "Then $S - S_r = \\sum_{i \\ge r} \\sigma_i^2 u_i u_i^\\top$, a sum of orthogonal rank-one terms, so by the computation in Part 4,"
                    },
                    {
                        "tex": "\\frac{\\lVert S - S_r \\rVert_F^2}{\\lVert S \\rVert_F^2} = \\frac{\\sum_{i=r}^{d-1} \\sigma_i^4}{\\sum_{i=0}^{d-1} \\sigma_i^4}."
                    },
                    {
                        "p": "Optimality is the Eckart-Young-Mirsky theorem: among all matrices of rank at most $r$, the truncated SVD minimizes the Frobenius error. No other rank-$r$ construction — not random projection, not picking $r$ coordinates — can do better."
                    }
                ]
            },
            {
                "id": "4.6",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Suppose $N = 50{,}000$ tokens and $d = 100$. Which storage claim is correct for keeping $r = 10$?"
                    },
                    {
                        "choices": [
                            "A. $S$ needs $2.5 \\times 10^9$ numbers; $W_{10}$ needs $5 \\times 10^5$, a saving of about $5000\\times$.",
                            "B. $S$ needs $5 \\times 10^6$ numbers; $W_{10}$ needs $5 \\times 10^5$, a saving of about $10\\times$.",
                            "C. $S$ needs $2.5 \\times 10^9$ numbers; $W_{10}$ needs $10^3$, a saving of about $2.5 \\times 10^6 \\times$.",
                            "D. Storage is unchanged, because $S_{10}$ is still an $N \\times N$ matrix.",
                            "E. $W_{10}$ needs more storage than $S$ because it also requires $U$, $\\Sigma$, and $V$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Dense $S$ has $N^2 = (5 \\times 10^4)^2 = 2.5 \\times 10^9$ entries. The factor $W_{10}$ has $Nr = 5 \\times 10^4 \\times 10 = 5 \\times 10^5$ entries, and $S_{10} = W_{10}W_{10}^\\top$ is never formed — you keep the factor and multiply on demand. The ratio is $2.5\\times10^9 / 5\\times10^5 = 5000$."
                    },
                    {
                        "p": "D is the trap: $S_{10}$ has the *shape* $N \\times N$ but rank $10$, and you store the factor, not the product. This is the same reasoning that lets a recommender keep user and item embeddings instead of a full user-by-item matrix."
                    },
                    {
                        "result": "A."
                    }
                ]
            },
            {
                "id": "4.7",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "In Part 5 the error is expressed with fourth powers $\\sigma_i^4$, while a low-rank approximation of $W$ itself would give an error in $\\sigma_i^2$."
                    },
                    {
                        "p": "Explain what that difference means in practice for how many components you must keep."
                    }
                ],
                "answer": [
                    {
                        "p": "Squaring exaggerates the gap between large and small singular values. If $\\sigma_1/\\sigma_0 = 0.5$, then in the $W$ error budget the second direction carries $(0.5)^2 = 25\\%$ of the leading term's weight, but in the $S$ budget it carries $(0.5)^4 \\approx 6\\%$."
                    },
                    {
                        "p": "So the spectrum of $S$ decays faster than that of $W$, and for the same relative Frobenius error you need *fewer* components to approximate $S$ than to approximate $W$. Similarity structure is more compressible than the embeddings that generate it."
                    },
                    {
                        "p": "The caveat is that Frobenius error weights all $N^2$ entries equally, so a small relative error can still hide large errors on the pairs you care about — typically the few near-duplicates with similarity close to $1$. If the downstream task is nearest-neighbor retrieval, validate on retrieval accuracy, not on $\\lVert S - S_r \\rVert_F$."
                    }
                ]
            },
            {
                "id": "4.8",
                "kind": "coding",
                "requirement": "You may use np.linalg.svd. Do not use any loop over the entries of S.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "W = rng.normal(size=(500, 100))",
                                "W = W / np.sqrt((W ** 2).sum(axis=1, keepdims=True))"
                            ]
                        }
                    },
                    {
                        "p": "Write code that computes, for every $r \\in \\{1, 2, \\dots, 100\\}$, the relative squared Frobenius metric of Part 5, storing the results in an array $\\texttt{errs}$ of length $100$."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "U, s, Vt = np.linalg.svd(W, full_matrices=False)",
                                "energy = s ** 4                      # sigma_i^4, the per-direction weight for S",
                                "tail = energy[::-1].cumsum()[::-1]   # tail[r] = sum_{i >= r} sigma_i^4",
                                "errs = np.append(tail[1:], 0.0) / energy.sum()"
                            ]
                        }
                    },
                    {
                        "p": "The reversed cumulative sum turns the tail sums of Part 5 into one vectorized pass instead of $100$ separate sums. $\\texttt{tail[r]}$ is $\\sum_{i \\ge r} \\sigma_i^4$, and the error for keeping $r$ components is the tail starting at index $r$ — hence the shift by one and the explicit $0$ for $r = 100$, where nothing is discarded."
                    },
                    {
                        "p": "Plotting $\\texttt{errs}$ against $r$ gives the curve the official paper asks for. For i.i.d. Gaussian rows like these the spectrum is nearly flat (the Marchenko-Pastur regime), so the curve falls close to linearly and truncation buys little — real embeddings have a steeply decaying spectrum and the curve drops sharply in the first few components. Comparing the two is the fastest way to see whether your data actually has low-rank structure."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-matrix-calculus-gradients",
        "moduleId": "backpropagation-mechanics",
        "title": "Matrix Calculus: Derivatives, Gradients, and Hessians",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Differentiate tanh and the sigmoid, derive the gradient and Hessian of the mean squared error, then implement that gradient with no loops and no np.linalg."
        ],
        "setup": [
            {
                "p": "Unless stated otherwise, $X \\in \\mathbb{R}^{N \\times d}$ is a data matrix whose $n$-th row is $X[n] \\in \\mathbb{R}^d$, $y \\in \\mathbb{R}^N$ is a label vector, and $\\theta \\in \\mathbb{R}^d$ is a parameter vector. Define the mean squared error"
            },
            {
                "tex": "L(\\theta) = \\frac{1}{N} \\sum_{n=0}^{N-1} \\big( y[n] - \\theta^\\top X[n] \\big)^2."
            },
            {
                "p": "We use the convention that $\\nabla_\\theta L$ is a column vector in $\\mathbb{R}^d$ with $(\\nabla_\\theta L)_j = \\partial L / \\partial \\theta_j$."
            }
        ],
        "parts": [
            {
                "id": "5.1",
                "kind": "derivation",
                "requirement": "This is a math task. Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute the following derivative:"
                    },
                    {
                        "tex": "\\frac{d \\tanh x}{dx}, \\qquad \\text{where} \\qquad \\tanh x = \\frac{e^x - e^{-x}}{e^x + e^{-x}}."
                    }
                ],
                "answer": [
                    {
                        "p": "Apply the quotient rule with $u = e^x - e^{-x}$ and $v = e^x + e^{-x}$. Note $u' = e^x + e^{-x} = v$ and $v' = e^x - e^{-x} = u$, so"
                    },
                    {
                        "tex": "\\frac{d\\tanh x}{dx} = \\frac{u'v - uv'}{v^2} = \\frac{v^2 - u^2}{v^2} = 1 - \\left( \\frac{u}{v} \\right)^2 = 1 - \\tanh^2 x."
                    },
                    {
                        "p": "An equivalent form comes from expanding $v^2 - u^2 = (e^x + e^{-x})^2 - (e^x - e^{-x})^2 = 4$, giving"
                    },
                    {
                        "tex": "\\frac{d \\tanh x}{dx} = \\frac{4}{(e^x + e^{-x})^2} = \\operatorname{sech}^2 x."
                    },
                    {
                        "p": "The form $1 - \\tanh^2 x$ is the one implementations use: during backpropagation the forward activation $a = \\tanh x$ is already cached, so the gradient costs one multiply and one subtract, with no new exponentials. The derivative is at most $1$ (at $x = 0$) and decays to $0$ for large $\\lvert x \\rvert$ — the saturation that makes deep $\\tanh$ stacks hard to train."
                    },
                    {
                        "result": "$\\dfrac{d \\tanh x}{dx} = 1 - \\tanh^2 x$."
                    }
                ]
            },
            {
                "id": "5.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $\\sigma(x) = \\dfrac{1}{1 + e^{-x}}$ be the logistic sigmoid. Prove that"
                    },
                    {
                        "tex": "\\sigma'(x) = \\sigma(x)\\big(1 - \\sigma(x)\\big),"
                    },
                    {
                        "p": "and determine the maximum value of $\\sigma'$."
                    }
                ],
                "answer": [
                    {
                        "p": "Write $\\sigma(x) = (1 + e^{-x})^{-1}$ and differentiate with the chain rule:"
                    },
                    {
                        "tex": "\\sigma'(x) = -(1 + e^{-x})^{-2} \\cdot \\frac{d}{dx}\\big(1 + e^{-x}\\big) = \\frac{e^{-x}}{(1 + e^{-x})^2}."
                    },
                    {
                        "p": "Now split the fraction, noting $1 - \\sigma(x) = \\dfrac{e^{-x}}{1 + e^{-x}}$:"
                    },
                    {
                        "tex": "\\sigma'(x) = \\frac{1}{1 + e^{-x}} \\cdot \\frac{e^{-x}}{1 + e^{-x}} = \\sigma(x)\\big(1 - \\sigma(x)\\big)."
                    },
                    {
                        "p": "Maximum: let $p = \\sigma(x) \\in (0, 1)$. The function $p(1-p)$ is a downward parabola peaking at $p = 1/2$, where it equals $1/4$. Since $\\sigma(0) = 1/2$, the maximum derivative is"
                    },
                    {
                        "tex": "\\max_x \\sigma'(x) = \\tfrac{1}{4} \\quad \\text{attained at } x = 0."
                    },
                    {
                        "p": "That $1/4$ ceiling is the arithmetic behind vanishing gradients: a chain of $L$ sigmoid layers multiplies at most $(1/4)^L$ into the gradient, so ten layers already attenuate by $10^{-6}$ before the weights are even considered."
                    }
                ]
            },
            {
                "id": "5.3",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Prove the identity $\\tanh x = 2\\sigma(2x) - 1$, and use it together with Part 2 to re-derive $\\frac{d}{dx}\\tanh x$."
                    }
                ],
                "answer": [
                    {
                        "p": "Start from the right-hand side and clear the exponentials:"
                    },
                    {
                        "tex": "2\\sigma(2x) - 1 = \\frac{2}{1 + e^{-2x}} - 1 = \\frac{2 - (1 + e^{-2x})}{1 + e^{-2x}} = \\frac{1 - e^{-2x}}{1 + e^{-2x}}."
                    },
                    {
                        "p": "Multiply numerator and denominator by $e^{x}$:"
                    },
                    {
                        "tex": "\\frac{1 - e^{-2x}}{1 + e^{-2x}} \\cdot \\frac{e^x}{e^x} = \\frac{e^x - e^{-x}}{e^x + e^{-x}} = \\tanh x."
                    },
                    {
                        "p": "Differentiating and applying the chain rule with Part 2:"
                    },
                    {
                        "tex": "\\frac{d}{dx}\\big(2\\sigma(2x) - 1\\big) = 4\\sigma(2x)\\big(1 - \\sigma(2x)\\big)."
                    },
                    {
                        "p": "Substituting $\\sigma(2x) = \\frac{1 + \\tanh x}{2}$ gives $4 \\cdot \\frac{1 + \\tanh x}{2}\\cdot\\frac{1 - \\tanh x}{2} = 1 - \\tanh^2 x$, matching Part 1."
                    },
                    {
                        "p": "Practical reading: $\\tanh$ is a rescaled sigmoid, so it is zero-centered where sigmoid is not, and its maximum slope is $1$ rather than $1/4$. Both facts make $\\tanh$ the better default of the two, though ReLU beats both for depth."
                    }
                ]
            },
            {
                "id": "5.4",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Compute $\\nabla_\\theta L(\\theta)$ for the mean squared error defined above. Express the answer both as a sum over $n$ and in matrix form."
                    }
                ],
                "answer": [
                    {
                        "p": "Work one coordinate at a time. Write $r_n = y[n] - \\theta^\\top X[n]$, so $L = \\frac{1}{N}\\sum_n r_n^2$. Since $\\theta^\\top X[n] = \\sum_k \\theta_k X_{nk}$,"
                    },
                    {
                        "tex": "\\frac{\\partial r_n}{\\partial \\theta_j} = -X_{nj}."
                    },
                    {
                        "p": "By the chain rule,"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial \\theta_j} = \\frac{1}{N}\\sum_{n=0}^{N-1} 2 r_n \\frac{\\partial r_n}{\\partial \\theta_j} = -\\frac{2}{N} \\sum_{n=0}^{N-1} \\big( y[n] - \\theta^\\top X[n] \\big) X_{nj}."
                    },
                    {
                        "p": "Collecting the $d$ coordinates into a vector:"
                    },
                    {
                        "tex": "\\nabla_\\theta L = -\\frac{2}{N} \\sum_{n=0}^{N-1} \\big( y[n] - \\theta^\\top X[n] \\big) X[n] = -\\frac{2}{N} X^\\top (y - X\\theta)."
                    },
                    {
                        "p": "Sanity checks worth doing every time: the shapes work out as $(d \\times N)(N \\times 1) = d \\times 1$, matching $\\theta$; and setting the gradient to zero recovers the normal equations $X^\\top X \\theta = X^\\top y$. The residual $y - X\\theta$ is orthogonal to every column of $X$ at the optimum, which is the geometric statement of least squares."
                    }
                ]
            },
            {
                "id": "5.5",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $A \\in \\mathbb{R}^{d \\times d}$ be symmetric and let $b \\in \\mathbb{R}^d$. Prove that"
                    },
                    {
                        "tex": "\\nabla_\\theta \\big( \\theta^\\top A \\theta \\big) = 2A\\theta, \\qquad \\nabla_\\theta \\big( b^\\top \\theta \\big) = b."
                    },
                    {
                        "p": "State where symmetry of $A$ is used."
                    }
                ],
                "answer": [
                    {
                        "p": "Expand in coordinates: $\\theta^\\top A \\theta = \\sum_k \\sum_l A_{kl}\\theta_k \\theta_l$. Differentiating with respect to $\\theta_j$, the terms that survive are those with $k = j$ or $l = j$:"
                    },
                    {
                        "tex": "\\frac{\\partial}{\\partial \\theta_j} \\sum_{k,l} A_{kl}\\theta_k\\theta_l = \\sum_{l} A_{jl}\\theta_l + \\sum_{k} A_{kj}\\theta_k = (A\\theta)_j + (A^\\top \\theta)_j."
                    },
                    {
                        "p": "(The $k = l = j$ term $A_{jj}\\theta_j^2$ contributes $2A_{jj}\\theta_j$, which is counted once by each sum, so the formula is uniform.) Hence in general $\\nabla_\\theta(\\theta^\\top A \\theta) = (A + A^\\top)\\theta$, and **symmetry** collapses this to $2A\\theta$."
                    },
                    {
                        "p": "For the linear form, $b^\\top \\theta = \\sum_k b_k \\theta_k$, so $\\partial/\\partial\\theta_j = b_j$, i.e. $\\nabla_\\theta(b^\\top\\theta) = b$."
                    },
                    {
                        "p": "These two rules plus the chain rule cover most gradients in the syllabus. For instance, expanding $\\lVert y - X\\theta \\rVert_2^2 = y^\\top y - 2 y^\\top X \\theta + \\theta^\\top (X^\\top X) \\theta$ and applying them term by term reproduces Part 4 in one line, since $X^\\top X$ is symmetric."
                    }
                ]
            },
            {
                "id": "5.6",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute the Hessian $\\nabla^2_\\theta L$ of the mean squared error, and prove that it is positive semidefinite. What does that tell you about $L$?"
                    }
                ],
                "answer": [
                    {
                        "p": "Differentiate the gradient from Part 4 once more. Writing $\\nabla_\\theta L = \\frac{2}{N}\\big(X^\\top X \\theta - X^\\top y\\big)$, the second term is constant in $\\theta$ and the first is linear, so"
                    },
                    {
                        "tex": "\\nabla^2_\\theta L = \\frac{2}{N} X^\\top X."
                    },
                    {
                        "p": "Positive semidefiniteness: for any $z \\in \\mathbb{R}^d$,"
                    },
                    {
                        "tex": "z^\\top \\left( \\frac{2}{N} X^\\top X \\right) z = \\frac{2}{N} (Xz)^\\top (Xz) = \\frac{2}{N}\\lVert Xz \\rVert_2^2 \\ \\ge \\ 0."
                    },
                    {
                        "p": "A function with a PSD Hessian everywhere is convex, so $L$ has no local minima that are not global — gradient descent cannot get trapped. The Hessian is *strictly* positive definite exactly when $Xz = 0$ only for $z = 0$, i.e. when $X$ has full column rank; otherwise there is a flat direction and infinitely many optimal $\\theta$, which is precisely the case ridge regularization fixes."
                    },
                    {
                        "p": "The Hessian is also constant, which is why the condition number $\\kappa(X^\\top X)$ alone determines the convergence rate of gradient descent here."
                    }
                ]
            },
            {
                "id": "5.7",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Let $f : \\mathbb{R}^d \\to \\mathbb{R}^m$ and let $J$ be its Jacobian, $J_{ij} = \\partial f_i / \\partial x_j$. Let $g : \\mathbb{R}^m \\to \\mathbb{R}$ with gradient $\\nabla g \\in \\mathbb{R}^m$. Which expression gives $\\nabla_x\\, g(f(x))$ with the correct shape?"
                    },
                    {
                        "choices": [
                            "A. $J \\nabla g$, of shape $m \\times 1$.",
                            "B. $J^\\top \\nabla g$, of shape $d \\times 1$.",
                            "C. $\\nabla g^\\top J$, of shape $d \\times d$.",
                            "D. $J^\\top J \\nabla g$, of shape $d \\times 1$.",
                            "E. $\\nabla g \\, J^\\top$, of shape $m \\times 1$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "The vector chain rule reads $\\nabla_x (g \\circ f) = J^\\top \\nabla g$. Checking shapes: $J$ is $m \\times d$, so $J^\\top$ is $d \\times m$, and $J^\\top \\nabla g$ is $(d \\times m)(m \\times 1) = d \\times 1$ — the same shape as $x$, as any gradient must be."
                    },
                    {
                        "p": "Option A has the right factors in the wrong order and produces the wrong shape. The transpose is not decoration: it is exactly what backpropagation implements. A framework never builds $J$ and transposes it; it implements the vector-Jacobian product $v \\mapsto J^\\top v$ directly, which is why reverse-mode autodiff costs about the same as the forward pass regardless of $d$."
                    },
                    {
                        "result": "B. $J^\\top \\nabla g$, of shape $d \\times 1$."
                    }
                ]
            },
            {
                "id": "5.8",
                "kind": "coding",
                "requirement": "This is a coding task. You are not allowed to (1) import any additional libraries; (2) use autograd in PyTorch; (3) use any method in np.linalg, including @ and .T; (4) use any loop. You will receive 0 points if you violate any of these rules.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np"
                            ]
                        }
                    },
                    {
                        "p": "Write a function called $\\texttt{my\\_fun\\_derivative}$:"
                    },
                    {
                        "olist": [
                            "Inputs: NumPy array $\\texttt{X}$ with shape $(N, d)$; NumPy array $\\texttt{y}$ with shape $(N,)$; NumPy array $\\texttt{theta}$ with shape $(d,)$.",
                            "Output: $\\nabla_\\theta \\frac{1}{N}\\sum_{n=0}^{N-1}\\big(y[n] - \\theta^\\top X[n]\\big)^2$, a NumPy array with shape $(d,)$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "def my_fun_derivative(X, y, theta):",
                                "    N = X.shape[0]",
                                "    residual = y - (X * theta).sum(axis=1)      # shape (N,)",
                                "    return -2.0 * (X * residual[:, None]).sum(axis=0) / N"
                            ]
                        }
                    },
                    {
                        "p": "This is the formula from Part 4, $\\nabla_\\theta L = -\\frac{2}{N}\\sum_n (y[n] - \\theta^\\top X[n])\\,X[n]$, written with broadcasting instead of matrix products."
                    },
                    {
                        "olist": [
                            "$\\texttt{(X * theta).sum(axis=1)}$ broadcasts $\\texttt{theta}$ of shape $(d,)$ across the $N$ rows and contracts the feature axis, giving the predictions $\\theta^\\top X[n]$ without $\\texttt{@}$.",
                            "$\\texttt{residual[:, None]}$ reshapes $(N,)$ to $(N, 1)$ so the scalar residual multiplies its whole row. Reshaping with $\\texttt{None}$ is not $\\texttt{.T}$ and not $\\texttt{np.linalg}$, so it satisfies the constraints.",
                            "$\\texttt{.sum(axis=0)}$ contracts the sample axis, leaving shape $(d,)$ as required."
                        ]
                    },
                    {
                        "p": "The sign is the part most people lose points on: the residual is $y - X\\theta$, and the inner derivative contributes a $-1$, so the gradient is negative-signed. If you drop it, gradient descent will ascend the loss. A cheap check is finite differences: $\\big(L(\\theta + \\varepsilon e_j) - L(\\theta - \\varepsilon e_j)\\big)/(2\\varepsilon)$ should match coordinate $j$ to about $10^{-6}$ with $\\varepsilon = 10^{-5}$."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-chain-rule-activations",
        "moduleId": "calculus-gradients",
        "title": "The Chain Rule, Softmax, and Cross-Entropy",
        "difficulty": "Medium",
        "minutes": 50,
        "overview": [
            "Derive the softmax Jacobian, show that softmax with cross-entropy collapses to predicted minus actual, and write a softmax that cannot overflow."
        ],
        "setup": [
            {
                "p": "Let $z \\in \\mathbb{R}^C$ be a vector of logits for $C$ classes. The softmax function produces"
            },
            {
                "tex": "p_i = \\operatorname{softmax}(z)_i = \\frac{e^{z_i}}{\\sum_{k=0}^{C-1} e^{z_k}}, \\qquad i = 0, \\dots, C-1."
            },
            {
                "p": "Let $y \\in \\{0,1\\}^C$ be a one-hot label vector with $y_c = 1$ for the true class $c$. The cross-entropy loss is"
            },
            {
                "tex": "L = -\\sum_{i=0}^{C-1} y_i \\log p_i = -\\log p_c."
            }
        ],
        "parts": [
            {
                "id": "6.1",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Show that $p$ is a valid probability distribution: $p_i > 0$ for all $i$ and $\\sum_i p_i = 1$. Then prove the shift-invariance property"
                    },
                    {
                        "tex": "\\operatorname{softmax}(z + c\\mathbf{1}) = \\operatorname{softmax}(z) \\quad \\text{for any } c \\in \\mathbb{R}."
                    }
                ],
                "answer": [
                    {
                        "p": "Positivity is immediate: $e^{z_i} > 0$ for every real $z_i$, and the denominator is a sum of positive terms. Normalization is by construction,"
                    },
                    {
                        "tex": "\\sum_{i} p_i = \\frac{\\sum_i e^{z_i}}{\\sum_k e^{z_k}} = 1."
                    },
                    {
                        "p": "For shift-invariance, add $c$ to every logit:"
                    },
                    {
                        "tex": "\\frac{e^{z_i + c}}{\\sum_k e^{z_k + c}} = \\frac{e^{c} e^{z_i}}{e^{c}\\sum_k e^{z_k}} = \\frac{e^{z_i}}{\\sum_k e^{z_k}} = p_i."
                    },
                    {
                        "p": "Two consequences. Mathematically, softmax is not injective — the logits are identifiable only up to a constant shift, so a $C$-class model has $C - 1$ effective degrees of freedom per example. Numerically, you are free to subtract $\\max_k z_k$ before exponentiating, which is what Part 7 exploits."
                    }
                ]
            },
            {
                "id": "6.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Compute the Jacobian of the softmax, that is, $\\dfrac{\\partial p_i}{\\partial z_j}$ for all $i, j$."
                    }
                ],
                "answer": [
                    {
                        "p": "Write $Z = \\sum_k e^{z_k}$, so $p_i = e^{z_i} / Z$ and $\\partial Z / \\partial z_j = e^{z_j}$. Apply the quotient rule:"
                    },
                    {
                        "tex": "\\frac{\\partial p_i}{\\partial z_j} = \\frac{\\frac{\\partial e^{z_i}}{\\partial z_j} \\cdot Z - e^{z_i} \\cdot e^{z_j}}{Z^2}."
                    },
                    {
                        "p": "Case $i = j$: the first term is $e^{z_i} Z$, giving"
                    },
                    {
                        "tex": "\\frac{\\partial p_i}{\\partial z_i} = \\frac{e^{z_i}}{Z} - \\frac{e^{z_i}e^{z_i}}{Z^2} = p_i - p_i^2 = p_i(1 - p_i)."
                    },
                    {
                        "p": "Case $i \\ne j$: the first term vanishes, giving"
                    },
                    {
                        "tex": "\\frac{\\partial p_i}{\\partial z_j} = -\\frac{e^{z_i}e^{z_j}}{Z^2} = -p_i p_j."
                    },
                    {
                        "p": "Both cases combine into the compact form"
                    },
                    {
                        "tex": "\\frac{\\partial p_i}{\\partial z_j} = p_i\\big(\\delta_{ij} - p_j\\big), \\qquad \\delta_{ij} = \\begin{cases} 1 & i = j \\\\ 0 & i \\ne j\\end{cases},"
                    },
                    {
                        "p": "or in matrix form $J = \\operatorname{diag}(p) - pp^\\top$, which is symmetric and positive semidefinite. Note $C = 1$ recovers Problem 5, Part 2: $p(1-p)$ is the sigmoid derivative, because sigmoid is the two-class softmax."
                    }
                ]
            },
            {
                "id": "6.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Using Part 2, prove that the gradient of the cross-entropy loss with respect to the logits is"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial z_j} = p_j - y_j, \\qquad \\text{i.e.} \\qquad \\nabla_z L = p - y."
                    }
                ],
                "answer": [
                    {
                        "p": "Start from $L = -\\sum_i y_i \\log p_i$ and apply the chain rule through every $p_i$:"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial z_j} = -\\sum_{i} \\frac{y_i}{p_i} \\frac{\\partial p_i}{\\partial z_j} = -\\sum_i \\frac{y_i}{p_i} \\, p_i(\\delta_{ij} - p_j)."
                    },
                    {
                        "p": "The $p_i$ cancels, which is the key simplification:"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial z_j} = -\\sum_i y_i (\\delta_{ij} - p_j) = -y_j + p_j \\sum_i y_i."
                    },
                    {
                        "p": "Because $y$ is one-hot, $\\sum_i y_i = 1$, leaving"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial z_j} = p_j - y_j."
                    },
                    {
                        "p": "So the gradient is simply \"predicted minus actual\". Everything the softmax Jacobian contributed cancelled against the $1/p_i$ from the logarithm — the two functions are designed for each other. This is why frameworks fuse them into one operator ($\\texttt{cross\\_entropy}$ in PyTorch takes raw logits, not probabilities): the fused backward pass is a single subtraction, and it never divides by a small $p_i$."
                    }
                ]
            },
            {
                "id": "6.4",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Suppose instead you implement the model as softmax followed by mean squared error, $L_{\\text{MSE}} = \\lVert p - y \\rVert_2^2$."
                    },
                    {
                        "p": "Explain why this trains much more slowly than cross-entropy when the model is confidently wrong."
                    }
                ],
                "answer": [
                    {
                        "p": "With MSE the chain rule keeps the softmax Jacobian instead of cancelling it:"
                    },
                    {
                        "tex": "\\nabla_z L_{\\text{MSE}} = J^\\top \\cdot 2(p - y) = 2\\big(\\operatorname{diag}(p) - pp^\\top\\big)(p - y)."
                    },
                    {
                        "p": "Now consider being confidently wrong: the true class is $c$ but $p_c \\approx 0$. The factor multiplying the error in that coordinate is roughly $p_c(1 - p_c) \\approx 0$, so"
                    },
                    {
                        "tex": "\\frac{\\partial L_{\\text{MSE}}}{\\partial z_c} \\approx 0 \\quad \\text{even though the prediction is as wrong as possible.}"
                    },
                    {
                        "p": "Cross-entropy has gradient $p_c - 1 \\approx -1$ in the same situation: a full-strength correction signal. Equivalently, $L = -\\log p_c$ diverges as $p_c \\to 0$, so the loss itself punishes confident errors without bound, whereas MSE saturates at a finite value."
                    },
                    {
                        "p": "The general lesson is to match the loss to the output nonlinearity. Cross-entropy is the negative log-likelihood of a categorical distribution, and its gradient is well behaved precisely because the $\\log$ inverts the $\\exp$ inside softmax."
                    }
                ]
            },
            {
                "id": "6.5",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "The ReLU activation is $\\operatorname{ReLU}(x) = \\max(0, x)$."
                    },
                    {
                        "p": "Give its derivative where it exists, explain what happens at $x = 0$, and state what implementations do there."
                    }
                ],
                "answer": [
                    {
                        "p": "For $x \\ne 0$ the function is locally linear, so"
                    },
                    {
                        "tex": "\\operatorname{ReLU}'(x) = \\begin{cases} 1 & x > 0 \\\\ 0 & x < 0. \\end{cases}"
                    },
                    {
                        "p": "At $x = 0$ the one-sided derivatives disagree, the limit from the right is $1$ and from the left is $0$, so the derivative does not exist. ReLU is continuous but not differentiable at the origin."
                    },
                    {
                        "p": "It is still convex, so it has a *subdifferential* there: any value in $[0, 1]$ is a valid subgradient, and gradient descent using any of them still converges. Implementations simply pick one — PyTorch and TensorFlow both return $0$ at exactly $x = 0$."
                    },
                    {
                        "p": "In practice the choice never matters, because hitting $x = 0$ exactly has probability zero with floating-point inputs. What does matter is that the derivative is exactly $1$ on the positive side: unlike sigmoid's $1/4$ ceiling from Problem 5, Part 2, ReLU does not attenuate the gradient as it flows back, which is the main reason it made very deep networks trainable. The cost is the \"dying ReLU\" failure mode — a unit stuck at $x < 0$ for all inputs receives zero gradient forever."
                    }
                ]
            },
            {
                "id": "6.6",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "A network computes $L = g(f(w))$ where $f$ and $g$ are scalar functions. At the current $w$: $f(w) = 3$, $f'(w) = -2$, $g'(3) = 0.5$. What is $\\dfrac{dL}{dw}$?"
                    },
                    {
                        "choices": [
                            "A. $-1$.",
                            "B. $-4$.",
                            "C. $1.5$.",
                            "D. $-2.5$.",
                            "E. $0.25$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "The chain rule multiplies the outer derivative, evaluated at the inner value, by the inner derivative:"
                    },
                    {
                        "tex": "\\frac{dL}{dw} = g'\\big(f(w)\\big) \\cdot f'(w) = g'(3) \\cdot (-2) = 0.5 \\times (-2) = -1."
                    },
                    {
                        "p": "The trap is evaluating $g'$ at $w$ instead of at $f(w) = 3$. This is exactly why a backward pass needs the forward activations cached — the outer derivative can only be evaluated once you know what the inner function produced."
                    },
                    {
                        "result": "A. $-1$."
                    }
                ]
            },
            {
                "id": "6.7",
                "kind": "coding",
                "requirement": "Do not use scipy or any loop. Your implementation must not overflow.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "z = np.array([1000.0, 1001.0, 1002.0])"
                            ]
                        }
                    },
                    {
                        "p": "Explain what $\\texttt{np.exp(z) / np.exp(z).sum()}$ produces for this input, then write a numerically stable softmax and report the result."
                    }
                ],
                "answer": [
                    {
                        "p": "The naive expression overflows. A double-precision float tops out near $1.8 \\times 10^{308}$, and $e^{1000} \\approx 10^{434}$, so every $\\texttt{np.exp(z)}$ entry becomes $\\texttt{inf}$. The division is then $\\texttt{inf/inf}$, which evaluates to $\\texttt{nan}$. You get $\\texttt{[nan, nan, nan]}$ plus an overflow warning, and the $\\texttt{nan}$ silently poisons every downstream gradient."
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "def softmax(z):",
                                "    shifted = z - z.max()          # largest entry becomes 0",
                                "    e = np.exp(shifted)",
                                "    return e / e.sum()"
                            ]
                        }
                    },
                    {
                        "p": "Correctness follows from the shift-invariance proved in Part 1: subtracting the constant $\\max_k z_k$ leaves the output unchanged. Numerically it is now safe, because the largest exponent is $e^0 = 1$ and every other is in $(0, 1]$, so nothing overflows. Underflow is harmless: a term that rounds to $0$ was negligible anyway."
                    },
                    {
                        "p": "For the given $z$ the shifted logits are $(-2, -1, 0)$, so"
                    },
                    {
                        "tex": "p = \\frac{(e^{-2},\\, e^{-1},\\, 1)}{e^{-2} + e^{-1} + 1} \\approx (0.0900,\\ 0.2447,\\ 0.6652)."
                    },
                    {
                        "p": "Only the *differences* between logits matter — the shared magnitude of $1000$ is irrelevant, exactly as Part 1 predicts."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-probability-bayes",
        "moduleId": "probability-foundations",
        "title": "Bayes' Rule, Conditional Independence, and Naive Bayes",
        "difficulty": "Easy",
        "minutes": 45,
        "overview": [
            "Apply Bayes' rule to a screening test, then build a Naive Bayes classifier and count what its independence assumption buys you."
        ],
        "setup": [
            {
                "p": "A screening test for a disease $D$ has the following properties:"
            },
            {
                "list": [
                    "the prevalence in the population is $P(D) = 0.01$;",
                    "the sensitivity (true positive rate) is $P(+ \\mid D) = 0.99$;",
                    "the false positive rate is $P(+ \\mid \\lnot D) = 0.05$."
                ]
            }
        ],
        "parts": [
            {
                "id": "7.1",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "A randomly chosen person tests positive. What is $P(D \\mid +)$?"
                    },
                    {
                        "choices": [
                            "A. $\\tfrac{99}{100}$.",
                            "B. $\\tfrac{1}{2}$.",
                            "C. $\\tfrac{1}{3}$.",
                            "D. $\\tfrac{1}{6}$.",
                            "E. $\\tfrac{1}{20}$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "First get the marginal probability of a positive test by the law of total probability:"
                    },
                    {
                        "tex": "P(+) = P(+ \\mid D)P(D) + P(+ \\mid \\lnot D)P(\\lnot D) = 0.99(0.01) + 0.05(0.99) = 0.0099 + 0.0495 = 0.0594."
                    },
                    {
                        "p": "Then apply Bayes' rule:"
                    },
                    {
                        "tex": "P(D \\mid +) = \\frac{P(+ \\mid D) P(D)}{P(+)} = \\frac{0.0099}{0.0594} = \\frac{1}{6} \\approx 16.67\\%."
                    },
                    {
                        "result": "D. $\\tfrac{1}{6}$."
                    }
                ]
            },
            {
                "id": "7.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Derive Bayes' rule,"
                    },
                    {
                        "tex": "P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)},"
                    },
                    {
                        "p": "starting from the definition of conditional probability. State the assumption needed."
                    }
                ],
                "answer": [
                    {
                        "p": "The definition of conditional probability, valid whenever the conditioning event has positive probability, is"
                    },
                    {
                        "tex": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}."
                    },
                    {
                        "p": "Solve the second for the joint probability: $P(A \\cap B) = P(B \\mid A) P(A)$. Substituting into the first gives"
                    },
                    {
                        "tex": "P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)}."
                    },
                    {
                        "p": "The only assumptions are $P(B) > 0$ (so the left side is defined) and $P(A) > 0$ (so $P(B \\mid A)$ is defined). Everything else is bookkeeping — Bayes' rule is just the statement that the joint probability $P(A \\cap B)$ can be factored in two orders."
                    },
                    {
                        "p": "In classification language, $P(A)$ is the prior, $P(B \\mid A)$ the likelihood, $P(B)$ the evidence, and $P(A \\mid B)$ the posterior. The evidence is the same for every class, which is why classifiers can rank classes by prior $\\times$ likelihood alone and skip computing it."
                    }
                ]
            },
            {
                "id": "7.3",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "The test in Part 1 is correct 99% of the time on sick people and 95% of the time on healthy people, yet a positive result means the person is probably healthy."
                    },
                    {
                        "p": "Explain why, using a concrete population of $10{,}000$ people."
                    }
                ],
                "answer": [
                    {
                        "p": "Take $10{,}000$ people. Of these, $1\\%$, or $100$ people, have the disease and $9{,}900$ do not."
                    },
                    {
                        "list": [
                            "Among the $100$ sick, the test flags $0.99 \\times 100 = 99$ (true positives).",
                            "Among the $9{,}900$ healthy, the test flags $0.05 \\times 9{,}900 = 495$ (false positives)."
                        ]
                    },
                    {
                        "p": "So $99 + 495 = 594$ people test positive, and only $99$ of them are sick:"
                    },
                    {
                        "tex": "P(D \\mid +) = \\frac{99}{594} = \\frac{1}{6}."
                    },
                    {
                        "p": "The resolution is that the healthy group is $99$ times larger, so even a small error rate on it ($5\\%$) produces five times more positives than the sick group produces in total. A low false positive rate applied to a huge population still swamps a high true positive rate applied to a tiny one."
                    },
                    {
                        "p": "This is the base rate fallacy, and it recurs whenever a model is evaluated on a rare class: accuracy and sensitivity say nothing about precision unless you also know the prevalence. It is the same phenomenon that makes accuracy a useless metric on imbalanced data."
                    }
                ]
            },
            {
                "id": "7.4",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "The test is now applied to a high-risk clinic where the prevalence is $P(D) = 0.10$ instead of $0.01$. Recompute $P(D \\mid +)$, and comment on what changed."
                    }
                ],
                "answer": [
                    {
                        "p": "Recompute the evidence with the new prior:"
                    },
                    {
                        "tex": "P(+) = 0.99(0.10) + 0.05(0.90) = 0.099 + 0.045 = 0.144,"
                    },
                    {
                        "p": "so"
                    },
                    {
                        "tex": "P(D \\mid +) = \\frac{0.099}{0.144} = \\frac{11}{16} = 68.75\\%."
                    },
                    {
                        "p": "The test did not change at all — its sensitivity and false positive rate are fixed properties of the assay. Only the prior moved, from $1\\%$ to $10\\%$, and the posterior jumped from $16.7\\%$ to $68.75\\%$."
                    },
                    {
                        "p": "This is why screening decisions are population-specific, and the machine-learning analogue is direct: a model trained where the positive class is $10\\%$ of the data will produce badly calibrated probabilities when deployed where it is $1\\%$. Its likelihoods are still valid; its implied prior is not. Recalibrating by adjusting the decision threshold or the prior is usually cheaper than retraining."
                    }
                ]
            },
            {
                "id": "7.5",
                "kind": "derivation",
                "requirement": "Reasoning is required. Coding is not needed.",
                "prompt": [
                    {
                        "p": "A Naive Bayes classifier models $P(y \\mid x)$ for a feature vector $x = (x_0, \\dots, x_{d-1})$."
                    },
                    {
                        "p": "State the conditional independence assumption it makes, and use it plus Bayes' rule to write the decision rule for predicting the class."
                    }
                ],
                "answer": [
                    {
                        "p": "The assumption is that the features are conditionally independent **given the class**:"
                    },
                    {
                        "tex": "P(x_0, \\dots, x_{d-1} \\mid y) = \\prod_{j=0}^{d-1} P(x_j \\mid y)."
                    },
                    {
                        "p": "Combining with Bayes' rule,"
                    },
                    {
                        "tex": "P(y \\mid x) = \\frac{P(y)\\, P(x \\mid y)}{P(x)} = \\frac{P(y) \\prod_{j} P(x_j \\mid y)}{P(x)}."
                    },
                    {
                        "p": "The evidence $P(x)$ does not depend on $y$, so it can be dropped when comparing classes, giving the decision rule"
                    },
                    {
                        "tex": "\\hat{y} = \\arg\\max_{y} \\ P(y) \\prod_{j=0}^{d-1} P(x_j \\mid y) = \\arg\\max_{y} \\left[ \\log P(y) + \\sum_{j=0}^{d-1} \\log P(x_j \\mid y) \\right]."
                    },
                    {
                        "p": "Note carefully what is *not* claimed: the features need not be independent marginally. In spam detection, \"free\" and \"offer\" clearly co-occur, but the model only assumes they are independent once you fix whether the message is spam. The assumption is usually false even so, and Naive Bayes still classifies well, because the $\\arg\\max$ only needs the ranking of classes to be right, not the probabilities."
                    }
                ]
            },
            {
                "id": "7.6",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Suppose there are $C$ classes and $d$ binary features."
                    },
                    {
                        "p": "Count the number of free parameters needed to specify the class-conditional distributions (a) exactly, with no independence assumption, and (b) under the Naive Bayes assumption. Evaluate both for $C = 2$ and $d = 1000$."
                    }
                ],
                "answer": [
                    {
                        "p": "(a) Exact. For each class you must specify a distribution over all $2^d$ binary feature patterns. That takes $2^d - 1$ free numbers per class (the last is fixed by normalization), so"
                    },
                    {
                        "tex": "C\\big(2^d - 1\\big) \\text{ parameters}."
                    },
                    {
                        "p": "(b) Naive Bayes. For each class and each feature you need only $P(x_j = 1 \\mid y)$, a single number, so"
                    },
                    {
                        "tex": "Cd \\text{ parameters}."
                    },
                    {
                        "p": "For $C = 2$, $d = 1000$: the exact model needs $2(2^{1000} - 1) \\approx 10^{301}$ parameters — more than the number of atoms in the observable universe, and unlearnable from any finite dataset. Naive Bayes needs $2 \\times 1000 = 2000$."
                    },
                    {
                        "p": "This is the real trade being made. The independence assumption is a bias that is almost certainly wrong, but it reduces the parameter count from exponential to linear in $d$, so the variance collapses. On small datasets that trade is usually worth it, which is why Naive Bayes remains a strong text-classification baseline."
                    }
                ]
            },
            {
                "id": "7.7",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Two practical failures of a direct implementation of the product $\\prod_j P(x_j \\mid y)$:"
                    },
                    {
                        "olist": [
                            "the product underflows to $0$ for large $d$;",
                            "a single feature value never seen with class $y$ in training makes the whole product $0$."
                        ]
                    },
                    {
                        "p": "Explain the cause of each and give the standard fix."
                    }
                ],
                "answer": [
                    {
                        "p": "Underflow. Each factor is a probability in $[0, 1]$, so a product of $d = 1000$ of them is astronomically small — with typical factors around $10^{-3}$ the product is near $10^{-3000}$, far below the smallest positive double ($\\approx 10^{-308}$). It rounds to exactly $0$ for every class, and the $\\arg\\max$ becomes an arbitrary tie."
                    },
                    {
                        "p": "The fix is to work in log space, which turns the product into a sum:"
                    },
                    {
                        "tex": "\\log P(y) + \\sum_{j=0}^{d-1} \\log P(x_j \\mid y)."
                    },
                    {
                        "p": "Logs of small probabilities are moderate negative numbers, so nothing underflows, and since $\\log$ is strictly increasing the $\\arg\\max$ is unchanged."
                    },
                    {
                        "p": "Zero counts. If the training data never pairs feature value $x_j = v$ with class $y$, the maximum-likelihood estimate is $P(x_j = v \\mid y) = 0$, and one zero factor annihilates the entire product regardless of how strongly the other $999$ features vote for $y$. In log space this is $-\\infty$, which is just as fatal."
                    },
                    {
                        "p": "The fix is Laplace (add-one) smoothing: for a feature with $V$ possible values,"
                    },
                    {
                        "tex": "\\hat{P}(x_j = v \\mid y) = \\frac{\\text{count}(x_j = v, y) + \\alpha}{\\text{count}(y) + \\alpha V}, \\qquad \\alpha > 0,"
                    },
                    {
                        "p": "which keeps every estimate strictly positive while still summing to $1$ over $v$. It is exactly the posterior mean under a Dirichlet prior, so \"smoothing\" is Bayesian reasoning applied one level up: never let a finite sample assert that something is impossible."
                    }
                ]
            },
            {
                "id": "7.8",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Let $A$ and $B$ be events and $Y$ a class label. Which statement is correct?"
                    },
                    {
                        "choices": [
                            "A. Conditional independence given $Y$ implies marginal independence.",
                            "B. Marginal independence implies conditional independence given $Y$.",
                            "C. Neither implication holds in general.",
                            "D. The two conditions are equivalent whenever $P(Y) > 0$.",
                            "E. Conditional independence given $Y$ implies $A$ and $B$ are disjoint."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Neither implication holds. Counterexamples in both directions:"
                    },
                    {
                        "p": "Conditionally independent but not marginally: let $Y$ be whether a message is spam, $A$ the word \"free\" appears, $B$ the word \"offer\" appears. Within spam these may be independent, and within non-spam too, yet marginally they are positively correlated because both are more common in spam. Conditioning removed the common cause."
                    },
                    {
                        "p": "Marginally independent but not conditionally: let $A$ and $B$ be independent fair coin flips and let $Y = A \\oplus B$ (their XOR). Marginally, knowing $A$ says nothing about $B$. But given $Y = 1$, knowing $A$ determines $B$ exactly — conditioning on a common *effect* created a dependence."
                    },
                    {
                        "p": "This second pattern is called explaining away, and it is why Naive Bayes' assumption cannot be checked by looking at marginal feature correlations."
                    },
                    {
                        "result": "C. Neither implication holds in general."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-expectation-mle",
        "moduleId": "expectations-multivariate-distributions",
        "title": "Expectation, Variance, and Maximum Likelihood",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Derive the maximum likelihood estimators for a Gaussian and a Bernoulli, show the variance estimate is biased, and connect least squares to Gaussian noise."
        ],
        "setup": [
            {
                "p": "Let $x_0, \\dots, x_{n-1}$ be i.i.d. samples from a distribution with mean $\\mu$ and variance $\\sigma^2$. Write the sample mean and the maximum-likelihood variance as"
            },
            {
                "tex": "\\bar{x} = \\frac{1}{n}\\sum_{i=0}^{n-1} x_i, \\qquad \\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum_{i=0}^{n-1}(x_i - \\bar{x})^2."
            }
        ],
        "parts": [
            {
                "id": "8.1",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "A random variable $X$ satisfies $\\mathbb{E}[X] = 3$ and $\\operatorname{Var}[X] = 4$. Let $Y = 2X - 5$. What is $\\mathbb{E}[Y] + \\operatorname{Var}[Y]$?"
                    },
                    {
                        "choices": [
                            "A. $9$.",
                            "B. $12$.",
                            "C. $17$.",
                            "D. $19$.",
                            "E. $24$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Expectation is linear, so $\\mathbb{E}[Y] = 2\\mathbb{E}[X] - 5 = 6 - 5 = 1$."
                    },
                    {
                        "p": "Variance is not linear — shifts do not change spread and scaling squares:"
                    },
                    {
                        "tex": "\\operatorname{Var}[aX + b] = a^2 \\operatorname{Var}[X] \\ \\Longrightarrow \\ \\operatorname{Var}[Y] = 2^2 \\cdot 4 = 16."
                    },
                    {
                        "p": "Therefore $\\mathbb{E}[Y] + \\operatorname{Var}[Y] = 1 + 16 = 17$. The common error is $2 \\cdot 4 = 8$, forgetting that variance carries squared units, which is also why standard deviation, not variance, is the quantity directly comparable to the data."
                    },
                    {
                        "result": "C. $17$."
                    }
                ]
            },
            {
                "id": "8.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that the sample mean is unbiased and that its variance shrinks as $1/n$:"
                    },
                    {
                        "tex": "\\mathbb{E}[\\bar{x}] = \\mu, \\qquad \\operatorname{Var}[\\bar{x}] = \\frac{\\sigma^2}{n}."
                    },
                    {
                        "p": "State where independence is used."
                    }
                ],
                "answer": [
                    {
                        "p": "Unbiasedness uses only linearity of expectation, which holds whether or not the samples are independent:"
                    },
                    {
                        "tex": "\\mathbb{E}[\\bar{x}] = \\frac{1}{n}\\sum_{i=0}^{n-1}\\mathbb{E}[x_i] = \\frac{1}{n} \\cdot n\\mu = \\mu."
                    },
                    {
                        "p": "For the variance, pull out the constant (squaring it), then use that the variance of a sum of independent variables is the sum of the variances:"
                    },
                    {
                        "tex": "\\operatorname{Var}[\\bar{x}] = \\frac{1}{n^2}\\operatorname{Var}\\left[\\sum_{i} x_i\\right] = \\frac{1}{n^2}\\sum_{i}\\operatorname{Var}[x_i] = \\frac{n\\sigma^2}{n^2} = \\frac{\\sigma^2}{n}."
                    },
                    {
                        "p": "Independence is exactly what kills the cross terms: in general $\\operatorname{Var}[\\sum_i x_i] = \\sum_i \\operatorname{Var}[x_i] + \\sum_{i \\ne j}\\operatorname{Cov}[x_i, x_j]$, and independence forces every covariance to zero."
                    },
                    {
                        "p": "The practical consequence is the $\\sqrt{n}$ rule: the standard error is $\\sigma/\\sqrt{n}$, so halving your error bar costs four times the data. A validation set of $100$ examples gives an accuracy estimate with standard error near $5\\%$ — far too coarse to separate models differing by $1\\%$. It also explains why correlated samples (augmented copies of one image, say) inflate your true uncertainty: the covariances are no longer zero."
                    }
                ]
            },
            {
                "id": "8.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Suppose $x_i \\sim \\mathcal{N}(\\mu, \\sigma^2)$ i.i.d., with density"
                    },
                    {
                        "tex": "f(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\left( -\\frac{(x - \\mu)^2}{2\\sigma^2} \\right)."
                    },
                    {
                        "p": "Derive the maximum likelihood estimators of $\\mu$ and $\\sigma^2$."
                    }
                ],
                "answer": [
                    {
                        "p": "By independence the likelihood is a product, so the log-likelihood is a sum:"
                    },
                    {
                        "tex": "\\ell(\\mu, \\sigma^2) = \\sum_{i=0}^{n-1} \\log f(x_i) = -\\frac{n}{2}\\log(2\\pi) - \\frac{n}{2}\\log \\sigma^2 - \\frac{1}{2\\sigma^2}\\sum_{i=0}^{n-1}(x_i - \\mu)^2."
                    },
                    {
                        "p": "Maximizing $\\ell$ is equivalent to maximizing the likelihood because $\\log$ is strictly increasing, and turning the product into a sum is what makes the derivatives tractable."
                    },
                    {
                        "p": "Mean. Differentiate with respect to $\\mu$ and set to zero:"
                    },
                    {
                        "tex": "\\frac{\\partial \\ell}{\\partial \\mu} = \\frac{1}{\\sigma^2}\\sum_i (x_i - \\mu) = 0 \\ \\Longrightarrow \\ \\sum_i x_i = n\\mu \\ \\Longrightarrow \\ \\hat{\\mu} = \\bar{x}."
                    },
                    {
                        "p": "The answer does not involve $\\sigma^2$, so the two estimates decouple."
                    },
                    {
                        "p": "Variance. Treat $s = \\sigma^2$ as the variable and differentiate:"
                    },
                    {
                        "tex": "\\frac{\\partial \\ell}{\\partial s} = -\\frac{n}{2s} + \\frac{1}{2s^2}\\sum_i (x_i - \\mu)^2 = 0 \\ \\Longrightarrow \\ s = \\frac{1}{n}\\sum_i (x_i - \\mu)^2."
                    },
                    {
                        "p": "Substituting $\\hat{\\mu} = \\bar{x}$ gives"
                    },
                    {
                        "tex": "\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum_{i=0}^{n-1}(x_i - \\bar{x})^2."
                    },
                    {
                        "p": "Both are maxima rather than minima: $\\ell \\to -\\infty$ as $\\mu \\to \\pm\\infty$ and as $s \\to 0^+$ or $s \\to \\infty$, and each stationary point is unique."
                    }
                ]
            },
            {
                "id": "8.4",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that the maximum likelihood variance estimator is biased, specifically that"
                    },
                    {
                        "tex": "\\mathbb{E}\\big[\\hat{\\sigma}^2_{\\text{MLE}}\\big] = \\frac{n-1}{n}\\,\\sigma^2."
                    }
                ],
                "answer": [
                    {
                        "p": "Expand around the true mean by writing $x_i - \\bar{x} = (x_i - \\mu) - (\\bar{x} - \\mu)$, and let $d_i = x_i - \\mu$, $\\bar{d} = \\bar{x} - \\mu$:"
                    },
                    {
                        "tex": "\\sum_i (x_i - \\bar{x})^2 = \\sum_i (d_i - \\bar{d})^2 = \\sum_i d_i^2 - 2\\bar{d}\\sum_i d_i + n\\bar{d}^2."
                    },
                    {
                        "p": "Since $\\sum_i d_i = n\\bar{d}$, the last two terms combine to $-n\\bar{d}^2$, giving the identity"
                    },
                    {
                        "tex": "\\sum_i (x_i - \\bar{x})^2 = \\sum_i d_i^2 - n \\bar{d}^2."
                    },
                    {
                        "p": "Now take expectations. We have $\\mathbb{E}[d_i^2] = \\operatorname{Var}[x_i] = \\sigma^2$, and by Part 2, $\\mathbb{E}[\\bar{d}^2] = \\operatorname{Var}[\\bar{x}] = \\sigma^2/n$. Therefore"
                    },
                    {
                        "tex": "\\mathbb{E}\\left[\\sum_i (x_i - \\bar{x})^2\\right] = n\\sigma^2 - n \\cdot \\frac{\\sigma^2}{n} = (n-1)\\sigma^2,"
                    },
                    {
                        "p": "and dividing by $n$ gives $\\mathbb{E}[\\hat{\\sigma}^2_{\\text{MLE}}] = \\frac{n-1}{n}\\sigma^2 < \\sigma^2$."
                    },
                    {
                        "p": "The estimator systematically underestimates the spread, and the algebra shows why: the term $-n\\bar{d}^2$ is subtracted because $\\bar{x}$ was fitted to the same data. Deviations measured from the sample mean are always smaller than deviations from the true mean, since $\\bar{x}$ is by construction the $c$ minimizing $\\sum_i (x_i - c)^2$."
                    }
                ]
            },
            {
                "id": "8.5",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Give the unbiased variance estimator, explain the $n - 1$ in terms of degrees of freedom, and state whether maximum likelihood estimators are unbiased in general."
                    }
                ],
                "answer": [
                    {
                        "p": "Rescaling the result of Part 4 by $n/(n-1)$ removes the bias:"
                    },
                    {
                        "tex": "s^2 = \\frac{1}{n-1}\\sum_{i=0}^{n-1}(x_i - \\bar{x})^2, \\qquad \\mathbb{E}[s^2] = \\sigma^2."
                    },
                    {
                        "p": "This is Bessel's correction."
                    },
                    {
                        "p": "Degrees of freedom. The $n$ residuals $x_i - \\bar{x}$ satisfy one exact linear constraint, $\\sum_i (x_i - \\bar{x}) = 0$: knowing any $n-1$ of them determines the last. They therefore span an $(n-1)$-dimensional space, and dividing by $n-1$ averages over the number of free directions. The same accounting reappears in regression, where residual variance is divided by $n - d$ after fitting $d$ coefficients."
                    },
                    {
                        "p": "In general, maximum likelihood estimators are not unbiased. This is the standard counterexample. What they are is consistent ($\\hat{\\sigma}^2 \\to \\sigma^2$ as $n \\to \\infty$, since $(n-1)/n \\to 1$) and asymptotically efficient. Bias is also not automatically bad: the biased MLE has smaller variance than $s^2$, and by the bias-variance decomposition it actually achieves lower mean squared error here. Unbiasedness is a property, not a goal."
                    }
                ]
            },
            {
                "id": "8.6",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $x_0, \\dots, x_{n-1}$ be i.i.d. $\\text{Bernoulli}(p)$, so $P(x = 1) = p$ and $P(x = 0) = 1 - p$. Derive the maximum likelihood estimator of $p$."
                    }
                ],
                "answer": [
                    {
                        "p": "The probability mass function can be written in one line as $P(x_i) = p^{x_i}(1-p)^{1-x_i}$. Let $k = \\sum_i x_i$ be the number of ones. The log-likelihood is"
                    },
                    {
                        "tex": "\\ell(p) = \\sum_{i}\\big[ x_i \\log p + (1 - x_i)\\log(1-p) \\big] = k \\log p + (n - k)\\log(1 - p)."
                    },
                    {
                        "p": "Differentiate and set to zero:"
                    },
                    {
                        "tex": "\\frac{d\\ell}{dp} = \\frac{k}{p} - \\frac{n-k}{1-p} = 0 \\ \\Longrightarrow \\ k(1-p) = (n-k)p \\ \\Longrightarrow \\ k = np,"
                    },
                    {
                        "p": "so $\\hat{p} = k/n$, the observed fraction of ones. It is a maximum because $\\ell''(p) = -k/p^2 - (n-k)/(1-p)^2 < 0$, making $\\ell$ strictly concave on $(0,1)$."
                    },
                    {
                        "p": "Two remarks. First, $\\ell(p)$ is exactly the negative of the binary cross-entropy loss — maximizing likelihood and minimizing cross-entropy are the same operation, which is Part 7 in miniature. Second, this estimator is unbiased ($\\mathbb{E}[\\hat p] = p$) but degenerate at the edges: observing $k = 0$ gives $\\hat{p} = 0$, asserting an event is impossible on finite evidence. That is precisely the zero-count pathology Laplace smoothing fixes in Naive Bayes."
                    }
                ]
            },
            {
                "id": "8.7",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Assume the regression model $y_n = \\theta^\\top X[n] + \\varepsilon_n$ with $\\varepsilon_n \\sim \\mathcal{N}(0, \\sigma^2)$ i.i.d."
                    },
                    {
                        "p": "Prove that maximizing the likelihood over $\\theta$ is equivalent to minimizing the sum of squared errors."
                    }
                ],
                "answer": [
                    {
                        "p": "Conditional on $X[n]$, the response is Gaussian with mean $\\theta^\\top X[n]$ and variance $\\sigma^2$, so"
                    },
                    {
                        "tex": "\\ell(\\theta) = \\sum_{n=0}^{N-1} \\left[ -\\frac{1}{2}\\log(2\\pi\\sigma^2) - \\frac{\\big(y_n - \\theta^\\top X[n]\\big)^2}{2\\sigma^2} \\right]."
                    },
                    {
                        "p": "The first term does not involve $\\theta$, and $1/(2\\sigma^2)$ is a positive constant, so dropping both and flipping the sign gives"
                    },
                    {
                        "tex": "\\arg\\max_\\theta\\, \\ell(\\theta) = \\arg\\min_\\theta \\sum_{n=0}^{N-1}\\big(y_n - \\theta^\\top X[n]\\big)^2."
                    },
                    {
                        "p": "Maximizing likelihood and minimizing squared error return the identical $\\hat{\\theta}$."
                    },
                    {
                        "p": "This is worth internalizing in both directions. It justifies squared error — not an arbitrary choice, but the right loss if you believe the noise is Gaussian with constant variance. And it warns you when squared error is wrong: heavy-tailed noise makes the Gaussian log-density a poor fit and the squared penalty over-reacts to outliers (Laplace noise yields $\\ell_1$/MAE instead), while non-constant variance calls for weighted least squares. Choosing a loss is choosing a noise model."
                    }
                ]
            },
            {
                "id": "8.8",
                "kind": "coding",
                "requirement": "Do not use np.var, np.std, or np.mean. Do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "x = np.array([2.0, 4.0, 4.0, 4.0, 5.0, 5.0, 7.0, 9.0])"
                            ]
                        }
                    },
                    {
                        "p": "Write code that computes both $\\hat{\\sigma}^2_{\\text{MLE}}$ and the unbiased $s^2$, naming them $\\texttt{var\\_mle}$ and $\\texttt{var\\_unbiased}$. Report both values."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "n = x.size",
                                "xbar = x.sum() / n",
                                "sq = ((x - xbar) ** 2).sum()",
                                "var_mle = sq / n",
                                "var_unbiased = sq / (n - 1)"
                            ]
                        }
                    },
                    {
                        "p": "For this data $\\sum_i x_i = 40$ and $n = 8$, so $\\bar{x} = 5$. The squared deviations are $9, 1, 1, 1, 0, 0, 4, 16$, summing to $32$. Hence"
                    },
                    {
                        "tex": "\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{32}{8} = 4, \\qquad s^2 = \\frac{32}{7} \\approx 4.571."
                    },
                    {
                        "p": "The unbiased estimate is larger by the factor $n/(n-1) = 8/7 \\approx 1.14$, exactly as Part 4 predicts. With $n = 8$ that is a $14\\%$ difference — large enough to matter; by $n = 1000$ it is $0.1\\%$ and the distinction is academic. Beware that library defaults disagree: $\\texttt{np.var}$ uses $\\texttt{ddof=0}$ (the MLE) while $\\texttt{pandas.Series.var}$ uses $\\texttt{ddof=1}$ (unbiased), so mixing the two silently changes your numbers."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-hoeffding-generalization",
        "moduleId": "generalization-bounds",
        "title": "Hoeffding's Inequality and Generalization",
        "difficulty": "Hard",
        "minutes": 50,
        "overview": [
            "Bound the gap between test error and true error, invert the bound to size a test set, then extend it with a union bound over many candidate models."
        ],
        "setup": [
            {
                "p": "Hoeffding's inequality states that if $Z_0, \\dots, Z_{n-1}$ are i.i.d. with $Z_i \\in [0, 1]$ and mean $\\mu = \\mathbb{E}[Z_i]$, then for any $\\varepsilon > 0$,"
            },
            {
                "tex": "P\\big( \\lvert \\bar{Z} - \\mu \\rvert \\ge \\varepsilon \\big) \\le 2 \\exp\\big( -2n\\varepsilon^2 \\big), \\qquad \\bar{Z} = \\frac{1}{n}\\sum_{i=0}^{n-1} Z_i."
            },
            {
                "p": "Throughout, $Z_i = \\mathbb{1}[h(x_i) \\ne y_i]$ is the $0/1$ error of a fixed classifier $h$ on a test example, so $\\bar{Z}$ is the test error $\\hat{E}(h)$ and $\\mu$ is the true error $E(h)$."
            }
        ],
        "parts": [
            {
                "id": "9.1",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "You evaluate a fixed classifier on a test set of $n = 1000$ examples held out before training. Bound the probability that the test error differs from the true error by at least $\\varepsilon = 0.05$."
                    }
                ],
                "answer": [
                    {
                        "p": "Substitute directly into Hoeffding's inequality:"
                    },
                    {
                        "tex": "P\\big( \\lvert \\hat{E} - E \\rvert \\ge 0.05 \\big) \\le 2\\exp\\big(-2 \\cdot 1000 \\cdot 0.05^2\\big) = 2\\exp(-5) \\approx 2(0.006738) \\approx 0.0135."
                    },
                    {
                        "p": "So with probability at least $98.65\\%$, the true error lies within $5$ percentage points of the measured test error. Note what makes this legitimate: $h$ was fixed before the test set was touched, so the $Z_i$ are genuinely i.i.d. and independent of $h$."
                    },
                    {
                        "p": "The bound is distribution-free — it holds for any data distribution and any classifier, requiring only boundedness. That generality is why it is loose: for a classifier with error near $0.5$ the true tail probability is closer to the Gaussian estimate of about $0.0016$, roughly eight times smaller."
                    },
                    {
                        "result": "$P(\\lvert \\hat{E} - E \\rvert \\ge 0.05) \\le 2e^{-5} \\approx 1.35\\%$."
                    }
                ]
            },
            {
                "id": "9.2",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "How large must the test set be so that, with probability at least $95\\%$, the test error is within $\\varepsilon = 0.01$ of the true error? Give the general formula and the numerical answer."
                    }
                ],
                "answer": [
                    {
                        "p": "We want the failure probability to be at most $\\delta = 0.05$, so it suffices that $2\\exp(-2n\\varepsilon^2) \\le \\delta$. Taking logarithms,"
                    },
                    {
                        "tex": "-2n\\varepsilon^2 \\le \\log\\frac{\\delta}{2} \\ \\Longrightarrow \\ n \\ge \\frac{\\log(2/\\delta)}{2\\varepsilon^2}."
                    },
                    {
                        "p": "With $\\varepsilon = 0.01$ and $\\delta = 0.05$:"
                    },
                    {
                        "tex": "n \\ge \\frac{\\log 40}{2(0.01)^2} = \\frac{3.6889}{0.0002} \\approx 18{,}444.4,"
                    },
                    {
                        "p": "so $n = 18{,}445$ examples suffice."
                    },
                    {
                        "p": "The shape of the formula is the lesson: $n$ scales as $1/\\varepsilon^2$ but only as $\\log(1/\\delta)$. Tightening the interval by $10\\times$ costs $100\\times$ the data, while raising confidence from $95\\%$ to $99\\%$ costs only a factor of $\\log(200)/\\log(40) \\approx 1.44$. Confidence is cheap; precision is expensive."
                    },
                    {
                        "result": "$n \\ge \\log(2/\\delta)/(2\\varepsilon^2) \\approx 18{,}445$."
                    }
                ]
            },
            {
                "id": "9.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Now suppose you choose the best of $M$ candidate classifiers $h_1, \\dots, h_M$ by their error on the same dataset of size $n$. Prove that"
                    },
                    {
                        "tex": "P\\left( \\max_{m} \\big\\lvert \\hat{E}(h_m) - E(h_m) \\big\\rvert \\ge \\varepsilon \\right) \\le 2M\\exp(-2n\\varepsilon^2),"
                    },
                    {
                        "p": "and convert this into a bound on $\\varepsilon$ that holds with probability at least $1 - \\delta$."
                    }
                ],
                "answer": [
                    {
                        "p": "Let $A_m$ be the event that classifier $h_m$ deviates by at least $\\varepsilon$. The maximum exceeds $\\varepsilon$ exactly when at least one $A_m$ occurs, i.e. on $\\bigcup_m A_m$. By the union bound (which requires no independence at all),"
                    },
                    {
                        "tex": "P\\left( \\bigcup_{m=1}^{M} A_m \\right) \\le \\sum_{m=1}^{M} P(A_m) \\le \\sum_{m=1}^{M} 2\\exp(-2n\\varepsilon^2) = 2M\\exp(-2n\\varepsilon^2),"
                    },
                    {
                        "p": "where the second inequality applies Hoeffding to each fixed $h_m$ separately."
                    },
                    {
                        "p": "To invert it, set the right-hand side equal to $\\delta$ and solve:"
                    },
                    {
                        "tex": "2M\\exp(-2n\\varepsilon^2) = \\delta \\ \\Longrightarrow \\ \\varepsilon = \\sqrt{ \\frac{\\log(2M/\\delta)}{2n} }."
                    },
                    {
                        "p": "So with probability at least $1 - \\delta$, simultaneously for every $m$,"
                    },
                    {
                        "tex": "E(h_m) \\le \\hat{E}(h_m) + \\sqrt{ \\frac{\\log M + \\log(2/\\delta)}{2n} }."
                    },
                    {
                        "p": "Because the bound holds for all $m$ at once, it holds in particular for whichever $h_m$ you selected, which is the point, since your selection depends on the data and is therefore not fixed in advance."
                    }
                ]
            },
            {
                "id": "9.4",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Interpret the $\\sqrt{\\log M / (2n)}$ term from Part 3 as a statement about model complexity. In particular, how does the required $n$ grow if $M$ is squared?"
                    }
                ],
                "answer": [
                    {
                        "p": "The term is the price of searching. It is the gap you must add to your measured error to account for having picked the winner of $M$ attempts, and the winner is optimistically biased — some model was lucky on this particular sample."
                    },
                    {
                        "p": "Growth is very slow: $\\varepsilon$ scales as $\\sqrt{\\log M}$, so squaring $M$ multiplies $\\log M$ by $2$ and hence $\\varepsilon$ by $\\sqrt{2} \\approx 1.41$. To hold $\\varepsilon$ fixed you need to double $n$. Going from $10^3$ to $10^6$ candidates costs the same factor of two in data."
                    },
                    {
                        "p": "Two practical readings. First, mild hyperparameter searches are nearly free statistically — twenty configurations add $\\sqrt{\\log 20/(2n)}$, negligible for large $n$. Second, the quantity that matters is the effective number of hypotheses considered, and it counts every choice made after looking at the data, including ones you never wrote down. That is why leaderboard overfitting is real even when each individual submission looks honest."
                    },
                    {
                        "p": "For infinite hypothesis classes $\\log M$ is replaced by a capacity measure such as the VC dimension, but the shape, measured error plus a complexity term shrinking like $1/\\sqrt{n}$, is unchanged, and it is the formal version of the bias-variance tradeoff."
                    }
                ]
            },
            {
                "id": "9.5",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "A student reports: \"I tuned my model against the test set until the test error stopped improving, then quoted the final test error with a Hoeffding confidence interval for $n = 10{,}000$.\""
                    },
                    {
                        "p": "Explain precisely which assumption is violated and what the student should have done."
                    }
                ],
                "answer": [
                    {
                        "p": "Hoeffding requires the classifier $h$ to be fixed independently of the sample used to evaluate it. Only then are the indicators $Z_i = \\mathbb{1}[h(x_i) \\ne y_i]$ i.i.d. with mean $E(h)$. Tuning against the test set makes $h$ a function of that very data, so $\\hat{E}(h)$ is no longer an unbiased estimate of $E(h)$. It is a minimum over many correlated evaluations, and minima are biased downward."
                    },
                    {
                        "p": "The single-hypothesis bound of Part 1 therefore does not apply. At best the student could use the union bound of Part 3 with $M$ equal to the number of distinct configurations tried, but that number is usually unknown and understated, since it must include every abandoned idea and every judgement call made after seeing a test score."
                    },
                    {
                        "p": "The correct protocol is a three-way split: train on the training set, select models and hyperparameters on a validation set, and touch the test set exactly once at the end. The validation error is then allowed to be optimistic (it paid for the search), while the test error stays an honest estimate to which Part 1 legitimately applies."
                    },
                    {
                        "p": "If the test set has already been used for selection, the only real fix is a fresh held-out sample. This is exactly why the official USAAIO problems evaluate submissions on a hidden test set contestants cannot access during the competition."
                    }
                ]
            },
            {
                "id": "9.6",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Which condition is not required for the version of Hoeffding's inequality stated above?"
                    },
                    {
                        "choices": [
                            "A. The variables are independent.",
                            "B. The variables are bounded in $[0, 1]$.",
                            "C. The variables are identically distributed with a common mean.",
                            "D. The variables are normally distributed.",
                            "E. The number of variables $n$ is finite and fixed."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "No distributional shape is assumed. That is the whole appeal. Hoeffding needs independence and boundedness, and the proof (via the moment generating function and Hoeffding's lemma) works for any distribution supported on $[0,1]$. A $0/1$ error indicator is Bernoulli, about as far from Gaussian as a variable can be, and the bound still applies."
                    },
                    {
                        "p": "Boundedness is genuinely essential: with unbounded variables the tails can be arbitrarily heavy and no sub-Gaussian bound holds. Independence is essential too, though it can be relaxed to martingale differences (Azuma-Hoeffding). For a general range $[a, b]$ the exponent becomes $-2n\\varepsilon^2/(b-a)^2$."
                    },
                    {
                        "result": "D. Normality is not required."
                    }
                ]
            },
            {
                "id": "9.7",
                "kind": "coding",
                "requirement": "Do not use any explicit Python loop over the trials.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "n, trials, p, eps = 1000, 200000, 0.3, 0.05"
                            ]
                        }
                    },
                    {
                        "p": "Empirically estimate $P(\\lvert \\bar{Z} - p \\rvert \\ge \\varepsilon)$ for $Z_i \\sim \\text{Bernoulli}(p)$, and compare it with the Hoeffding bound from Part 1."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "means = rng.binomial(n, p, size=trials) / n     # one sample mean per trial",
                                "empirical = (np.abs(means - p) >= eps).mean()",
                                "bound = 2 * np.exp(-2 * n * eps ** 2)",
                                "print(empirical, bound)"
                            ]
                        }
                    },
                    {
                        "p": "Drawing from $\\texttt{binomial(n, p)}$ returns the sum of $n$ Bernoulli variables in one call, so the $200{,}000$ trials are vectorized rather than looped."
                    },
                    {
                        "p": "The empirical frequency comes out near $0.0018$, against a bound of $2e^{-5} \\approx 0.0135$ — the bound is roughly $7\\times$ larger than the truth. That gap is expected and is not a flaw: Hoeffding is worst-case over all distributions on $[0,1]$, and the worst case is $p = 1/2$ where the variance $p(1-p)$ is maximal. Here $p = 0.3$ gives variance $0.21$, so the actual concentration is tighter."
                    },
                    {
                        "p": "Bernstein's inequality closes much of this gap by using the variance explicitly, but Hoeffding's virtue is needing nothing beyond the range. You can apply it before knowing anything about your error distribution."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-convexity-gradient-descent",
        "moduleId": "convex-optimization",
        "title": "Convexity, Gradient Descent, and Step Sizes",
        "difficulty": "Medium",
        "minutes": 50,
        "overview": [
            "Prove a convex function has no bad local minima, derive the exact step sizes that converge on a quadratic, and tie the speed to the condition number."
        ],
        "setup": [
            {
                "p": "A function $f : \\mathbb{R}^d \\to \\mathbb{R}$ is convex if for all $x, y$ and all $t \\in [0,1]$,"
            },
            {
                "tex": "f\\big(tx + (1-t)y\\big) \\le t f(x) + (1-t)f(y)."
            },
            {
                "p": "Gradient descent with a constant step size $\\eta > 0$ generates iterates"
            },
            {
                "tex": "x^{(k+1)} = x^{(k)} - \\eta \\nabla f\\big(x^{(k)}\\big)."
            }
        ],
        "parts": [
            {
                "id": "10.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that for a convex $f$, every local minimum is a global minimum."
                    }
                ],
                "answer": [
                    {
                        "p": "Let $x^\\star$ be a local minimum and suppose, for contradiction, that some $y$ satisfies $f(y) < f(x^\\star)$. Consider the segment point $z_t = t y + (1-t)x^\\star$ for $t \\in (0, 1)$. Convexity gives"
                    },
                    {
                        "tex": "f(z_t) \\le t f(y) + (1-t) f(x^\\star) = f(x^\\star) + t\\big( f(y) - f(x^\\star) \\big) < f(x^\\star),"
                    },
                    {
                        "p": "because $f(y) - f(x^\\star) < 0$ and $t > 0$."
                    },
                    {
                        "p": "But $\\lVert z_t - x^\\star \\rVert = t \\lVert y - x^\\star \\rVert \\to 0$ as $t \\to 0^+$, so $z_t$ enters every neighborhood of $x^\\star$, and each such point has strictly smaller value than $f(x^\\star)$. That contradicts local minimality, so no such $y$ exists and $x^\\star$ is global."
                    },
                    {
                        "p": "Note the proof never differentiates $f$ — convexity alone suffices. The payoff is large: for a convex loss, any solver that reaches a point it cannot locally improve has solved the problem exactly, so random restarts buy nothing. Least squares and logistic regression are convex; neural networks are not, which is why initialization and restarts matter there."
                    }
                ]
            },
            {
                "id": "10.2",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "State the first-order and second-order characterizations of convexity for a differentiable (respectively twice-differentiable) $f$, and use the second to verify that $f(x) = \\tfrac{1}{2}x^\\top A x - b^\\top x$ is convex when $A$ is symmetric positive semidefinite."
                    }
                ],
                "answer": [
                    {
                        "p": "First order. $f$ is convex if and only if for all $x, y$,"
                    },
                    {
                        "tex": "f(y) \\ge f(x) + \\nabla f(x)^\\top (y - x)."
                    },
                    {
                        "p": "Geometrically, the graph lies above every tangent plane. A useful corollary: if $\\nabla f(x^\\star) = 0$ then $f(y) \\ge f(x^\\star)$ for all $y$, giving a second proof of Part 1."
                    },
                    {
                        "p": "Second order. For twice-differentiable $f$, convexity holds if and only if the Hessian is positive semidefinite everywhere, $\\nabla^2 f(x) \\succeq 0$."
                    },
                    {
                        "p": "Verification. Using the rules from Problem 5, Part 5, $\\nabla f(x) = Ax - b$ and hence $\\nabla^2 f(x) = A$, constant in $x$. Since $A \\succeq 0$ by assumption, $f$ is convex."
                    },
                    {
                        "p": "It is strictly convex exactly when $A \\succ 0$, in which case the unique minimizer solves $Ax = b$. With $A = \\frac{2}{N}X^\\top X$ this is the least-squares Hessian of Problem 5, Part 6, so linear regression is the canonical member of this family."
                    }
                ]
            },
            {
                "id": "10.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $f(x) = \\tfrac{1}{2}x^\\top A x$ with $A$ symmetric positive definite, eigenvalues $0 < \\lambda_{\\min} \\le \\dots \\le \\lambda_{\\max}$. Prove that gradient descent with constant step size $\\eta$ converges to the minimizer $x^\\star = 0$ from every starting point if and only if"
                    },
                    {
                        "tex": "0 < \\eta < \\frac{2}{\\lambda_{\\max}}."
                    }
                ],
                "answer": [
                    {
                        "p": "The gradient is $\\nabla f(x) = Ax$, so the update is linear:"
                    },
                    {
                        "tex": "x^{(k+1)} = x^{(k)} - \\eta A x^{(k)} = (I - \\eta A)\\, x^{(k)} \\ \\Longrightarrow \\ x^{(k)} = (I - \\eta A)^k x^{(0)}."
                    },
                    {
                        "p": "Diagonalize with the spectral theorem, $A = Q\\Lambda Q^\\top$. Then $I - \\eta A = Q(I - \\eta \\Lambda)Q^\\top$, and writing $c = Q^\\top x^{(0)}$ for the start point in the eigenbasis,"
                    },
                    {
                        "tex": "\\big(Q^\\top x^{(k)}\\big)_i = (1 - \\eta\\lambda_i)^k c_i."
                    },
                    {
                        "p": "Each eigendirection evolves independently, scaled by $(1 - \\eta\\lambda_i)$ per step. Since $Q$ is orthogonal, $x^{(k)} \\to 0$ for every $x^{(0)}$ if and only if every coordinate decays, i.e. $\\lvert 1 - \\eta \\lambda_i \\rvert < 1$ for all $i$."
                    },
                    {
                        "p": "Solving that inequality: $-1 < 1 - \\eta\\lambda_i < 1$ gives $0 < \\eta\\lambda_i < 2$, so $0 < \\eta < 2/\\lambda_i$. Requiring it for every $i$ means taking the tightest constraint, which comes from the largest eigenvalue:"
                    },
                    {
                        "tex": "0 < \\eta < \\frac{2}{\\lambda_{\\max}}."
                    },
                    {
                        "p": "The boundary behavior is instructive. At $\\eta = 2/\\lambda_{\\max}$ the factor is exactly $-1$ and the iterates oscillate forever without converging; beyond it $\\lvert 1 - \\eta\\lambda_{\\max}\\rvert > 1$ and the loss diverges — the familiar explosion to $\\texttt{nan}$ from too large a learning rate."
                    }
                ]
            },
            {
                "id": "10.4",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Continuing Part 3, find the step size that minimizes the worst-case contraction factor $\\max_i \\lvert 1 - \\eta\\lambda_i \\rvert$, and give the resulting rate in terms of the condition number $\\kappa = \\lambda_{\\max}/\\lambda_{\\min}$."
                    }
                ],
                "answer": [
                    {
                        "p": "Only the extreme eigenvalues matter: as $\\eta$ grows, $\\lvert 1 - \\eta\\lambda_{\\max}\\rvert$ eventually increases while $\\lvert 1 - \\eta\\lambda_{\\min}\\rvert$ decreases. The worst case is minimized where the two are equal:"
                    },
                    {
                        "tex": "1 - \\eta\\lambda_{\\min} = \\eta\\lambda_{\\max} - 1 \\ \\Longrightarrow \\ \\eta^\\star = \\frac{2}{\\lambda_{\\min} + \\lambda_{\\max}}."
                    },
                    {
                        "p": "Substituting back gives the optimal contraction factor"
                    },
                    {
                        "tex": "\\rho = 1 - \\eta^\\star \\lambda_{\\min} = \\frac{\\lambda_{\\max} - \\lambda_{\\min}}{\\lambda_{\\max} + \\lambda_{\\min}} = \\frac{\\kappa - 1}{\\kappa + 1},"
                    },
                    {
                        "p": "so the error satisfies $\\lVert x^{(k)} \\rVert \\le \\rho^k \\lVert x^{(0)} \\rVert$ — linear convergence at rate $\\rho$."
                    },
                    {
                        "p": "Read the extremes. If $\\kappa = 1$ (a perfectly spherical bowl) then $\\rho = 0$ and gradient descent lands on the optimum in a single step. If $\\kappa = 1000$ then $\\rho = 999/1001 \\approx 0.998$, and roughly $\\kappa\\log(1/\\epsilon)$ iterations are needed — about $3450$ steps for three digits of accuracy."
                    },
                    {
                        "p": "This is the quantitative case for feature scaling, batch normalization, and preconditioners such as Adam: they all attack $\\kappa$ rather than the loss itself. Standardizing features that differ by orders of magnitude can cut $\\kappa$ by the same orders of magnitude, and no tuning of $\\eta$ alone substitutes for that."
                    }
                ]
            },
            {
                "id": "10.5",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Which of the following functions is not convex on its stated domain?"
                    },
                    {
                        "choices": [
                            "A. $f(x) = \\lVert x \\rVert_1$ on $\\mathbb{R}^d$.",
                            "B. $f(x) = e^{ax}$ on $\\mathbb{R}$, for any fixed $a$.",
                            "C. $f(x) = \\log\\big(1 + e^{-x}\\big)$ on $\\mathbb{R}$.",
                            "D. $f(x) = x^3$ on $\\mathbb{R}$.",
                            "E. $f(x) = \\max(0, x)$ on $\\mathbb{R}$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "$f(x) = x^3$ has $f''(x) = 6x$, which is negative for $x < 0$. It is concave on $(-\\infty, 0)$ and convex on $(0, \\infty)$, so it is not convex on all of $\\mathbb{R}$."
                    },
                    {
                        "p": "The others all are. A: every norm is convex, directly from the triangle inequality and homogeneity. B: $f'' = a^2 e^{ax} \\ge 0$. C: this is the logistic loss, with $f''(x) = \\sigma(x)(1-\\sigma(x)) > 0$ by Problem 5, Part 2 — precisely why logistic regression is a convex problem. E: ReLU is a pointwise maximum of two affine functions, and a maximum of convex functions is convex (though not differentiable at the kink)."
                    },
                    {
                        "result": "D. $f(x) = x^3$."
                    }
                ]
            },
            {
                "id": "10.6",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compare full-batch gradient descent with stochastic gradient descent on a dataset of $N$ examples: cost per step, quality of the search direction, and behavior near the optimum."
                    }
                ],
                "answer": [
                    {
                        "p": "Cost per step. Full-batch GD evaluates $\\nabla f = \\frac{1}{N}\\sum_n \\nabla f_n$, costing $O(N)$ gradient evaluations. SGD uses one example or a minibatch of size $B$, costing $O(B)$ — smaller by a factor of $N/B$, which for $N = 10^6, B = 32$ is over $30{,}000\\times$."
                    },
                    {
                        "p": "Direction quality. The minibatch gradient is an unbiased estimate, $\\mathbb{E}[\\nabla f_B] = \\nabla f$, but has variance; by Problem 8, Part 2 that variance scales as $1/B$. Crucially it is unbiased, so the noise averages out across steps rather than pulling toward a wrong answer."
                    },
                    {
                        "p": "Near the optimum. This is the genuine difference. Full-batch GD has $\\nabla f(x^\\star) = 0$ exactly, so with a fixed $\\eta$ in the range of Part 3 it converges and stays. SGD has $\\nabla f_n(x^\\star) \\ne 0$ for individual examples even at the optimum, so with a fixed step size it never settles — it bounces in a noise ball of radius scaling like $\\eta\\sigma$. Convergence requires decaying steps, classically $\\sum_k \\eta_k = \\infty$ with $\\sum_k \\eta_k^2 < \\infty$ (e.g. $\\eta_k \\propto 1/k$), which is the origin of learning-rate schedules."
                    },
                    {
                        "p": "In practice SGD wins overwhelmingly, because progress per unit of computation matters more than progress per step, and the gradient noise additionally helps escape saddle points in non-convex landscapes."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-linear-regression-ols",
        "moduleId": "linear-regression",
        "title": "Linear Regression: Normal Equations and Geometry",
        "difficulty": "Easy",
        "minutes": 45,
        "overview": [
            "Derive the normal equations, prove the hat matrix is an orthogonal projection, and fit a three-point dataset entirely by hand."
        ],
        "setup": [
            {
                "p": "Let $X \\in \\mathbb{R}^{N \\times d}$ and $y \\in \\mathbb{R}^N$. Ordinary least squares chooses"
            },
            {
                "tex": "\\hat{\\theta} = \\arg\\min_{\\theta \\in \\mathbb{R}^d} \\ \\lVert y - X\\theta \\rVert_2^2."
            },
            {
                "p": "For the numerical parts, use the three observations $(x, y) = (1, 2), (2, 3), (3, 5)$ and the model $y \\approx a + bx$."
            }
        ],
        "parts": [
            {
                "id": "11.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Derive the normal equations $X^\\top X \\hat{\\theta} = X^\\top y$ by setting the gradient of the objective to zero."
                    }
                ],
                "answer": [
                    {
                        "p": "Expand the objective:"
                    },
                    {
                        "tex": "\\lVert y - X\\theta \\rVert_2^2 = (y - X\\theta)^\\top (y - X\\theta) = y^\\top y - 2 y^\\top X \\theta + \\theta^\\top (X^\\top X)\\theta,"
                    },
                    {
                        "p": "using $y^\\top X\\theta = \\theta^\\top X^\\top y$ (both are scalars, so each equals its own transpose)."
                    },
                    {
                        "p": "Differentiate with the rules from Problem 5, Part 5, noting $X^\\top X$ is symmetric:"
                    },
                    {
                        "tex": "\\nabla_\\theta \\lVert y - X\\theta \\rVert_2^2 = -2X^\\top y + 2X^\\top X\\theta."
                    },
                    {
                        "p": "Setting this to zero gives the normal equations $X^\\top X \\hat{\\theta} = X^\\top y$."
                    },
                    {
                        "p": "This stationary point is a global minimum, not merely a critical point, because the Hessian $2X^\\top X$ is positive semidefinite (Problem 5, Part 6), so the objective is convex and Problem 10, Part 1 applies. When $X^\\top X$ is invertible the solution is unique, $\\hat{\\theta} = (X^\\top X)^{-1}X^\\top y$."
                    }
                ]
            },
            {
                "id": "11.2",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Prove that $X^\\top X$ is invertible if and only if $X$ has full column rank, and describe what happens to the solution set when it does not."
                    }
                ],
                "answer": [
                    {
                        "p": "The key claim is $\\mathcal{N}(X^\\top X) = \\mathcal{N}(X)$. One inclusion is trivial: $Xz = 0 \\Rightarrow X^\\top X z = 0$. For the converse, suppose $X^\\top X z = 0$; then"
                    },
                    {
                        "tex": "0 = z^\\top X^\\top X z = \\lVert Xz \\rVert_2^2 \\ \\Longrightarrow \\ Xz = 0."
                    },
                    {
                        "p": "So the null spaces coincide. Now $X^\\top X$ (which is $d \\times d$) is invertible exactly when its null space is trivial, which by the above happens exactly when $\\mathcal{N}(X) = \\{0\\}$. That is, when $X$ has full column rank $d$."
                    },
                    {
                        "p": "When rank is deficient, the normal equations remain consistent (a solution always exists, since $X^\\top y \\in \\mathcal{C}(X^\\top X)$) but the solution set is an entire affine subspace $\\hat{\\theta} + \\mathcal{N}(X)$. Every member gives identical predictions $X\\hat\\theta$ and identical residuals — the fit is unique even though the coefficients are not."
                    },
                    {
                        "p": "This happens whenever $d > N$ or when features are exactly collinear, e.g. including both \"height in cm\" and \"height in m\". Near-collinearity is worse in practice than exact collinearity: $X^\\top X$ is technically invertible but ill-conditioned, so coefficients become huge and unstable. Ridge regression fixes both cases at once by solving $(X^\\top X + \\lambda I)\\theta = X^\\top y$, invertible for any $\\lambda > 0$ by the eigenvalue shift of Problem 3, Part 8."
                    }
                ]
            },
            {
                "id": "11.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Assume $X$ has full column rank and define the hat matrix $H = X(X^\\top X)^{-1}X^\\top$, so that $\\hat{y} = Hy$. Prove that $H$ is symmetric and idempotent ($H^2 = H$), and state what these two properties mean geometrically."
                    }
                ],
                "answer": [
                    {
                        "p": "Symmetry. Using $(ABC)^\\top = C^\\top B^\\top A^\\top$ and the fact that the inverse of a symmetric matrix is symmetric:"
                    },
                    {
                        "tex": "H^\\top = \\big( X(X^\\top X)^{-1}X^\\top \\big)^\\top = X \\big((X^\\top X)^{-1}\\big)^\\top X^\\top = X(X^\\top X)^{-1}X^\\top = H."
                    },
                    {
                        "p": "Idempotence. The inner pair cancels:"
                    },
                    {
                        "tex": "H^2 = X(X^\\top X)^{-1}\\underbrace{X^\\top X (X^\\top X)^{-1}}_{= I}X^\\top = X(X^\\top X)^{-1}X^\\top = H."
                    },
                    {
                        "p": "Together, symmetric plus idempotent means $H$ is the orthogonal projection onto the column space $\\mathcal{C}(X)$. Idempotence says projecting twice equals projecting once — once you are in the subspace you stay put. Symmetry says the projection is orthogonal rather than oblique, i.e. it minimizes distance."
                    },
                    {
                        "p": "Consequences worth knowing: the eigenvalues of $H$ are all $0$ or $1$ (from $\\lambda^2 = \\lambda$), and $\\operatorname{tr}(H) = \\operatorname{rank}(H) = d$ counts the effective number of parameters. The residual maker $I - H$ is the complementary projection onto $\\mathcal{C}(X)^\\perp$, and the diagonal entries $H_{nn}$ are the leverage scores that flag influential observations."
                    }
                ]
            },
            {
                "id": "11.4",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that the residual vector $r = y - X\\hat{\\theta}$ is orthogonal to every column of $X$. Then show that when the model includes an intercept, the residuals sum to zero."
                    }
                ],
                "answer": [
                    {
                        "p": "The normal equations say $X^\\top X\\hat\\theta = X^\\top y$, which rearranges directly to"
                    },
                    {
                        "tex": "X^\\top r = X^\\top(y - X\\hat{\\theta}) = X^\\top y - X^\\top X \\hat{\\theta} = 0."
                    },
                    {
                        "p": "Each entry of $X^\\top r$ is the inner product of one column of $X$ with $r$, so every column is orthogonal to the residual: $r \\perp \\mathcal{C}(X)$."
                    },
                    {
                        "p": "This is the geometric content of least squares. $X\\hat\\theta$ is the point of $\\mathcal{C}(X)$ closest to $y$, and the shortest path from a point to a subspace is perpendicular to it. The Pythagorean identity of Problem 1, Part 5 then gives $\\lVert y \\rVert^2 = \\lVert \\hat{y} \\rVert^2 + \\lVert r \\rVert^2$."
                    },
                    {
                        "p": "Intercept. If the model has an intercept, one column of $X$ is the all-ones vector $\\mathbf{1}$, and orthogonality to that column reads"
                    },
                    {
                        "tex": "\\mathbf{1}^\\top r = \\sum_{n=0}^{N-1} r_n = 0."
                    },
                    {
                        "p": "So the residuals sum to exactly zero — a free correctness check on any implementation. Without an intercept this fails and the fitted line is forced through the origin. It also means a nonzero mean residual on the training set indicates a bug, not underfitting."
                    }
                ]
            },
            {
                "id": "11.5",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Fit $y \\approx a + bx$ by least squares to the three points $(1, 2), (2, 3), (3, 5)$. What is the value of $b$?"
                    },
                    {
                        "choices": [
                            "A. $1$.",
                            "B. $\\tfrac{4}{3}$.",
                            "C. $\\tfrac{3}{2}$.",
                            "D. $\\tfrac{5}{3}$.",
                            "E. $2$."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "For simple linear regression the normal equations reduce to"
                    },
                    {
                        "tex": "\\hat{b} = \\frac{\\sum_n (x_n - \\bar{x})(y_n - \\bar{y})}{\\sum_n (x_n - \\bar{x})^2}, \\qquad \\hat{a} = \\bar{y} - \\hat{b}\\bar{x}."
                    },
                    {
                        "p": "Here $\\bar{x} = 2$ and $\\bar{y} = 10/3$. The centered values are $x_n - \\bar{x} = (-1, 0, 1)$ and $y_n - \\bar{y} = (-4/3, -1/3, 5/3)$, so"
                    },
                    {
                        "tex": "\\sum_n (x_n - \\bar{x})(y_n - \\bar{y}) = \\tfrac{4}{3} + 0 + \\tfrac{5}{3} = 3, \\qquad \\sum_n (x_n - \\bar{x})^2 = 1 + 0 + 1 = 2."
                    },
                    {
                        "p": "Therefore $\\hat{b} = 3/2$ and $\\hat{a} = \\frac{10}{3} - \\frac{3}{2}\\cdot 2 = \\frac{1}{3}$, giving the fitted line $\\hat{y} = \\frac{1}{3} + \\frac{3}{2}x$."
                    },
                    {
                        "result": "C. $b = \\tfrac{3}{2}$."
                    }
                ]
            },
            {
                "id": "11.6",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "For the fit in Part 5, compute the three residuals, verify the properties proved in Part 4, and compute the coefficient of determination"
                    },
                    {
                        "tex": "R^2 = 1 - \\frac{\\text{RSS}}{\\text{TSS}} = 1 - \\frac{\\sum_n (y_n - \\hat{y}_n)^2}{\\sum_n (y_n - \\bar{y})^2}."
                    }
                ],
                "answer": [
                    {
                        "p": "The fitted values from $\\hat{y} = \\frac{1}{3} + \\frac{3}{2}x$ are"
                    },
                    {
                        "tex": "\\hat{y} = \\left( \\tfrac{11}{6},\\ \\tfrac{10}{3},\\ \\tfrac{29}{6} \\right), \\qquad r = y - \\hat{y} = \\left( \\tfrac{1}{6},\\ -\\tfrac{1}{3},\\ \\tfrac{1}{6} \\right)."
                    },
                    {
                        "p": "Check Part 4: the residuals sum to $\\frac{1}{6} - \\frac{2}{6} + \\frac{1}{6} = 0$, and orthogonality to the $x$ column gives $1(\\frac{1}{6}) + 2(-\\frac{1}{3}) + 3(\\frac{1}{6}) = \\frac{1}{6} - \\frac{4}{6} + \\frac{3}{6} = 0$. Both hold."
                    },
                    {
                        "p": "Now the two sums of squares:"
                    },
                    {
                        "tex": "\\text{RSS} = \\tfrac{1}{36} + \\tfrac{4}{36} + \\tfrac{1}{36} = \\tfrac{1}{6}, \\qquad \\text{TSS} = \\tfrac{16}{9} + \\tfrac{1}{9} + \\tfrac{25}{9} = \\tfrac{42}{9} = \\tfrac{14}{3}."
                    },
                    {
                        "p": "Therefore"
                    },
                    {
                        "tex": "R^2 = 1 - \\frac{1/6}{14/3} = 1 - \\frac{1}{6}\\cdot\\frac{3}{14} = 1 - \\frac{1}{28} = \\frac{27}{28} \\approx 0.964."
                    },
                    {
                        "p": "Interpretation: the line explains about $96.4\\%$ of the variance in $y$. TSS is the error of the best constant predictor $\\bar{y}$, so $R^2$ measures improvement over that baseline. Two cautions: $R^2$ never decreases when you add features, so it cannot be used for model selection (use adjusted $R^2$ or held-out error), and on a test set $R^2$ can go negative, which simply means the model is worse than predicting the mean."
                    }
                ]
            },
            {
                "id": "11.7",
                "kind": "coding",
                "requirement": "You may use np.linalg. Do not use scikit-learn and do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "x = np.array([1.0, 2.0, 3.0])",
                                "y = np.array([2.0, 3.0, 5.0])"
                            ]
                        }
                    },
                    {
                        "p": "Build the design matrix with an intercept column and solve for $\\hat{\\theta} = (a, b)$. Explain why $\\texttt{np.linalg.solve}$ on the normal equations is preferable to explicitly forming $(X^\\top X)^{-1}$, and why $\\texttt{np.linalg.lstsq}$ is better still."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "X = np.column_stack([np.ones_like(x), x])      # shape (3, 2)",
                                "theta = np.linalg.solve(X.T @ X, X.T @ y)      # -> array([0.3333, 1.5])",
                                "",
                                "# better in practice:",
                                "theta, *_ = np.linalg.lstsq(X, y, rcond=None)"
                            ]
                        }
                    },
                    {
                        "p": "Why not the explicit inverse. Computing $(X^\\top X)^{-1}$ and multiplying costs more arithmetic than a direct solve and is numerically worse: forming an inverse amplifies rounding error, which is then compounded by the subsequent multiplication. The rule of thumb is never to write $\\texttt{np.linalg.inv(A) @ b}$ when $\\texttt{np.linalg.solve(A, b)}$ will do."
                    },
                    {
                        "p": "Why lstsq is better still. Forming $X^\\top X$ squares the condition number: $\\kappa(X^\\top X) = \\kappa(X)^2$. If $X$ has condition number $10^8$, not unusual with unscaled features, then $X^\\top X$ has $10^{16}$, at the edge of double precision, and essentially all significant digits are lost. $\\texttt{lstsq}$ works on $X$ directly via QR or SVD, so it only ever sees $\\kappa(X)$. It also returns the minimum-norm solution when $X$ is rank deficient, where $\\texttt{solve}$ would fail outright with a singular-matrix error."
                    },
                    {
                        "p": "Both routes give $\\hat{\\theta} = (1/3, 3/2)$, matching the hand computation in Part 5."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-regularization-ridge-lasso",
        "moduleId": "linear-regression",
        "title": "Ridge, Lasso, and Where Sparsity Comes From",
        "difficulty": "Hard",
        "minutes": 50,
        "overview": [
            "Derive the ridge solution and read it through the SVD, then derive the soft-thresholding rule that makes Lasso coefficients exactly zero."
        ],
        "setup": [
            {
                "p": "With $X \\in \\mathbb{R}^{N \\times d}$ and $y \\in \\mathbb{R}^N$, the two regularized problems are"
            },
            {
                "tex": "\\hat{\\theta}_{\\text{ridge}} = \\arg\\min_\\theta \\ \\lVert y - X\\theta \\rVert_2^2 + \\lambda \\lVert \\theta \\rVert_2^2, \\qquad \\hat{\\theta}_{\\text{lasso}} = \\arg\\min_\\theta \\ \\tfrac{1}{2}\\lVert y - X\\theta \\rVert_2^2 + \\lambda \\lVert \\theta \\rVert_1,"
            },
            {
                "p": "with $\\lambda > 0$ in both cases."
            }
        ],
        "parts": [
            {
                "id": "12.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Derive the closed-form ridge solution, and prove that the matrix you must invert is always invertible for $\\lambda > 0$, even when $X^\\top X$ is singular."
                    }
                ],
                "answer": [
                    {
                        "p": "Differentiate the objective using the rules of Problem 5, Part 5, noting $\\nabla_\\theta \\lVert\\theta\\rVert_2^2 = 2\\theta$:"
                    },
                    {
                        "tex": "\\nabla_\\theta \\Big( \\lVert y - X\\theta \\rVert_2^2 + \\lambda\\lVert\\theta\\rVert_2^2 \\Big) = -2X^\\top y + 2X^\\top X \\theta + 2\\lambda\\theta = 0,"
                    },
                    {
                        "p": "which rearranges to $(X^\\top X + \\lambda I)\\hat{\\theta} = X^\\top y$, so"
                    },
                    {
                        "tex": "\\hat{\\theta}_{\\text{ridge}} = \\big( X^\\top X + \\lambda I \\big)^{-1} X^\\top y."
                    },
                    {
                        "p": "Invertibility. $X^\\top X$ is symmetric positive semidefinite, so its eigenvalues satisfy $\\mu_i \\ge 0$. By the eigenvalue-shift result of Problem 3, Part 8, the eigenvalues of $X^\\top X + \\lambda I$ are $\\mu_i + \\lambda \\ge \\lambda > 0$. All eigenvalues are strictly positive, so the matrix is positive definite, hence invertible."
                    },
                    {
                        "p": "Equivalently, for any $z \\ne 0$, $z^\\top(X^\\top X + \\lambda I)z = \\lVert Xz\\rVert_2^2 + \\lambda\\lVert z\\rVert_2^2 \\ge \\lambda \\lVert z \\rVert_2^2 > 0$, so no nonzero vector is in the null space. This is why ridge works when $d > N$: OLS has infinitely many solutions there, ridge has exactly one."
                    }
                ]
            },
            {
                "id": "12.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $X = U\\Sigma V^\\top$ be the thin SVD. Express the ridge fitted values $X\\hat{\\theta}_{\\text{ridge}}$ in terms of $U$, $\\Sigma$, and $y$, and compare with OLS."
                    }
                ],
                "answer": [
                    {
                        "p": "Substitute the SVD. Using $V^\\top V = I$ and $I = VV^\\top$ on the column space,"
                    },
                    {
                        "tex": "X^\\top X + \\lambda I = V\\Sigma^2 V^\\top + \\lambda V V^\\top = V\\big(\\Sigma^2 + \\lambda I\\big)V^\\top,"
                    },
                    {
                        "p": "so its inverse is $V(\\Sigma^2 + \\lambda I)^{-1}V^\\top$, and since $X^\\top y = V\\Sigma U^\\top y$,"
                    },
                    {
                        "tex": "\\hat{\\theta}_{\\text{ridge}} = V\\big(\\Sigma^2 + \\lambda I\\big)^{-1}\\Sigma\\, U^\\top y = \\sum_{i} \\frac{\\sigma_i}{\\sigma_i^2 + \\lambda}\\big(u_i^\\top y\\big) v_i."
                    },
                    {
                        "p": "Multiplying by $X = U\\Sigma V^\\top$ gives the fitted values"
                    },
                    {
                        "tex": "X\\hat{\\theta}_{\\text{ridge}} = \\sum_{i} \\frac{\\sigma_i^2}{\\sigma_i^2 + \\lambda}\\big(u_i^\\top y\\big)\\, u_i, \\qquad \\text{versus} \\qquad X\\hat{\\theta}_{\\text{OLS}} = \\sum_i \\big(u_i^\\top y\\big) u_i."
                    },
                    {
                        "p": "So ridge keeps the same directions $u_i$ but multiplies each by a shrinkage factor $\\sigma_i^2/(\\sigma_i^2 + \\lambda) \\in (0, 1)$. The shrinkage is direction-dependent and this is the whole story:"
                    },
                    {
                        "list": [
                            "Where $\\sigma_i^2 \\gg \\lambda$ the factor is near $1$ — high-variance, well-determined directions pass through nearly untouched.",
                            "Where $\\sigma_i^2 \\ll \\lambda$ the factor is near $0$ — the noisy, poorly-determined directions are crushed."
                        ]
                    },
                    {
                        "p": "OLS divides by $\\sigma_i$, so a tiny singular value produces an enormous coefficient driven entirely by noise; ridge replaces $1/\\sigma_i$ with $\\sigma_i/(\\sigma_i^2 + \\lambda)$, which stays bounded by $1/(2\\sqrt{\\lambda})$. No factor is ever exactly zero, which is precisely why ridge shrinks but never selects."
                    }
                ]
            },
            {
                "id": "12.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Assume $X$ has orthonormal columns, so $X^\\top X = I$, and let $z = X^\\top y$ be the OLS solution."
                    },
                    {
                        "p": "Derive the Lasso solution coordinate by coordinate, and show that it is exactly zero whenever $\\lvert z_j \\rvert \\le \\lambda$."
                    }
                ],
                "answer": [
                    {
                        "p": "With $X^\\top X = I$, expand the squared-error term:"
                    },
                    {
                        "tex": "\\tfrac{1}{2}\\lVert y - X\\theta\\rVert_2^2 = \\tfrac{1}{2}\\lVert y \\rVert^2 - \\theta^\\top X^\\top y + \\tfrac{1}{2}\\theta^\\top \\theta = \\text{const} + \\sum_j \\left( \\tfrac{1}{2}\\theta_j^2 - \\theta_j z_j \\right)."
                    },
                    {
                        "p": "The $\\ell_1$ penalty is also separable, so the whole objective decouples into $d$ independent scalar problems:"
                    },
                    {
                        "tex": "\\min_{\\theta_j} \\ g(\\theta_j), \\qquad g(\\theta_j) = \\tfrac{1}{2}\\theta_j^2 - \\theta_j z_j + \\lambda\\lvert\\theta_j\\rvert."
                    },
                    {
                        "p": "Case $\\theta_j > 0$: $g'(\\theta_j) = \\theta_j - z_j + \\lambda = 0$ gives $\\theta_j = z_j - \\lambda$, which is consistent with $\\theta_j > 0$ only if $z_j > \\lambda$."
                    },
                    {
                        "p": "Case $\\theta_j < 0$: $g'(\\theta_j) = \\theta_j - z_j - \\lambda = 0$ gives $\\theta_j = z_j + \\lambda$, consistent only if $z_j < -\\lambda$."
                    },
                    {
                        "p": "Case $\\theta_j = 0$: here $\\lvert\\theta_j\\rvert$ is not differentiable, so use the subdifferential $\\partial\\lvert\\theta_j\\rvert = [-1, 1]$ at $0$. Optimality requires $0 \\in \\{-z_j + \\lambda s : s \\in [-1,1]\\}$, i.e. $z_j = \\lambda s$ for some $s \\in [-1,1]$, which holds exactly when $\\lvert z_j \\rvert \\le \\lambda$."
                    },
                    {
                        "p": "Combining the three cases gives the soft-thresholding operator"
                    },
                    {
                        "tex": "\\hat{\\theta}_j = \\operatorname{sign}(z_j)\\max\\big( \\lvert z_j \\rvert - \\lambda,\\ 0 \\big)."
                    },
                    {
                        "p": "This is the proof that Lasso produces exact zeros. The kink in $\\lvert\\theta\\rvert$ at the origin means the penalty's slope does not vanish as $\\theta \\to 0$, it stays at $\\pm\\lambda$, so it can hold a coefficient pinned at zero against a data pull of up to $\\lambda$. Ridge's penalty $\\theta^2$ has derivative $2\\theta \\to 0$, which can never overcome a nonzero data term. The corresponding ridge solution here is $\\hat{\\theta}_j = z_j/(1+\\lambda)$: every coefficient shrunk by the same ratio, none of them zero."
                    }
                ]
            },
            {
                "id": "12.4",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Consider two regularized linear regression models trained on the same dataset. Model A uses $\\ell_1$-regularization; Model B uses $\\ell_2$-regularization. Both use the same regularization strength $\\lambda > 0$. Which statement is most likely true?"
                    },
                    {
                        "choices": [
                            "A. Models A and B have the same number of non-zero weights.",
                            "B. Model A has fewer non-zero weights than Model B.",
                            "C. Model B has fewer non-zero weights than Model A.",
                            "D. Neither model can produce zero weights.",
                            "E. There is no way to know which model has fewer non-zero weights."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "By Part 3, $\\ell_1$ sets a coefficient to exactly zero whenever the data signal for it is below $\\lambda$, while $\\ell_2$ shrinks every coefficient by the factor $1/(1+\\lambda)$ and produces exact zeros only in the measure-zero case $z_j = 0$. So Model A (Lasso) has fewer non-zero weights."
                    },
                    {
                        "p": "The geometric picture says the same thing. Both problems can be written as minimizing the squared error subject to a budget on $\\theta$. The $\\ell_1$ budget region is a cross-polytope with vertices on the coordinate axes, and the elliptical error contours typically first touch it at a vertex — where some coordinates are exactly zero. The $\\ell_2$ region is a smooth ball with no corners, so the contact point almost never has a zero coordinate."
                    },
                    {
                        "result": "B. Model A has fewer non-zero weights than Model B."
                    }
                ]
            },
            {
                "id": "12.5",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Explain why, before fitting either regularized model, you should (a) standardize the features and (b) leave the intercept out of the penalty."
                    }
                ],
                "answer": [
                    {
                        "p": "(a) Standardize. The penalties $\\lVert\\theta\\rVert_2^2$ and $\\lVert\\theta\\rVert_1$ treat all coefficients on one scale, but coefficients carry the inverse units of their features. Measuring a length in metres rather than millimetres multiplies its coefficient by $1000$ and thus its penalty contribution by $10^6$ for ridge. The model would then be penalized for an arbitrary choice of units, effectively regularizing large-scale features into oblivion. Standardizing each column to zero mean and unit variance makes the penalty scale-invariant and the single shared $\\lambda$ meaningful."
                    },
                    {
                        "p": "(b) Do not penalize the intercept. The intercept sets the overall level of the predictions, and shrinking it toward zero would bias predictions toward zero, which is meaningless unless zero happens to be a special value of $y$. Concretely, if you added a constant $c$ to every $y_n$, an unpenalized intercept would simply absorb it and leave the slopes unchanged; a penalized intercept would not, so the fit would depend on where you happened to put the origin."
                    },
                    {
                        "p": "The standard implementation centres $X$ and $y$, fits the penalized slopes on the centered data, and recovers $\\hat{a} = \\bar{y} - \\hat{b}^\\top \\bar{x}$ afterwards. Standardization must be fitted on the training fold only — computing means and standard deviations over the full dataset before splitting leaks test information, a point Part 14 returns to."
                    }
                ]
            },
            {
                "id": "12.6",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Ridge regression is a biased estimator, while OLS is unbiased. Explain why one would ever prefer the biased estimator."
                    }
                ],
                "answer": [
                    {
                        "p": "Because prediction error depends on bias *and* variance, and OLS can have enormous variance. Squared error decomposes as $\\text{Bias}^2 + \\text{Variance} + \\sigma^2$ (derived in Problem 14, Part 1), and minimizing it does not mean driving bias to zero."
                    },
                    {
                        "p": "Part 2 makes the trade explicit. In a direction with a tiny singular value $\\sigma_i$, the OLS coefficient is $(u_i^\\top y)/\\sigma_i$: since $u_i^\\top y$ contains noise of standard deviation $\\sigma$, that coefficient has standard deviation $\\sigma/\\sigma_i$, which blows up. Ridge multiplies it by $\\sigma_i^2/(\\sigma_i^2 + \\lambda)$, accepting a small bias in exchange for a large variance reduction in exactly the directions where the data are least informative."
                    },
                    {
                        "p": "There is a theoretical guarantee behind this: for every $X$ and $y$ there exists some $\\lambda > 0$ whose ridge estimator has strictly smaller expected squared error than OLS. The gain is largest when features are collinear or $d$ is comparable to $N$, and negligible when $N \\gg d$ with well-conditioned features. Since the optimal $\\lambda$ depends on unknown quantities, it is chosen by cross-validation."
                    }
                ]
            },
            {
                "id": "12.7",
                "kind": "coding",
                "requirement": "You may use np.linalg. Do not use scikit-learn and do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "X = rng.normal(size=(50, 200))     # d > N: OLS is underdetermined",
                                "theta_true = np.zeros(200)",
                                "theta_true[:5] = 3.0",
                                "y = X @ theta_true + rng.normal(scale=0.1, size=50)",
                                "lam = 1.0"
                            ]
                        }
                    },
                    {
                        "p": "Write code computing $\\hat{\\theta}_{\\text{ridge}}$, and explain why the $d \\times d$ formula of Part 1 is the wrong one to use here."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "# Dual form: solve the N x N system instead of the d x d one.",
                                "theta_ridge = X.T @ np.linalg.solve(X @ X.T + lam * np.eye(X.shape[0]), y)"
                            ]
                        }
                    },
                    {
                        "p": "The identity being used is"
                    },
                    {
                        "tex": "\\big(X^\\top X + \\lambda I_d\\big)^{-1}X^\\top = X^\\top\\big(XX^\\top + \\lambda I_N\\big)^{-1},"
                    },
                    {
                        "p": "which can be verified by multiplying both sides by $(X^\\top X + \\lambda I_d)$ on the left and $(XX^\\top + \\lambda I_N)$ on the right: both reduce to $X^\\top(XX^\\top + \\lambda I_N) = (X^\\top X + \\lambda I_d)X^\\top$, which is true since both equal $X^\\top X X^\\top + \\lambda X^\\top$."
                    },
                    {
                        "p": "Why it matters here: $d = 200$ and $N = 50$, so the primal form inverts a $200 \\times 200$ matrix while the dual inverts a $50 \\times 50$ one — $64\\times$ less work at cubic cost. In the regime $d \\gg N$ that gap is the difference between feasible and not, and this dual form is exactly the door to kernel ridge regression, since $XX^\\top$ is a Gram matrix of inner products that can be replaced by a kernel."
                    },
                    {
                        "p": "Running it, $\\hat{\\theta}_{\\text{ridge}}$ recovers large values on the first five coordinates and small but strictly nonzero values elsewhere — the shrink-everything behavior of Part 2. Lasso on the same data would zero out most of the $195$ irrelevant coordinates outright."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-logistic-regression-crossentropy",
        "moduleId": "logistic-regression",
        "title": "Logistic Regression, Log-Odds, and Convexity",
        "difficulty": "Medium",
        "minutes": 50,
        "overview": [
            "Derive the gradient and Hessian of logistic regression, prove the loss is convex, and show why perfectly separable data has no solution."
        ],
        "setup": [
            {
                "p": "Given $X \\in \\mathbb{R}^{N \\times d}$ and labels $y_n \\in \\{0, 1\\}$, logistic regression models"
            },
            {
                "tex": "p_n = P(y_n = 1 \\mid X[n]) = \\sigma\\big(\\theta^\\top X[n]\\big), \\qquad \\sigma(t) = \\frac{1}{1 + e^{-t}}."
            },
            {
                "p": "The negative log-likelihood (equivalently, the binary cross-entropy loss) is"
            },
            {
                "tex": "L(\\theta) = -\\sum_{n=0}^{N-1} \\Big[ y_n \\log p_n + (1 - y_n)\\log(1 - p_n) \\Big]."
            }
        ],
        "parts": [
            {
                "id": "13.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that the model is equivalent to asserting that the log-odds are linear:"
                    },
                    {
                        "tex": "\\log \\frac{p_n}{1 - p_n} = \\theta^\\top X[n]."
                    }
                ],
                "answer": [
                    {
                        "p": "Write $t = \\theta^\\top X[n]$, so $p = \\sigma(t) = 1/(1 + e^{-t})$. Then"
                    },
                    {
                        "tex": "1 - p = 1 - \\frac{1}{1 + e^{-t}} = \\frac{e^{-t}}{1 + e^{-t}},"
                    },
                    {
                        "p": "so the odds ratio is"
                    },
                    {
                        "tex": "\\frac{p}{1-p} = \\frac{1/(1 + e^{-t})}{e^{-t}/(1 + e^{-t})} = \\frac{1}{e^{-t}} = e^{t}."
                    },
                    {
                        "p": "Taking logarithms gives $\\log\\frac{p}{1-p} = t = \\theta^\\top X[n]$, as claimed. The map $p \\mapsto \\log\\frac{p}{1-p}$ is the logit, and it is exactly $\\sigma^{-1}$."
                    },
                    {
                        "p": "This is what makes coefficients interpretable: increasing feature $j$ by one unit adds $\\theta_j$ to the log-odds, i.e. multiplies the odds by $e^{\\theta_j}$, regardless of the other features. It is also the reason the model is called *linear* even though the output is manifestly nonlinear in the inputs — linearity lives on the log-odds scale."
                    }
                ]
            },
            {
                "id": "13.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Derive $\\nabla_\\theta L$ and express it in matrix form."
                    }
                ],
                "answer": [
                    {
                        "p": "Let $t_n = \\theta^\\top X[n]$ so $p_n = \\sigma(t_n)$. First simplify the per-example loss by substituting $\\log p_n = \\log\\sigma(t_n)$ and $\\log(1 - p_n)$, then differentiate through $t_n$."
                    },
                    {
                        "p": "By Problem 5, Part 2, $\\frac{\\partial p_n}{\\partial t_n} = p_n(1 - p_n)$, and $\\frac{\\partial t_n}{\\partial \\theta_j} = X_{nj}$. The derivative of the $n$-th term with respect to $p_n$ is"
                    },
                    {
                        "tex": "\\frac{\\partial}{\\partial p_n}\\Big( -y_n \\log p_n - (1-y_n)\\log(1-p_n) \\Big) = -\\frac{y_n}{p_n} + \\frac{1 - y_n}{1 - p_n}."
                    },
                    {
                        "p": "Multiply by $\\partial p_n / \\partial t_n = p_n(1-p_n)$ and watch the cancellation:"
                    },
                    {
                        "tex": "\\frac{\\partial L_n}{\\partial t_n} = \\left( -\\frac{y_n}{p_n} + \\frac{1-y_n}{1-p_n} \\right) p_n(1-p_n) = -y_n(1 - p_n) + (1 - y_n)p_n = p_n - y_n."
                    },
                    {
                        "p": "Then by the chain rule through $t_n$,"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial \\theta_j} = \\sum_{n=0}^{N-1}(p_n - y_n)X_{nj} \\qquad \\Longrightarrow \\qquad \\nabla_\\theta L = X^\\top\\big( \\sigma(X\\theta) - y \\big)."
                    },
                    {
                        "p": "This is the same \"predicted minus actual\" structure found in Problem 6, Part 3 for softmax, and for the same reason: the logarithm in the loss inverts the exponential in the link function. Note the striking similarity to the least-squares gradient $-\\frac{2}{N}X^\\top(y - X\\theta)$ — the only change is that the raw prediction $X\\theta$ is replaced by $\\sigma(X\\theta)$. Both are instances of the general exponential-family result $\\nabla L = X^\\top(\\text{prediction} - \\text{target})$."
                    }
                ]
            },
            {
                "id": "13.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Compute the Hessian $\\nabla^2_\\theta L$ and prove that $L$ is convex."
                    }
                ],
                "answer": [
                    {
                        "p": "Differentiate the gradient again. Since $\\frac{\\partial p_n}{\\partial \\theta_k} = p_n(1-p_n)X_{nk}$,"
                    },
                    {
                        "tex": "\\frac{\\partial^2 L}{\\partial\\theta_j \\partial\\theta_k} = \\sum_{n} X_{nj}\\, \\frac{\\partial p_n}{\\partial \\theta_k} = \\sum_n p_n(1 - p_n) X_{nj}X_{nk},"
                    },
                    {
                        "p": "which in matrix form is"
                    },
                    {
                        "tex": "\\nabla^2_\\theta L = X^\\top D X, \\qquad D = \\operatorname{diag}\\big( p_0(1-p_0), \\dots, p_{N-1}(1-p_{N-1}) \\big)."
                    },
                    {
                        "p": "Convexity. For any $z \\in \\mathbb{R}^d$, writing $w = Xz$,"
                    },
                    {
                        "tex": "z^\\top X^\\top D X z = w^\\top D w = \\sum_n p_n(1 - p_n)\\, w_n^2 \\ \\ge \\ 0,"
                    },
                    {
                        "p": "because each $p_n \\in (0,1)$ makes $p_n(1-p_n) > 0$. The Hessian is positive semidefinite everywhere, so by Problem 10, Part 2 the loss is convex, and by Problem 10, Part 1 any local minimum is global."
                    },
                    {
                        "p": "Two caveats. The Hessian depends on $\\theta$ through $D$ (unlike least squares, where it is constant), which is why there is no closed-form solution — setting $\\nabla L = 0$ gives $X^\\top\\sigma(X\\theta) = X^\\top y$, transcendental in $\\theta$. And $L$ is strictly convex only if $X$ has full column rank; otherwise there are flat directions, which is one route to the non-existence problem in Part 4."
                    }
                ]
            },
            {
                "id": "13.4",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Call the data linearly separable if there exists $\\theta_0$ with $\\theta_0^\\top X[n] > 0$ whenever $y_n = 1$ and $\\theta_0^\\top X[n] < 0$ whenever $y_n = 0$."
                    },
                    {
                        "p": "Prove that in this case the maximum likelihood estimate does not exist, and state the standard fix."
                    }
                ],
                "answer": [
                    {
                        "p": "Consider the scaled parameter $\\theta = c\\,\\theta_0$ for $c > 0$, and examine each term of the loss."
                    },
                    {
                        "p": "If $y_n = 1$, then $t_n = c\\,\\theta_0^\\top X[n] \\to +\\infty$ as $c \\to \\infty$, so $p_n = \\sigma(t_n) \\to 1$ and $-\\log p_n \\to 0$. If $y_n = 0$, then $t_n \\to -\\infty$, so $p_n \\to 0$ and $-\\log(1 - p_n) \\to 0$. Therefore"
                    },
                    {
                        "tex": "L(c\\,\\theta_0) \\longrightarrow 0 \\quad \\text{as } c \\to \\infty."
                    },
                    {
                        "p": "Since $L > 0$ strictly for every finite $\\theta$ (each $p_n$ lies strictly in $(0,1)$, so every term is strictly positive), the infimum $0$ is approached but never attained. The optimizer therefore drives $\\lVert\\theta\\rVert \\to \\infty$ and no maximum likelihood estimate exists."
                    },
                    {
                        "p": "In practice you see the loss decreasing toward zero while the weights grow without bound, the sigmoid saturates, the Hessian entries $p_n(1-p_n) \\to 0$, and gradients underflow. The fitted probabilities become $0$ or $1$ — perfectly confident, and perfectly uncalibrated."
                    },
                    {
                        "p": "The fix is regularization: minimizing $L(\\theta) + \\lambda\\lVert\\theta\\rVert_2^2$ makes the objective coercive (it tends to $+\\infty$ as $\\lVert\\theta\\rVert \\to \\infty$) and strictly convex, so a unique finite minimizer always exists. Among the infinitely many separating hyperplanes, the penalty selects the one with the smallest norm, which is close to the maximum-margin choice made by an SVM. Separability is common precisely when $d \\ge N$, so this is the normal case in high dimensions, not an exotic one."
                    }
                ]
            },
            {
                "id": "13.5",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "A fitted logistic regression predicting loan default has coefficient $\\theta_j = 0.7$ for a feature measured in standardized units. Which interpretation is correct?"
                    },
                    {
                        "choices": [
                            "A. A one-unit increase in feature $j$ raises the probability of default by $0.7$.",
                            "B. A one-unit increase in feature $j$ raises the probability of default by $70\\%$.",
                            "C. A one-unit increase in feature $j$ multiplies the odds of default by $e^{0.7} \\approx 2.01$.",
                            "D. A one-unit increase in feature $j$ multiplies the probability of default by $0.7$.",
                            "E. Feature $j$ accounts for $70\\%$ of the model's predictions."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "By Part 1 the model is linear in the log-odds, so adding one unit to feature $j$ adds $\\theta_j$ to the log-odds and therefore multiplies the odds by $e^{\\theta_j} = e^{0.7} \\approx 2.01$."
                    },
                    {
                        "p": "A, B, and D are wrong because the effect on the *probability* is not constant — it depends on where you start. The derivative $\\partial p/\\partial x_j = \\theta_j\\, p(1-p)$ is largest at $p = 0.5$ (giving $0.7 \\times 0.25 = 0.175$) and nearly zero when $p$ is close to $0$ or $1$. Moving someone from $p = 0.5$ to $p \\approx 0.67$ is a large change; moving someone from $p = 0.99$ barely moves them at all."
                    },
                    {
                        "p": "This constant-effect-on-odds property is exactly what the logit link buys, and it is why odds ratios are the standard reporting unit for logistic models."
                    },
                    {
                        "result": "C. The odds are multiplied by $e^{0.7} \\approx 2.01$."
                    }
                ]
            },
            {
                "id": "13.6",
                "kind": "coding",
                "requirement": "Do not use scipy. Your implementation must not overflow or produce nan for large-magnitude inputs.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "t = np.array([-800.0, -1.0, 0.0, 1.0, 800.0])",
                                "y = np.array([0.0, 1.0, 1.0, 0.0, 1.0])"
                            ]
                        }
                    },
                    {
                        "p": "Explain what goes wrong in the direct implementation below, and write a stable version."
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "loss = -y * np.log(sigmoid(t)) - (1 - y) * np.log(1 - sigmoid(t))"
                            ]
                        }
                    }
                ],
                "answer": [
                    {
                        "p": "Two failures. For $t = -800$, $\\texttt{np.exp(800)}$ overflows to $\\texttt{inf}$ inside the sigmoid, and for $t = 800$ the sigmoid rounds to exactly $1.0$, so $\\log(1 - p) = \\log 0 = -\\infty$. Multiplying $-\\infty$ by a zero coefficient then gives $\\texttt{nan}$, so even examples whose term should not matter poison the total."
                    },
                    {
                        "p": "The stable route rewrites the loss in terms of $t$ directly. Substituting $p = \\sigma(t)$ into the per-example loss and simplifying gives"
                    },
                    {
                        "tex": "L_n = \\log\\big(1 + e^{t_n}\\big) - y_n t_n = \\max(t_n, 0) + \\log\\big(1 + e^{-\\lvert t_n \\rvert}\\big) - y_n t_n."
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "loss = np.maximum(t, 0) - y * t + np.log1p(np.exp(-np.abs(t)))",
                                "print(loss)   # [0. 1.31326169 0.69314718 1.31326169 0.]"
                            ]
                        }
                    },
                    {
                        "p": "The identity is the log-sum-exp trick applied to $\\log(1 + e^t)$: factoring out $e^{\\max(t,0)}$ leaves an exponential of $-\\lvert t\\rvert \\le 0$, which can only underflow harmlessly toward $0$, never overflow. $\\texttt{np.log1p}$ then computes $\\log(1 + x)$ accurately for tiny $x$, where $\\texttt{np.log(1 + x)}$ would lose all precision to rounding."
                    },
                    {
                        "p": "This is why frameworks expose $\\texttt{binary\\_cross\\_entropy\\_with\\_logits}$ rather than asking you to apply a sigmoid first: passing raw logits lets the library use this formulation, whereas passing probabilities has already destroyed the information needed for it."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-bias-variance-cv",
        "moduleId": "bias-variance-model-selection",
        "title": "The Bias-Variance Decomposition and Cross-Validation",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Derive the bias-variance decomposition, then pick a sound cross-validation scheme and find the leak in a flawed one."
        ],
        "setup": [
            {
                "p": "Assume data are generated as $y = f(x) + \\varepsilon$ with $\\mathbb{E}[\\varepsilon] = 0$, $\\operatorname{Var}[\\varepsilon] = \\sigma^2$, and $\\varepsilon$ independent of everything else."
            },
            {
                "p": "A learning algorithm trained on a random dataset $\\mathcal{D}$ produces a predictor $\\hat{f}_\\mathcal{D}$. Fix a test point $x$ and consider the expected squared error at that point, averaged over both the noise $\\varepsilon$ and the draw of $\\mathcal{D}$:"
            },
            {
                "tex": "\\text{Err}(x) = \\mathbb{E}_{\\mathcal{D},\\, \\varepsilon}\\Big[ \\big( y - \\hat{f}_\\mathcal{D}(x) \\big)^2 \\Big]."
            }
        ],
        "parts": [
            {
                "id": "14.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove the bias-variance decomposition"
                    },
                    {
                        "tex": "\\text{Err}(x) = \\sigma^2 + \\underbrace{\\Big( \\mathbb{E}_\\mathcal{D}\\big[\\hat{f}_\\mathcal{D}(x)\\big] - f(x) \\Big)^2}_{\\text{Bias}^2} + \\underbrace{\\mathbb{E}_\\mathcal{D}\\Big[ \\big( \\hat{f}_\\mathcal{D}(x) - \\mathbb{E}_\\mathcal{D}[\\hat{f}_\\mathcal{D}(x)] \\big)^2 \\Big]}_{\\text{Variance}}."
                    }
                ],
                "answer": [
                    {
                        "p": "Write $\\hat{f} = \\hat{f}_\\mathcal{D}(x)$ and $\\bar{f} = \\mathbb{E}_\\mathcal{D}[\\hat{f}]$ for brevity. Split the error using $y = f + \\varepsilon$:"
                    },
                    {
                        "tex": "y - \\hat{f} = \\underbrace{\\varepsilon}_{\\text{noise}} + \\underbrace{\\big(f - \\bar{f}\\big)}_{\\text{constant}} + \\underbrace{\\big(\\bar{f} - \\hat{f}\\big)}_{\\text{mean zero over } \\mathcal{D}}."
                    },
                    {
                        "p": "Square and take expectations. The three squared terms give $\\sigma^2$, $(f - \\bar{f})^2$, and $\\mathbb{E}[(\\bar f - \\hat f)^2]$ respectively. All three cross terms vanish:"
                    },
                    {
                        "olist": [
                            "$\\mathbb{E}[\\varepsilon(f - \\bar{f})] = \\mathbb{E}[\\varepsilon](f - \\bar f) = 0$, since $\\varepsilon$ has mean zero and the second factor is a constant.",
                            "$\\mathbb{E}[\\varepsilon(\\bar{f} - \\hat{f})] = \\mathbb{E}[\\varepsilon]\\,\\mathbb{E}[\\bar f - \\hat f] = 0$, using independence of the test noise from the training set.",
                            "$\\mathbb{E}[(f - \\bar{f})(\\bar{f} - \\hat{f})] = (f - \\bar f)\\,\\mathbb{E}[\\bar f - \\hat f] = 0$, since $\\mathbb{E}_\\mathcal{D}[\\hat f] = \\bar f$ by definition."
                        ]
                    },
                    {
                        "p": "Therefore"
                    },
                    {
                        "tex": "\\text{Err}(x) = \\sigma^2 + \\big(\\bar{f} - f\\big)^2 + \\mathbb{E}_\\mathcal{D}\\big[(\\hat{f} - \\bar{f})^2\\big] = \\sigma^2 + \\text{Bias}^2 + \\text{Variance}."
                    },
                    {
                        "p": "Read the three terms. $\\sigma^2$ is irreducible. It is the noise in $y$ itself and no model can beat it. Bias measures how far the *average* fitted function is from the truth, i.e. systematic error from the model being too rigid. Variance measures how much the fit wobbles as the training data change. Only the second and third are under your control, and typically pushing one down pushes the other up."
                    }
                ]
            },
            {
                "id": "14.2",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Which of the following best describes the typical behavior of the error components attributed to bias and variance as you increase the complexity of a model (for example, by increasing the degree of a polynomial in a regression model)?"
                    },
                    {
                        "choices": [
                            "A. Both bias and variance increase.",
                            "B. Both bias and variance decrease.",
                            "C. Bias and variance remain constant regardless of complexity.",
                            "D. Bias decreases and variance increases.",
                            "E. Bias increases and variance decreases."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "A richer model class can represent more functions, so the best achievable approximation to $f$ improves and bias falls. But a richer model also fits the noise in whatever sample it sees, so refitting on a different sample yields a noticeably different function — variance rises."
                    },
                    {
                        "p": "The extremes make it concrete. A degree-$0$ polynomial (a constant) has large bias and essentially zero variance: it ignores the data almost entirely. A degree-$(N-1)$ polynomial passes exactly through all $N$ training points, so its bias is zero but moving a single point swings the curve wildly."
                    },
                    {
                        "p": "Since total error is $\\sigma^2 + \\text{Bias}^2 + \\text{Variance}$, the sum is U-shaped in complexity and the goal is the minimum, not either extreme. This is also a diagnostic: a large gap between training and validation error indicates variance (regularize, get more data, simplify), while both errors being high and close together indicates bias (a richer model or better features)."
                    },
                    {
                        "result": "D. Bias decreases and variance increases."
                    }
                ]
            },
            {
                "id": "14.3",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Describe $k$-fold cross-validation precisely, state how many models it trains, and explain what it estimates that a single train/validation split does not."
                    }
                ],
                "answer": [
                    {
                        "p": "Procedure. Partition the data into $k$ roughly equal folds. For each $i = 1, \\dots, k$: train on the $k-1$ folds excluding fold $i$, and evaluate on fold $i$. Average the $k$ scores. It trains $k$ models, and every example is used for validation exactly once and for training exactly $k-1$ times."
                    },
                    {
                        "p": "What it buys. A single split estimates performance from one validation set of size $N/k$, so by Problem 8, Part 2 its standard error scales as $1/\\sqrt{N/k}$ — noisy when data are scarce. Cross-validation instead averages $k$ estimates, each computed on a disjoint fold, so the estimate uses all $N$ examples for validation across the run and is substantially less sensitive to an unlucky split."
                    },
                    {
                        "p": "It also produces a spread across folds, which is informative in its own right: a large variance across folds warns that the performance number is unstable and that differences between candidate models may be noise."
                    },
                    {
                        "p": "The costs are that you pay $k\\times$ the training compute, and that the folds are not independent (their training sets overlap heavily), so the standard deviation across folds understates the true uncertainty and should not be used as a formal confidence interval. Typical choices are $k = 5$ or $k = 10$, which balance the bias from training on less data against the compute."
                    }
                ]
            },
            {
                "id": "14.4",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compare leave-one-out cross-validation ($k = N$) with $5$-fold cross-validation in terms of bias, variance, and cost."
                    }
                ],
                "answer": [
                    {
                        "p": "Bias. LOOCV trains each model on $N - 1$ examples, essentially the full dataset, so it nearly eliminates the pessimistic bias that comes from training on less data. $5$-fold trains on only $80\\%$ of the data, so each model is slightly worse than the one you would ultimately fit, and the estimate is mildly pessimistic. LOOCV wins on bias."
                    },
                    {
                        "p": "Variance. This runs the other way. The $N$ LOOCV training sets differ by a single example, so the $N$ fitted models are almost identical and their errors are highly correlated. Averaging highly correlated quantities reduces variance far less than averaging independent ones, so the LOOCV estimate can have *higher* variance than the $5$-fold estimate, whose folds overlap much less."
                    },
                    {
                        "p": "Cost. LOOCV trains $N$ models against $5$ — prohibitive for anything but small $N$ or models with an analytic shortcut. Least squares is the notable exception, where the LOOCV error has a closed form using the hat matrix of Problem 11, Part 3:"
                    },
                    {
                        "tex": "\\text{LOOCV} = \\frac{1}{N}\\sum_{n=0}^{N-1}\\left( \\frac{y_n - \\hat{y}_n}{1 - H_{nn}} \\right)^2,"
                    },
                    {
                        "p": "computable from a single fit."
                    },
                    {
                        "p": "In practice $5$- or $10$-fold is the default: the bias from holding out $10$–$20\\%$ is small, and the compute saving is enormous."
                    }
                ]
            },
            {
                "id": "14.5",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "A student standardizes all features using the mean and standard deviation of the full dataset, then runs $5$-fold cross-validation and reports the average score."
                    },
                    {
                        "p": "Explain what is wrong and how to fix it."
                    }
                ],
                "answer": [
                    {
                        "p": "This leaks information from the validation folds into training. The means and standard deviations were computed using every example, including those in the held-out fold, so each model has already seen a summary of its own validation data. The reported score is therefore optimistic and no longer estimates performance on genuinely unseen data."
                    },
                    {
                        "p": "The leak is mild for simple standardization on large $N$, but the same mistake in other guises is severe: feature selection by correlation with $y$ on the full dataset, imputing missing values with a global mean, resampling to balance classes before splitting, or fitting PCA on everything. Selecting the top-$k$ features by target correlation before splitting can produce apparently excellent cross-validation scores on pure noise."
                    },
                    {
                        "p": "The fix is to treat every data-dependent transformation as part of the model and fit it inside each fold, on the training portion only, then apply the fitted transformation to the validation portion. Concretely, wrap the steps in a pipeline:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "from sklearn.pipeline import make_pipeline",
                                "from sklearn.preprocessing import StandardScaler",
                                "from sklearn.linear_model import LogisticRegression",
                                "from sklearn.model_selection import cross_val_score",
                                "",
                                "pipe = make_pipeline(StandardScaler(), LogisticRegression())",
                                "scores = cross_val_score(pipe, X, y, cv=5)   # scaler refit inside every fold"
                            ]
                        }
                    },
                    {
                        "p": "The rule of thumb: if a step looks at $y$, or at any example outside the current training fold, it belongs inside the cross-validation loop."
                    }
                ]
            },
            {
                "id": "14.6",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Give two situations in which a plain random $k$-fold split gives a misleading estimate, and state the appropriate alternative in each case."
                    }
                ],
                "answer": [
                    {
                        "p": "Severe class imbalance. With a $1\\%$ positive class and $N = 500$, a random fold of $100$ examples contains one positive on average and may contain none, making the fold score meaningless or undefined. The fix is stratified $k$-fold, which preserves the class proportions in every fold. This is the default for classifiers in scikit-learn for exactly this reason."
                    },
                    {
                        "p": "Temporal or grouped data. If the data are a time series, a random split trains on the future and validates on the past, so the model can exploit information that would not exist at prediction time — the estimate will be far too optimistic. The fix is a forward-chaining split, where each fold trains on a prefix and validates on the segment immediately after it."
                    },
                    {
                        "p": "The grouped case is the same failure in a different costume: if a dataset contains several images of each patient, a random split puts images of the same patient in both training and validation, so the model can score well by recognizing the patient rather than the disease. The fix is group $k$-fold, splitting on patient rather than on image."
                    },
                    {
                        "p": "The unifying principle is that the split must mimic the deployment condition. Ask what the model will genuinely not have seen at prediction time, and make the validation fold exactly that."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-classification-metrics",
        "moduleId": "model-evaluation",
        "title": "Confusion Matrices, Precision, Recall, and F1",
        "difficulty": "Easy",
        "minutes": 40,
        "overview": [
            "Compute accuracy, precision, recall, and F1 from one confusion matrix, and show why accuracy is the wrong metric on imbalanced data."
        ],
        "setup": [
            {
                "p": "A binary classifier is evaluated on $1000$ examples, producing the confusion matrix"
            },
            {
                "tex": "\\begin{array}{c|cc} & \\hat{y} = 1 & \\hat{y} = 0 \\\\ \\hline y = 1 & \\text{TP} = 40 & \\text{FN} = 10 \\\\ y = 0 & \\text{FP} = 60 & \\text{TN} = 890 \\end{array}"
            }
        ],
        "parts": [
            {
                "id": "15.1",
                "kind": "computation",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Compute the accuracy, precision, and recall of this classifier."
                    }
                ],
                "answer": [
                    {
                        "p": "Substituting the four counts:"
                    },
                    {
                        "tex": "\\text{Accuracy} = \\frac{\\text{TP} + \\text{TN}}{N} = \\frac{40 + 890}{1000} = 0.93."
                    },
                    {
                        "tex": "\\text{Precision} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}} = \\frac{40}{40 + 60} = 0.40, \\qquad \\text{Recall} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}} = \\frac{40}{40 + 10} = 0.80."
                    },
                    {
                        "p": "The mnemonic for which denominator is which: precision is measured over everything the model *flagged* (the predicted-positive column), recall over everything that actually *is* positive (the true-positive row). Precision answers \"when it fires, how often is it right?\"; recall answers \"of the things it should have caught, how many did it?\""
                    },
                    {
                        "result": "Accuracy $= 0.93$, Precision $= 0.40$, Recall $= 0.80$."
                    }
                ]
            },
            {
                "id": "15.2",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "The classifier above is $93\\%$ accurate. Compute the accuracy of the trivial classifier that predicts $\\hat{y} = 0$ for every example, and explain what this shows."
                    }
                ],
                "answer": [
                    {
                        "p": "The positive class has $\\text{TP} + \\text{FN} = 50$ members out of $1000$, so it is $5\\%$ of the data. Predicting $0$ always gets every negative right and every positive wrong:"
                    },
                    {
                        "tex": "\\text{Accuracy}_{\\text{trivial}} = \\frac{950}{1000} = 0.95 > 0.93."
                    },
                    {
                        "p": "The trivial classifier is *more accurate* than the trained one, while being completely useless — it has recall $0$ and precision undefined. This shows that accuracy on imbalanced data is dominated by the majority class and can be maximized by ignoring the minority class entirely."
                    },
                    {
                        "p": "The trained classifier is genuinely better at the task that matters: it catches $80\\%$ of the positives. Accuracy simply cannot see that, because the $10$ false negatives it fixes are dwarfed by the $60$ false positives it introduces, and accuracy weights both equally."
                    },
                    {
                        "p": "The lesson is to always compare against the majority-class baseline. If your accuracy does not beat it by a meaningful margin, your model has learned nothing useful, and the official USAAIO problems' use of macro-$F_1$ rather than accuracy is precisely to close this loophole."
                    }
                ]
            },
            {
                "id": "15.3",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "The $F_1$ score is the harmonic mean of precision $P$ and recall $R$:"
                    },
                    {
                        "tex": "F_1 = \\frac{2PR}{P + R}."
                    },
                    {
                        "p": "Compute $F_1$ for this classifier, and explain why the harmonic mean is used rather than the arithmetic mean."
                    }
                ],
                "answer": [
                    {
                        "p": "With $P = 0.40$ and $R = 0.80$:"
                    },
                    {
                        "tex": "F_1 = \\frac{2(0.40)(0.80)}{0.40 + 0.80} = \\frac{0.64}{1.20} \\approx 0.533."
                    },
                    {
                        "p": "Why harmonic. The harmonic mean is dominated by the smaller of the two values, so it punishes imbalance between precision and recall. The arithmetic mean here would be $0.60$, noticeably more flattering."
                    },
                    {
                        "p": "The difference matters most at the extremes. A classifier that predicts positive for everything has $R = 1$ and, on this data, $P = 0.05$. Its arithmetic mean is a respectable-looking $0.525$; its $F_1$ is"
                    },
                    {
                        "tex": "F_1 = \\frac{2(1)(0.05)}{1.05} \\approx 0.095,"
                    },
                    {
                        "p": "correctly identifying it as useless. Since either metric can be trivially maxed out alone — predict everything positive for perfect recall, or predict only your single most confident example for near-perfect precision — a summary metric must refuse to reward one at the total expense of the other, and the harmonic mean does that."
                    },
                    {
                        "result": "$F_1 \\approx 0.533$."
                    }
                ]
            },
            {
                "id": "15.4",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Under which circumstances is the $F_1$ score generally preferred over classification accuracy?"
                    },
                    {
                        "choices": [
                            "A. When the dataset is very large.",
                            "B. When the classes are well balanced.",
                            "C. When the model is linear.",
                            "D. When the dataset is highly imbalanced.",
                            "E. When the number of features is large."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Part 2 is the argument: on imbalanced data, accuracy is dominated by the majority class and a degenerate classifier can beat a useful one. $F_1$ depends only on TP, FP, and FN — it never uses TN, the count that the majority class inflates, so it cannot be gamed by predicting the majority everywhere."
                    },
                    {
                        "p": "The other options are irrelevant to the choice. Dataset size affects the *variance* of any metric, not which one is appropriate; balanced classes are the case where accuracy is fine; and neither model family nor feature count bears on the question. Note also that $F_1$ is asymmetric by design, swapping which class you call positive changes it, so you must define the positive class as the one you care about detecting."
                    },
                    {
                        "result": "D. When the dataset is highly imbalanced."
                    }
                ]
            },
            {
                "id": "15.5",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Relate precision to the Bayes computation of Problem 7 by expressing it in terms of the prevalence $\\pi = P(y = 1)$, the true positive rate $\\text{TPR}$, and the false positive rate $\\text{FPR}$."
                    }
                ],
                "answer": [
                    {
                        "p": "Precision is exactly the posterior $P(y = 1 \\mid \\hat{y} = 1)$. Applying Bayes' rule with the law of total probability in the denominator,"
                    },
                    {
                        "tex": "\\text{Precision} = \\frac{P(\\hat{y} = 1 \\mid y = 1)P(y=1)}{P(\\hat{y}=1)} = \\frac{\\text{TPR}\\cdot \\pi}{\\text{TPR}\\cdot\\pi + \\text{FPR}\\cdot(1 - \\pi)}."
                    },
                    {
                        "p": "Check against the data: $\\text{TPR} = 40/50 = 0.8$, $\\text{FPR} = 60/950 \\approx 0.0632$, $\\pi = 0.05$, giving"
                    },
                    {
                        "tex": "\\frac{0.8(0.05)}{0.8(0.05) + 0.0632(0.95)} = \\frac{0.04}{0.04 + 0.06} = 0.40 \\ \\checkmark"
                    },
                    {
                        "p": "The important structural fact is that TPR and FPR are properties of the *classifier* alone, they condition on the true label and are invariant to prevalence, whereas precision depends on $\\pi$ as well. This is the same phenomenon as Problem 7, Part 4: the test did not change, only the population did."
                    },
                    {
                        "p": "Two practical consequences. A model with excellent precision in a balanced development set can have terrible precision in deployment where the positive class is rare, with no change to the model. And ROC curves (TPR against FPR) are prevalence-invariant, whereas precision-recall curves are not, which is why PR curves are the more informative choice for rare-event detection, and ROC-AUC can look deceptively good there."
                    }
                ]
            },
            {
                "id": "15.6",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Explain what macro-averaged $F_1$ means for a $C$-class problem, why the official USAAIO problems use it, and how it differs from micro-averaging."
                    }
                ],
                "answer": [
                    {
                        "p": "Macro-$F_1$ computes $F_1$ separately for each class, treating that class as positive and all others as negative, then takes the unweighted mean:"
                    },
                    {
                        "tex": "F_1^{\\text{macro}} = \\frac{1}{C}\\sum_{c=0}^{C-1} F_1^{(c)}."
                    },
                    {
                        "p": "Micro-averaging instead pools the counts across classes first — summing all TP, FP, and FN, and computes a single $F_1$ from the totals. In single-label multiclass classification, micro-$F_1$ equals accuracy."
                    },
                    {
                        "p": "The difference is the weighting. Micro-averaging weights each *example* equally, so large classes dominate. Macro-averaging weights each *class* equally, so a class with $20$ examples counts as much as one with $20{,}000$. A model that ignores a rare class entirely gets $F_1^{(c)} = 0$ for it, which drags the macro average down hard, while barely moving the micro average."
                    },
                    {
                        "p": "That is exactly why the official problems grade on macro-$F_1$: it removes the incentive to optimize the majority class and forces contestants to handle every class. It is also why the baseline for a balanced binary task is quoted at about $0.5$ — random guessing achieves roughly that."
                    }
                ]
            },
            {
                "id": "15.7",
                "kind": "coding",
                "requirement": "Do not use scikit-learn and do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "y_true = np.array([1, 1, 0, 0, 1, 0, 1, 0, 0, 0])",
                                "y_pred = np.array([1, 0, 0, 1, 1, 0, 1, 1, 0, 0])"
                            ]
                        }
                    },
                    {
                        "p": "Compute TP, FP, FN, TN and then precision, recall, and $F_1$ without any library metric function. Guard against division by zero."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "tp = np.sum((y_true == 1) & (y_pred == 1))",
                                "fp = np.sum((y_true == 0) & (y_pred == 1))",
                                "fn = np.sum((y_true == 1) & (y_pred == 0))",
                                "tn = np.sum((y_true == 0) & (y_pred == 0))",
                                "",
                                "precision = tp / (tp + fp) if tp + fp else 0.0",
                                "recall = tp / (tp + fn) if tp + fn else 0.0",
                                "f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0"
                            ]
                        }
                    },
                    {
                        "p": "The boolean masks combine with $\\texttt{\\&}$ (elementwise), not $\\texttt{and}$ (which would try to evaluate whole arrays as truth values and raise). Summing a boolean array counts the $\\texttt{True}$ entries, so all four cells come out in four vectorized passes."
                    },
                    {
                        "p": "For this data: $\\text{TP} = 3$, $\\text{FP} = 2$, $\\text{FN} = 1$, $\\text{TN} = 4$, giving"
                    },
                    {
                        "tex": "P = \\tfrac{3}{5} = 0.6, \\qquad R = \\tfrac{3}{4} = 0.75, \\qquad F_1 = \\frac{2(0.6)(0.75)}{1.35} \\approx 0.667."
                    },
                    {
                        "p": "The zero guards are not pedantry. A model that predicts no positives at all gives $\\text{TP} + \\text{FP} = 0$ and an undefined precision; without the guard you get a $\\texttt{nan}$ that silently propagates into a macro average and destroys the whole score. The convention of returning $0$ matches scikit-learn's $\\texttt{zero\\_division=0}$."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-knn-curse",
        "moduleId": "k-nearest-neighbours",
        "title": "k-Nearest Neighbors and the Curse of Dimensionality",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Work out what k-nearest-neighbors costs, how k trades bias against variance, and why distances stop meaning anything in high dimensions."
        ],
        "setup": [
            {
                "p": "The $k$-nearest-neighbors classifier stores the training set and, for a query $x$, predicts the majority label among the $k$ training points closest to $x$ under a distance metric, usually Euclidean:"
            },
            {
                "tex": "d(x, x') = \\lVert x - x' \\rVert_2 = \\sqrt{\\sum_{j=0}^{d-1}\\big(x_j - x'_j\\big)^2}."
            }
        ],
        "parts": [
            {
                "id": "16.1",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Describe the training and prediction costs of kNN for $N$ training points in $d$ dimensions, and explain in what sense kNN has a training phase at all."
                    }
                ],
                "answer": [
                    {
                        "p": "Training costs $O(1)$ beyond storing the data: there are no parameters to fit. kNN is the canonical *lazy* learner — it defers all computation to prediction time, and its \"model\" is the training set itself, requiring $O(Nd)$ memory."
                    },
                    {
                        "p": "Prediction, by contrast, is expensive. A single query must compute the distance to all $N$ stored points at $O(d)$ each, then select the $k$ smallest:"
                    },
                    {
                        "tex": "O(Nd) \\text{ for distances} + O(N \\log k) \\text{ for selection}."
                    },
                    {
                        "p": "So the cost profile is exactly inverted from most models, which pay heavily once during training and then predict in $O(d)$. For a large deployment this is often disqualifying: $N = 10^6$ and $d = 1000$ means a billion floating-point operations per prediction."
                    },
                    {
                        "p": "Mitigations exist — KD-trees and ball trees give roughly $O(\\log N)$ queries in low dimensions, and approximate methods (locality-sensitive hashing, HNSW) scale to high dimensions, but KD-trees degrade to brute force once $d$ exceeds roughly $20$, for the reasons in Part 4. Reducing $d$ first, via PCA or a learned embedding, is usually the more effective move, and is what the official problem's hint about not using raw data is pointing at."
                    }
                ]
            },
            {
                "id": "16.2",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Explain how the choice of $k$ affects the bias and variance of the classifier. What happens at $k = 1$ and at $k = N$?"
                    }
                ],
                "answer": [
                    {
                        "p": "At $k = 1$ the prediction is the label of the single nearest training point. The decision boundary is maximally jagged, training error is exactly $0$ (each point is its own neighbor), and moving or relabelling one point changes the boundary in its whole neighborhood. This is low bias, high variance — classic overfitting, and it is especially fragile to label noise, since a single mislabeled point creates a wrong region around itself."
                    },
                    {
                        "p": "At $k = N$ every query averages over the entire training set, so the model predicts the global majority class for every input. The decision boundary vanishes and the classifier ignores $x$ entirely: maximum bias, zero variance."
                    },
                    {
                        "p": "Increasing $k$ therefore smooths the boundary, monotonically trading variance for bias, and the total error of Problem 14, Part 1 is U-shaped in $k$. A common heuristic is $k \\approx \\sqrt{N}$, but the honest answer is to select $k$ by cross-validation."
                    },
                    {
                        "p": "Two practical notes: choose $k$ odd for binary problems to avoid ties, and consider distance weighting (weight each neighbor by $1/d$) which lets you take a larger $k$ for stability without letting far-away points vote as loudly as near ones."
                    }
                ]
            },
            {
                "id": "16.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Consider $N$ points drawn uniformly from the unit hypercube $[0,1]^d$. To capture a fraction $r$ of the total volume, a hypercube-shaped neighborhood must have edge length $e$ satisfying $e^d = r$."
                    },
                    {
                        "p": "Compute $e$ for $r = 0.01$ when $d = 2$, $d = 10$, and $d = 100$, and explain what this says about locality in high dimensions."
                    }
                ],
                "answer": [
                    {
                        "p": "Solving $e^d = r$ gives $e = r^{1/d}$. With $r = 0.01$:"
                    },
                    {
                        "tex": "d = 2: \\ e = 0.01^{1/2} = 0.1; \\qquad d = 10: \\ e = 0.01^{1/10} \\approx 0.631; \\qquad d = 100: \\ e = 0.01^{1/100} \\approx 0.955."
                    },
                    {
                        "p": "In two dimensions, capturing $1\\%$ of the data means looking within $10\\%$ of the range along each axis — genuinely local. In $100$ dimensions it means spanning $95.5\\%$ of the range along *every single axis*. The neighborhood covering the nearest $1\\%$ of points is nearly the entire cube."
                    },
                    {
                        "p": "This is the curse of dimensionality, and it destroys the premise kNN rests on. The method assumes that nearby points share a label because they are similar; in high dimensions \"nearby\" is no longer near, so the $k$ nearest neighbors are barely more informative about $x$ than a random sample would be."
                    },
                    {
                        "p": "A second, related fact sharpens it. For fixed $N$, the ratio of the farthest to the nearest distance from a query tends to $1$ as $d$ grows,"
                    },
                    {
                        "tex": "\\frac{d_{\\max} - d_{\\min}}{d_{\\min}} \\longrightarrow 0,"
                    },
                    {
                        "p": "so all pairwise distances concentrate and the ranking that kNN depends on becomes dominated by noise. Filling the space to a fixed density would require $N$ exponential in $d$, which is never available."
                    },
                    {
                        "p": "The practical escape is that real data rarely fill the cube — they lie near a much lower-dimensional manifold. Projecting onto that structure first (PCA, an autoencoder, or a learned embedding) restores meaningful distances, which is exactly the preprocessing the official kNN problem expects."
                    }
                ]
            },
            {
                "id": "16.4",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Explain why feature scaling is mandatory for kNN but irrelevant for a decision tree."
                    }
                ],
                "answer": [
                    {
                        "p": "kNN compares points through a single Euclidean distance in which every feature contributes $(x_j - x'_j)^2$. Those contributions are in the features' own units, so a feature with a large numeric range dominates the sum regardless of its predictive value."
                    },
                    {
                        "p": "Concretely, suppose one feature is annual income (range $\\sim 10^5$) and another is years of education (range $\\sim 20$). A difference of $10^4$ dollars in income contributes $10^8$ to the squared distance, while the full span of education contributes at most $400$. Education is effectively invisible: the classifier is doing one-dimensional nearest-neighbor on income. Changing income from dollars to thousands of dollars would change every prediction, which shows the model is responding to unit choice rather than to data."
                    },
                    {
                        "p": "Standardizing each feature to zero mean and unit variance (or min-max scaling to $[0,1]$) makes the contributions comparable, so the distance reflects the data rather than the measurement convention. As with regularization in Problem 12, Part 5, the scaler must be fitted on the training fold only."
                    },
                    {
                        "p": "Decision trees are immune because they never combine features. Each split tests one feature against one threshold, $x_j \\le t$, and any strictly monotonic transformation of $x_j$ maps the threshold along with it, leaving the induced partition, and therefore every prediction, unchanged. This invariance to monotone rescaling is one reason tree ensembles are so convenient on raw tabular data."
                    }
                ]
            },
            {
                "id": "16.5",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Which statement about the $1$-nearest-neighbor classifier is correct?"
                    },
                    {
                        "choices": [
                            "A. Its training error is zero, so it will generalize well.",
                            "B. Its training error is zero, which says nothing about its test error.",
                            "C. Its training error equals its test error in expectation.",
                            "D. Its training error is zero only if the classes are linearly separable.",
                            "E. Its training error is nonzero whenever two training points share a location."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Evaluating $1$-NN on a training point returns that point itself as its own nearest neighbor (distance $0$), so it predicts that point's own label and the training error is identically zero — for any dataset, separable or not, even one with random labels."
                    },
                    {
                        "p": "That is exactly why the number is uninformative. A metric that is $0$ regardless of whether the data contain any signal cannot distinguish a good model from a memorizing one. A is the classic error: zero training error is evidence of memorization capacity, not of generalization. C is false in general (test error is typically much higher), and D is false since separability is irrelevant to memorization."
                    },
                    {
                        "p": "E is a reasonable-sounding trap. Duplicate locations with conflicting labels can produce an error depending on how ties are broken, but that is an implementation detail, not a property of the method, and it does not hold whenever duplicates merely exist. The real point stands: any model that can memorize must be judged on held-out data, which is what Problem 9 formalizes."
                    },
                    {
                        "result": "B. Zero training error says nothing about test error."
                    }
                ]
            },
            {
                "id": "16.6",
                "kind": "coding",
                "requirement": "Do not use scikit-learn, do not use any loop, and do not use np.linalg.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "X_train = rng.normal(size=(500, 20))",
                                "X_test = rng.normal(size=(100, 20))"
                            ]
                        }
                    },
                    {
                        "p": "Compute the full $100 \\times 500$ matrix of squared Euclidean distances between test and training points, using the expansion $\\lVert a - b \\rVert^2 = \\lVert a \\rVert^2 - 2a^\\top b + \\lVert b \\rVert^2$."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "test_sq = (X_test ** 2).sum(axis=1, keepdims=True)     # (100, 1)",
                                "train_sq = (X_train ** 2).sum(axis=1)                  # (500,)",
                                "D2 = test_sq - 2 * (X_test @ X_train.T) + train_sq     # (100, 500)",
                                "D2 = np.maximum(D2, 0)                                 # clip tiny negatives"
                            ]
                        }
                    },
                    {
                        "p": "Broadcasting assembles the three terms: the column vector $\\texttt{test\\_sq}$ stretches across columns, the row vector $\\texttt{train\\_sq}$ across rows, and the cross term is one matrix product. The whole $100 \\times 500$ block is computed in a single BLAS call rather than $50{,}000$ separate distance evaluations, which is typically two orders of magnitude faster than the equivalent loop."
                    },
                    {
                        "p": "Two details matter. The $\\texttt{np.maximum(D2, 0)}$ clip is not cosmetic: the expansion is a difference of similar-magnitude numbers, so catastrophic cancellation can produce values like $-10^{-13}$ for identical points, and a later $\\texttt{np.sqrt}$ would return $\\texttt{nan}$. And there is no need to take the square root at all if you only want the nearest neighbors — $\\sqrt{\\cdot}$ is monotonic, so ranking by squared distance gives the identical ordering and saves the operation."
                    },
                    {
                        "p": "From here, $\\texttt{np.argpartition(D2, k, axis=1)[:, :k]}$ retrieves the $k$ nearest indices per test point in $O(N)$ rather than the $O(N\\log N)$ of a full sort."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-decision-trees-entropy",
        "moduleId": "decision-trees",
        "title": "Entropy, Information Gain, and Decision Trees",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Compute entropy and information gain for a candidate split, prove the gain is never negative, and show how an ID column breaks the criterion."
        ],
        "setup": [
            {
                "p": "For a node containing class proportions $p_0, \\dots, p_{C-1}$, define the entropy and the Gini impurity"
            },
            {
                "tex": "H = -\\sum_{c=0}^{C-1} p_c \\log_2 p_c, \\qquad G = 1 - \\sum_{c=0}^{C-1}p_c^2,"
            },
            {
                "p": "with the convention $0\\log_2 0 = 0$. A split partitions a parent node $S$ into children $S_1, \\dots, S_m$, and the information gain is"
            },
            {
                "tex": "\\text{IG} = H(S) - \\sum_{i=1}^{m}\\frac{\\lvert S_i \\rvert}{\\lvert S \\rvert}H(S_i)."
            },
            {
                "p": "For the numerical parts, a node holds $20$ examples: $10$ positive and $10$ negative. A candidate split sends $12$ examples left ($9$ positive, $3$ negative) and $8$ examples right ($1$ positive, $7$ negative)."
            }
        ],
        "parts": [
            {
                "id": "17.1",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute the entropy of the parent node, and of a node that is perfectly pure. What is the maximum possible entropy for $C$ classes, and when is it attained?"
                    }
                ],
                "answer": [
                    {
                        "p": "The parent has $p_0 = p_1 = 1/2$, so"
                    },
                    {
                        "tex": "H(S) = -\\tfrac{1}{2}\\log_2\\tfrac{1}{2} - \\tfrac{1}{2}\\log_2\\tfrac{1}{2} = \\tfrac{1}{2} + \\tfrac{1}{2} = 1 \\text{ bit}."
                    },
                    {
                        "p": "A pure node has $p_c = 1$ for one class and $0$ elsewhere, giving $H = -1\\log_2 1 = 0$: no uncertainty, so no information is needed to describe the label."
                    },
                    {
                        "p": "The maximum over $C$ classes is $\\log_2 C$, attained at the uniform distribution $p_c = 1/C$. One way to see it: by Jensen's inequality applied to the concave function $\\log_2$,"
                    },
                    {
                        "tex": "H = \\sum_c p_c \\log_2 \\frac{1}{p_c} \\le \\log_2 \\left( \\sum_c p_c \\cdot \\frac{1}{p_c} \\right) = \\log_2 C,"
                    },
                    {
                        "p": "with equality exactly when all $1/p_c$ are equal, i.e. $p_c = 1/C$."
                    },
                    {
                        "p": "The interpretation is the coding one: $H$ is the average number of bits needed to transmit a label drawn from this distribution. A fair coin needs one bit; a two-headed coin needs none. Tree building is therefore a search for splits that reduce the number of bits still required to name the class."
                    }
                ]
            },
            {
                "id": "17.2",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute the information gain of the candidate split described above."
                    }
                ],
                "answer": [
                    {
                        "p": "Left child: $9$ positive and $3$ negative out of $12$, so $p = (3/4, 1/4)$ and"
                    },
                    {
                        "tex": "H(S_L) = -\\tfrac{3}{4}\\log_2\\tfrac{3}{4} - \\tfrac{1}{4}\\log_2\\tfrac{1}{4} = \\tfrac{3}{4}(0.4150) + \\tfrac{1}{4}(2) \\approx 0.8113."
                    },
                    {
                        "p": "Right child: $1$ positive and $7$ negative out of $8$, so $p = (1/8, 7/8)$ and"
                    },
                    {
                        "tex": "H(S_R) = -\\tfrac{1}{8}\\log_2\\tfrac{1}{8} - \\tfrac{7}{8}\\log_2\\tfrac{7}{8} = \\tfrac{1}{8}(3) + \\tfrac{7}{8}(0.1926) \\approx 0.5436."
                    },
                    {
                        "p": "Weight each child by its share of the parent, $12/20 = 0.6$ and $8/20 = 0.4$:"
                    },
                    {
                        "tex": "H_{\\text{after}} = 0.6(0.8113) + 0.4(0.5436) \\approx 0.4868 + 0.2174 = 0.7042."
                    },
                    {
                        "p": "Therefore"
                    },
                    {
                        "tex": "\\text{IG} = H(S) - H_{\\text{after}} = 1 - 0.7042 \\approx 0.296 \\text{ bits}."
                    },
                    {
                        "p": "The split removes about $0.3$ bits of uncertainty per example. A tree-building algorithm evaluates this quantity for every feature and every candidate threshold and greedily takes the largest. Note the weighting by child size is essential: a split that isolates one example into a perfectly pure leaf achieves $H = 0$ there, but its weight $1/20$ makes its contribution negligible, which is what stops the criterion from being fooled by tiny pure fragments."
                    },
                    {
                        "result": "$\\text{IG} \\approx 0.296$ bits."
                    }
                ]
            },
            {
                "id": "17.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that information gain is always non-negative, and state when it equals zero."
                    }
                ],
                "answer": [
                    {
                        "p": "The claim is that conditioning cannot increase entropy: $H(Y \\mid X) \\le H(Y)$, and the weighted child entropy $\\sum_i \\frac{\\lvert S_i\\rvert}{\\lvert S\\rvert}H(S_i)$ is exactly the empirical $H(Y \\mid X)$ where $X$ is the split indicator."
                    },
                    {
                        "p": "The cleanest route is through mutual information. Writing $w_i = \\lvert S_i \\rvert / \\lvert S \\rvert$ and $p_{c|i}$ for the class proportions in child $i$, note $p_c = \\sum_i w_i p_{c|i}$, so"
                    },
                    {
                        "tex": "\\text{IG} = \\sum_i w_i \\sum_c p_{c|i}\\log_2\\frac{p_{c|i}}{p_c} = \\sum_i w_i \\, D_{\\text{KL}}\\big( p_{\\cdot|i} \\,\\Vert\\, p \\big)."
                    },
                    {
                        "p": "Each term is a KL divergence, and KL divergence is non-negative by Jensen's inequality (Gibbs' inequality): for distributions $q, p$,"
                    },
                    {
                        "tex": "-D_{\\text{KL}}(q \\Vert p) = \\sum_c q_c \\log_2\\frac{p_c}{q_c} \\le \\log_2 \\sum_c q_c \\frac{p_c}{q_c} = \\log_2 1 = 0."
                    },
                    {
                        "p": "Since the $w_i$ are non-negative, $\\text{IG} \\ge 0$."
                    },
                    {
                        "p": "Equality holds exactly when every $D_{\\text{KL}}(p_{\\cdot|i} \\Vert p) = 0$, i.e. when every child has the same class distribution as the parent — the split carries no information about the label."
                    },
                    {
                        "p": "One caution: non-negativity means a greedy algorithm never *increases* impurity by splitting, which is what makes greedy growth sound locally. It does not make it globally optimal — a split with zero immediate gain can be the necessary first step to a perfect two-level tree (XOR is the standard example, where every single-feature split has $\\text{IG} = 0$). Finding the optimal tree is NP-hard, so greedy plus pruning is the practical compromise."
                    }
                ]
            },
            {
                "id": "17.4",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Compute the Gini impurity of the parent and of both children for the same split, and compute the Gini gain. Comment on how it compares with the entropy criterion."
                    }
                ],
                "answer": [
                    {
                        "p": "Parent: $G(S) = 1 - (0.5^2 + 0.5^2) = 1 - 0.5 = 0.5$."
                    },
                    {
                        "tex": "G(S_L) = 1 - \\left( \\tfrac{9}{16} + \\tfrac{1}{16} \\right) = \\tfrac{6}{16} = 0.375, \\qquad G(S_R) = 1 - \\left( \\tfrac{1}{64} + \\tfrac{49}{64} \\right) = \\tfrac{14}{64} = 0.21875."
                    },
                    {
                        "p": "Weighted child impurity is $0.6(0.375) + 0.4(0.21875) = 0.225 + 0.0875 = 0.3125$, so"
                    },
                    {
                        "tex": "\\text{Gini gain} = 0.5 - 0.3125 = 0.1875."
                    },
                    {
                        "p": "The numerical value differs from the $0.296$ bits of Part 2 — the two criteria are on different scales, with Gini bounded by $1 - 1/C$ and entropy by $\\log_2 C$, but both are maximized at the uniform distribution, both vanish on pure nodes, and both are strictly concave. In practice they select the same split the overwhelming majority of the time, and published comparisons find no consistent accuracy difference."
                    },
                    {
                        "p": "The mild differences: Gini tends to isolate the largest class into a pure branch, while entropy slightly favours more balanced splits. Gini is also cheaper, needing no logarithm, which is why it is the default in scikit-learn's $\\texttt{DecisionTreeClassifier}$. Note $G$ is the first-order Taylor approximation of $H$ (in nats) around the uniform distribution, which explains the close agreement."
                    }
                ]
            },
            {
                "id": "17.5",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Explain why a decision tree grown to full depth is guaranteed to overfit, and describe two distinct remedies."
                    }
                ],
                "answer": [
                    {
                        "p": "A tree grown without a stopping rule keeps splitting until every leaf is pure, which (absent contradictory duplicates) means every leaf contains examples of one class — often a single example. Training error is then $0$, exactly as with $1$-NN in Problem 16, Part 5, and for the same reason: the model has memorized. The final splits are driven by one or two examples each, so they encode noise rather than structure, and the deep boundary is extremely sensitive to the particular sample. This is the high-variance end of Problem 14, Part 2."
                    },
                    {
                        "p": "Remedy 1: constrain or prune the single tree. Pre-pruning caps growth via $\\texttt{max\\_depth}$, $\\texttt{min\\_samples\\_leaf}$, or a minimum-gain threshold. Post-pruning grows the full tree and then collapses subtrees that do not pay for themselves on validation data (cost-complexity pruning minimizes $\\text{error} + \\alpha \\cdot |\\text{leaves}|$). Post-pruning is generally the stronger of the two, because pre-pruning can stop early at a zero-gain split that would have led somewhere useful."
                    },
                    {
                        "p": "Remedy 2: ensemble. A random forest averages many deep trees, each grown on a bootstrap sample using a random feature subset at each split. Averaging $B$ predictors with pairwise correlation $\\rho$ reduces variance to"
                    },
                    {
                        "tex": "\\rho\\sigma^2 + \\frac{1 - \\rho}{B}\\sigma^2,"
                    },
                    {
                        "p": "so the gain depends on making the trees *decorrelated*, which is precisely what the random feature subsetting is for, and why it matters more than the bootstrap. Each tree keeps its low bias while the average sheds most of the variance. Gradient boosting attacks the problem from the opposite direction, combining many deliberately high-bias shallow trees to reduce bias instead."
                    }
                ]
            },
            {
                "id": "17.6",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "A dataset contains a unique identifier column (a distinct integer per row). What happens if it is left in when training a decision tree with information gain?"
                    },
                    {
                        "choices": [
                            "A. It is ignored, since it has no relationship with the target.",
                            "B. It is likely to be chosen as the first split, giving perfect training accuracy and no generalization.",
                            "C. It causes the tree to fail to build, because the feature is not categorical.",
                            "D. It reduces training accuracy but improves test accuracy through regularization.",
                            "E. It has the same effect as adding a constant column."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "A high-cardinality identifier can split the data into singleton leaves, each perfectly pure, so its information gain is the maximum possible — it reduces entropy from $H(S)$ all the way to $0$. The greedy criterion will therefore prefer it over every genuinely predictive feature."
                    },
                    {
                        "p": "The resulting tree is a lookup table: perfect on training data, useless on any new row whose ID it has never seen. This is the classic pathology of information gain, and it generalizes to any high-cardinality feature — postcodes, user IDs, timestamps at full resolution."
                    },
                    {
                        "p": "The standard fix is the *gain ratio*, which normalizes by the split information $-\\sum_i w_i \\log_2 w_i$; a split into $N$ singletons has split information $\\log_2 N$, which penalizes it heavily. This is what C4.5 uses. Binary CART trees are less exposed since they split on thresholds rather than on all values at once, but the safest fix is simply to drop identifier columns before training."
                    },
                    {
                        "result": "B. It is likely to be chosen first, giving perfect training accuracy and no generalization."
                    }
                ]
            },
            {
                "id": "17.7",
                "kind": "coding",
                "requirement": "Do not use scikit-learn. Do not use any loop over examples.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "y_left = np.array([1]*9 + [0]*3)",
                                "y_right = np.array([1]*1 + [0]*7)"
                            ]
                        }
                    },
                    {
                        "p": "Write a function $\\texttt{entropy(y)}$ returning the entropy in bits of a label array, then use it to reproduce the information gain from Part 2."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "def entropy(y):",
                                "    counts = np.bincount(y)",
                                "    p = counts[counts > 0] / y.size      # drop empty classes: 0*log0 = 0",
                                "    return -(p * np.log2(p)).sum()",
                                "",
                                "y_parent = np.concatenate([y_left, y_right])",
                                "n, nl, nr = y_parent.size, y_left.size, y_right.size",
                                "ig = entropy(y_parent) - (nl / n) * entropy(y_left) - (nr / n) * entropy(y_right)",
                                "print(ig)    # 0.29580..."
                            ]
                        }
                    },
                    {
                        "p": "$\\texttt{np.bincount}$ tallies all class counts in one pass. The mask $\\texttt{counts > 0}$ implements the $0\\log_2 0 = 0$ convention: without it, an absent class contributes $0 \\times \\log_2 0 = 0 \\times (-\\infty) = \\texttt{nan}$, which would make every pure node report $\\texttt{nan}$ instead of $0$ — a bug that silently disables the stopping criterion of a tree builder."
                    },
                    {
                        "p": "The printed value $0.2958$ matches the hand computation of Part 2. Note $\\texttt{np.bincount}$ requires non-negative integer labels; for arbitrary labels use $\\texttt{np.unique(y, return\\_counts=True)}$ instead."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-kmeans-lloyd",
        "moduleId": "k-means-clustering",
        "title": "k-Means, Lloyd's Algorithm, and Why It Converges",
        "difficulty": "Medium",
        "minutes": 45,
        "overview": [
            "Prove both steps of Lloyd's algorithm decrease the distortion, run one iteration by hand, and explain why it still lands on the wrong clustering."
        ],
        "setup": [
            {
                "p": "Given points $x_0, \\dots, x_{N-1} \\in \\mathbb{R}^d$, k-means seeks assignments $z_n \\in \\{0, \\dots, K-1\\}$ and centroids $\\mu_0, \\dots, \\mu_{K-1}$ minimizing the distortion"
            },
            {
                "tex": "J(z, \\mu) = \\sum_{n=0}^{N-1} \\big\\lVert x_n - \\mu_{z_n} \\big\\rVert_2^2."
            },
            {
                "p": "Lloyd's algorithm alternates two steps until the assignments stop changing:"
            },
            {
                "olist": [
                    "Assignment: $z_n \\leftarrow \\arg\\min_k \\lVert x_n - \\mu_k \\rVert_2^2$ with $\\mu$ held fixed.",
                    "Update: $\\mu_k \\leftarrow$ the mean of the points currently assigned to cluster $k$, with $z$ held fixed."
                ]
            }
        ],
        "parts": [
            {
                "id": "18.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that for fixed assignments, the centroid minimizing $J$ is the mean of the assigned points."
                    }
                ],
                "answer": [
                    {
                        "p": "With $z$ fixed, $J$ separates over clusters, so we can minimize each independently. Let $S_k = \\{ n : z_n = k \\}$ with $\\lvert S_k \\rvert = m_k > 0$, and consider"
                    },
                    {
                        "tex": "J_k(\\mu_k) = \\sum_{n \\in S_k}\\lVert x_n - \\mu_k \\rVert_2^2."
                    },
                    {
                        "p": "Take the gradient with respect to $\\mu_k$ and set it to zero:"
                    },
                    {
                        "tex": "\\nabla_{\\mu_k} J_k = \\sum_{n \\in S_k} -2\\big( x_n - \\mu_k \\big) = 0 \\ \\Longrightarrow \\ \\sum_{n \\in S_k} x_n = m_k \\mu_k \\ \\Longrightarrow \\ \\mu_k = \\frac{1}{m_k}\\sum_{n \\in S_k} x_n."
                    },
                    {
                        "p": "This stationary point is the global minimum for that cluster because $J_k$ is a sum of convex quadratics, with Hessian $2m_k I \\succ 0$, hence strictly convex."
                    },
                    {
                        "p": "So the update step is not a heuristic. It is the exact minimizer of $J$ over $\\mu$ given $z$. Note this is where the squared Euclidean distance is load-bearing: with $\\ell_1$ distance the optimal centre would be the coordinatewise median (giving k-medians), and for a general metric there may be no closed form at all."
                    }
                ]
            },
            {
                "id": "18.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that Lloyd's algorithm terminates in a finite number of iterations."
                    }
                ],
                "answer": [
                    {
                        "p": "The proof has two parts: the objective never increases, and only finitely many states exist."
                    },
                    {
                        "p": "Monotonicity. Write $J(z^{(t)}, \\mu^{(t)})$ for the objective after iteration $t$. The assignment step chooses, for each $n$ independently, the $k$ minimizing $\\lVert x_n - \\mu_k\\rVert^2$ with $\\mu$ fixed, so it cannot increase any term:"
                    },
                    {
                        "tex": "J\\big(z^{(t+1)}, \\mu^{(t)}\\big) \\le J\\big(z^{(t)}, \\mu^{(t)}\\big)."
                    },
                    {
                        "p": "The update step replaces each $\\mu_k$ with the exact minimizer over $\\mu$ for the current assignments, by Part 1, so it cannot increase $J$ either:"
                    },
                    {
                        "tex": "J\\big(z^{(t+1)}, \\mu^{(t+1)}\\big) \\le J\\big(z^{(t+1)}, \\mu^{(t)}\\big)."
                    },
                    {
                        "p": "Chaining the two gives $J(z^{(t+1)}, \\mu^{(t+1)}) \\le J(z^{(t)}, \\mu^{(t)})$: the distortion is non-increasing at every iteration. This is coordinate descent on $J$, alternately exact in each block of variables."
                    },
                    {
                        "p": "Finiteness. There are at most $K^N$ possible assignments $z$, a finite number, and $\\mu$ is fully determined by $z$ through the update step. So the algorithm visits points of a finite set with non-increasing objective value. If an assignment ever repeated after a strict decrease we would have $J < J$, a contradiction; hence no assignment can recur, and the algorithm must reach an iteration where $z$ is unchanged — at which point it has terminated."
                    },
                    {
                        "p": "The bound $K^N$ is astronomically loose; in practice Lloyd's algorithm converges in tens of iterations. But note what is proved: convergence to a *fixed point*, not to the global minimum. That distinction is Part 3."
                    }
                ]
            },
            {
                "id": "18.3",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Part 2 proves the algorithm terminates. Explain why it may nonetheless return a poor clustering, and describe the standard mitigations."
                    }
                ],
                "answer": [
                    {
                        "p": "The proof only shows $J$ decreases to a point where neither step can improve it — a local minimum of a non-convex objective. The global problem is NP-hard, and the fixed point reached depends entirely on the initialization. A classic failure is two well-separated blobs that both receive a centroid, while a third blob shares a centroid with one of them: no single reassignment or centroid move improves $J$, so the algorithm stops there."
                    },
                    {
                        "list": [
                            "Multiple restarts. Run from several random initializations and keep the run with the lowest final $J$. This is why scikit-learn's default is $\\texttt{n\\_init=10}$.",
                            "k-means++ initialization. Choose the first centre uniformly, then each subsequent centre with probability proportional to its squared distance from the nearest existing centre. This spreads the initial centres apart and yields an expected distortion within $O(\\log K)$ of optimal before a single Lloyd iteration runs."
                        ]
                    },
                    {
                        "p": "Two further limitations are structural rather than algorithmic. Because the objective is squared Euclidean distance from a single centre, k-means implicitly assumes clusters are roughly spherical and comparable in size — it cannot recover elongated or nested shapes, where Gaussian mixtures or spectral clustering do better. And $K$ must be chosen in advance, typically by the elbow of $J$ against $K$ or by silhouette score, neither of which is decisive."
                    }
                ]
            },
            {
                "id": "18.4",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Run one full iteration of Lloyd's algorithm on the one-dimensional dataset $\\{1, 2, 3, 10, 11, 12\\}$ with $K = 2$ and initial centroids $\\mu_0 = 2$, $\\mu_1 = 4$. Report the assignments, the updated centroids, and the distortion before and after."
                    }
                ],
                "answer": [
                    {
                        "p": "Assignment step. Each point goes to the nearer centroid; the midpoint of $\\mu_0 = 2$ and $\\mu_1 = 4$ is $3$, so points below $3$ go to cluster $0$ and above to cluster $1$ (the tie at $3$ is equidistant, and either convention gives the same result here — assign it to cluster $1$)."
                    },
                    {
                        "tex": "S_0 = \\{1, 2\\}, \\qquad S_1 = \\{3, 10, 11, 12\\}."
                    },
                    {
                        "p": "Distortion with the original centroids:"
                    },
                    {
                        "tex": "J = (1-2)^2 + (2-2)^2 + (3-4)^2 + (10-4)^2 + (11-4)^2 + (12-4)^2 = 1 + 0 + 1 + 36 + 49 + 64 = 151."
                    },
                    {
                        "p": "Update step. Take the means of the assigned points:"
                    },
                    {
                        "tex": "\\mu_0 = \\frac{1 + 2}{2} = 1.5, \\qquad \\mu_1 = \\frac{3 + 10 + 11 + 12}{4} = 9."
                    },
                    {
                        "p": "Distortion after the update:"
                    },
                    {
                        "tex": "J = (1-1.5)^2 + (2-1.5)^2 + (3-9)^2 + (10-9)^2 + (11-9)^2 + (12-9)^2 = 0.25 + 0.25 + 36 + 1 + 4 + 9 = 50.5,"
                    },
                    {
                        "p": "a large decrease, consistent with Part 2."
                    },
                    {
                        "p": "The next iteration reassigns $3$ to cluster $0$ (since $\\lvert 3 - 1.5 \\rvert = 1.5 < 6 = \\lvert 3 - 9\\rvert$), giving $S_0 = \\{1,2,3\\}$, $S_1 = \\{10,11,12\\}$, centroids $2$ and $11$, and $J = 2 + 2 = 4$. A third iteration changes nothing, so the algorithm has converged — here to the global optimum."
                    }
                ]
            },
            {
                "id": "18.5",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Which of the following tasks is an example of unsupervised learning?"
                    },
                    {
                        "choices": [
                            "A. Predicting house prices given historical data and labeled prices.",
                            "B. Classifying emails as spam or not spam.",
                            "C. Grouping customers based on purchasing behavior without predefined labels.",
                            "D. Predicting whether a tumor is malignant or benign.",
                            "E. Recognizing handwritten digits using labeled images."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Unsupervised learning discovers structure in inputs with no target variable. Option C provides only purchasing behavior and asks for groups — exactly the k-means setting, where the cluster labels are outputs of the algorithm rather than inputs to it."
                    },
                    {
                        "p": "Every other option names a label that is given during training: prices (A, regression), spam flags (B), diagnoses (D), and digit identities (E) are all supervised. The tell is the phrase \"without predefined labels\"."
                    },
                    {
                        "p": "Worth noting is that the same raw data can pose either kind of problem: customer records with a churn flag give a supervised task, and the identical records without it give a clustering task. What determines the category is the presence of a target, not the data."
                    },
                    {
                        "result": "C. Grouping customers based on purchasing behavior without predefined labels."
                    }
                ]
            },
            {
                "id": "18.6",
                "kind": "coding",
                "requirement": "Do not use scikit-learn. Do not use any loop over data points (a loop over the small number of iterations is fine).",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "X = np.concatenate([rng.normal(0, 1, (100, 2)), rng.normal(6, 1, (100, 2))])",
                                "K = 2",
                                "mu = X[rng.choice(len(X), K, replace=False)]"
                            ]
                        }
                    },
                    {
                        "p": "Implement the assignment and update steps in a vectorized way, and give a correct stopping condition."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "for _ in range(100):",
                                "    # assignment: (N, K) squared distances via broadcasting",
                                "    d2 = ((X[:, None, :] - mu[None, :, :]) ** 2).sum(axis=2)",
                                "    z = d2.argmin(axis=1)",
                                "",
                                "    # update: mean of each cluster, leaving empty clusters in place",
                                "    new_mu = np.array([X[z == k].mean(axis=0) if np.any(z == k) else mu[k]",
                                "                       for k in range(K)])",
                                "",
                                "    if np.array_equal(new_mu, mu):    # assignments can no longer change",
                                "        break",
                                "    mu = new_mu"
                            ]
                        }
                    },
                    {
                        "p": "The assignment step uses $\\texttt{X[:, None, :] - mu[None, :, :]}$ to broadcast into an $(N, K, d)$ array of differences, summing the last axis to get all $NK$ squared distances at once. For large $N$ and $K$ the expansion of Problem 16, Part 6 is preferable, since this materializes $NKd$ intermediate values."
                    },
                    {
                        "p": "Two correctness details. Stopping on unchanged *centroids* (or unchanged assignments) is the right condition — stopping when $J$ changes by less than a tolerance is weaker, because Part 2 guarantees exact termination, so no tolerance is needed. And empty clusters must be handled explicitly: $\\texttt{X[z == k].mean()}$ over an empty selection returns $\\texttt{nan}$ with a warning, and a single $\\texttt{nan}$ centroid poisons all subsequent distances. Keeping the old centroid is the simplest repair; reseeding it at the point furthest from its centroid is the better one."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-pca-variance",
        "moduleId": "principal-component-analysis",
        "title": "PCA from Variance Maximization",
        "difficulty": "Hard",
        "minutes": 50,
        "overview": [
            "Derive the first principal component two ways, by maximizing variance and by minimizing reconstruction error, then prove the two agree."
        ],
        "setup": [
            {
                "p": "Let $x_0, \\dots, x_{N-1} \\in \\mathbb{R}^d$ be data points that have already been centered, so $\\sum_n x_n = 0$. Collect them as the rows of $X \\in \\mathbb{R}^{N \\times d}$ and define the sample covariance"
            },
            {
                "tex": "C = \\frac{1}{N}X^\\top X \\in \\mathbb{R}^{d \\times d}."
            },
            {
                "p": "A unit vector $w \\in \\mathbb{R}^d$ defines the projection $t_n = w^\\top x_n$ of each point onto the direction $w$."
            }
        ],
        "parts": [
            {
                "id": "19.1",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Prove that the projections $t_n = w^\\top x_n$ have mean zero, and that their variance is $w^\\top C w$."
                    }
                ],
                "answer": [
                    {
                        "p": "Mean. Linearity of the sum and the centring assumption give"
                    },
                    {
                        "tex": "\\frac{1}{N}\\sum_{n} t_n = \\frac{1}{N}\\sum_n w^\\top x_n = w^\\top \\left( \\frac{1}{N}\\sum_n x_n \\right) = w^\\top 0 = 0."
                    },
                    {
                        "p": "Variance. Since the mean is zero, the variance is the mean square:"
                    },
                    {
                        "tex": "\\frac{1}{N}\\sum_n t_n^2 = \\frac{1}{N}\\sum_n \\big( w^\\top x_n \\big)\\big( x_n^\\top w \\big) = w^\\top \\left( \\frac{1}{N}\\sum_n x_n x_n^\\top \\right) w = w^\\top C w,"
                    },
                    {
                        "p": "using that $\\frac{1}{N}\\sum_n x_n x_n^\\top = \\frac{1}{N}X^\\top X = C$."
                    },
                    {
                        "p": "Centring is not optional. If the data have a nonzero mean $\\bar{x}$, then $w^\\top C w$ measures the second moment rather than the variance, and the leading \"principal component\" will simply point toward $\\bar{x}$ — capturing where the data are rather than how they vary. This is the most common PCA implementation bug, and it also explains why $C$ is positive semidefinite: $w^\\top C w$ is a variance, hence non-negative for every $w$."
                    }
                ]
            },
            {
                "id": "19.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "The first principal component is the unit vector maximizing the projected variance:"
                    },
                    {
                        "tex": "w_1 = \\arg\\max_{\\lVert w \\rVert_2 = 1} \\ w^\\top C w."
                    },
                    {
                        "p": "Using Lagrange multipliers, prove that $w_1$ is the eigenvector of $C$ with the largest eigenvalue, and that the maximum value is that eigenvalue."
                    }
                ],
                "answer": [
                    {
                        "p": "Form the Lagrangian with the constraint $w^\\top w = 1$:"
                    },
                    {
                        "tex": "\\mathcal{L}(w, \\lambda) = w^\\top C w - \\lambda\\big( w^\\top w - 1 \\big)."
                    },
                    {
                        "p": "Setting the gradient with respect to $w$ to zero, using $\\nabla_w (w^\\top C w) = 2Cw$ for symmetric $C$ (Problem 5, Part 5):"
                    },
                    {
                        "tex": "\\nabla_w \\mathcal{L} = 2Cw - 2\\lambda w = 0 \\ \\Longrightarrow \\ Cw = \\lambda w."
                    },
                    {
                        "p": "So every stationary point is an eigenvector of $C$, and $\\lambda$ is the corresponding eigenvalue — the Lagrange multiplier turns out to *be* the eigenvalue rather than an artefact."
                    },
                    {
                        "p": "To identify which eigenvector maximizes, evaluate the objective at a stationary point:"
                    },
                    {
                        "tex": "w^\\top C w = w^\\top(\\lambda w) = \\lambda\\, w^\\top w = \\lambda."
                    },
                    {
                        "p": "The objective value at each candidate is exactly its eigenvalue, so the maximum is attained at the largest eigenvalue $\\lambda_1$, with $w_1$ its unit eigenvector, and $\\max_{\\lVert w\\rVert = 1} w^\\top C w = \\lambda_1$."
                    },
                    {
                        "p": "Subsequent components follow by the same argument with the added constraint $w^\\top w_1 = 0$, which restricts the search to the orthogonal complement and yields $w_2$ as the eigenvector of the second-largest eigenvalue, and so on. Orthogonality of the components comes for free from Problem 3, Part 5, since $C$ is symmetric. The general statement is the Rayleigh quotient characterization: $\\lambda_{\\min} \\le \\frac{w^\\top C w}{w^\\top w} \\le \\lambda_{\\max}$ for every nonzero $w$."
                    }
                ]
            },
            {
                "id": "19.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "An alternative derivation minimizes reconstruction error: find the unit $w$ minimizing"
                    },
                    {
                        "tex": "E(w) = \\sum_{n=0}^{N-1} \\big\\lVert x_n - (w^\\top x_n)w \\big\\rVert_2^2,"
                    },
                    {
                        "p": "the total squared length of the residuals after projecting onto $w$. Prove that this gives the same $w_1$ as Part 2."
                    }
                ],
                "answer": [
                    {
                        "p": "By Problem 1, Part 5, applied to each $x_n$ with the unit vector $w$, the squared residual is"
                    },
                    {
                        "tex": "\\big\\lVert x_n - (w^\\top x_n)w \\big\\rVert_2^2 = \\lVert x_n \\rVert_2^2 - \\big( w^\\top x_n \\big)^2."
                    },
                    {
                        "p": "Summing over $n$:"
                    },
                    {
                        "tex": "E(w) = \\sum_n \\lVert x_n \\rVert_2^2 - \\sum_n \\big(w^\\top x_n\\big)^2 = \\underbrace{\\sum_n \\lVert x_n \\rVert_2^2}_{\\text{does not depend on } w} - N\\, w^\\top C w,"
                    },
                    {
                        "p": "where the last step uses Part 1."
                    },
                    {
                        "p": "The first term is a constant, so minimizing $E(w)$ is identical to maximizing $w^\\top C w$ — the same problem solved in Part 2. Therefore the minimizer is $w_1$, and the minimum reconstruction error is $\\sum_n \\lVert x_n\\rVert^2 - N\\lambda_1$."
                    },
                    {
                        "p": "The two views are one identity: total variance is fixed, so every unit of variance you capture in the projection is a unit of squared error you remove from the residual. \"Maximize variance explained\" and \"minimize reconstruction error\" are literally the same objective read from opposite ends, which is what the Pythagorean identity of Problem 1, Part 5 says."
                    },
                    {
                        "p": "This equivalence also explains the linear-autoencoder result: an autoencoder with a linear bottleneck of width $r$ trained on squared reconstruction loss recovers exactly the subspace spanned by the top $r$ principal components (though not necessarily the individual axes, since any basis of that subspace achieves the same loss)."
                    }
                ]
            },
            {
                "id": "19.4",
                "kind": "derivation",
                "requirement": "Reasoning is required. Coding is not needed.",
                "prompt": [
                    {
                        "p": "Relate the eigenvalues of $C$ to the singular values of $X$, and explain why implementations compute the SVD of $X$ rather than eigendecomposing $C$."
                    }
                ],
                "answer": [
                    {
                        "p": "Let $X = U\\Sigma V^\\top$. Then"
                    },
                    {
                        "tex": "C = \\frac{1}{N}X^\\top X = \\frac{1}{N}V\\Sigma^2 V^\\top,"
                    },
                    {
                        "p": "so the eigenvectors of $C$ are the right singular vectors $v_i$ of $X$, and the eigenvalues are $\\lambda_i = \\sigma_i^2/N$. The principal components are the columns of $V$; the projections (scores) are $XV = U\\Sigma$."
                    },
                    {
                        "p": "Why the SVD is preferred: forming $X^\\top X$ squares the condition number, $\\kappa(X^\\top X) = \\kappa(X)^2$, exactly as in Problem 11, Part 7. Small singular values, precisely the trailing components, lose their precision entirely, and if $\\sigma_i$ falls below the square root of machine epsilon relative to $\\sigma_1$, the corresponding $\\lambda_i$ is numerically indistinguishable from zero. Rounding can even make it slightly negative, which is impossible for a true covariance eigenvalue and will break any code that takes a square root of it."
                    },
                    {
                        "p": "There is also a cost argument. Forming $C$ costs $O(Nd^2)$ and eigendecomposing it $O(d^3)$, which is prohibitive when $d \\gg N$ — for $10{,}000$-pixel images with $500$ samples, $C$ is $10^8$ entries. A thin or truncated SVD of $X$ avoids ever materializing $C$, and randomized SVD extracts the top $r$ components in $O(Ndr)$."
                    }
                ]
            },
            {
                "id": "19.5",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "Which statement correctly describes Uniform Manifold Approximation and Projection (UMAP), a nonlinear alternative to PCA?"
                    },
                    {
                        "choices": [
                            "A. UMAP preserves all pairwise distances exactly.",
                            "B. UMAP prioritizes preserving local neighborhood structure over global distances.",
                            "C. UMAP guarantees linear projections of the data.",
                            "D. UMAP minimizes reconstruction error like PCA.",
                            "E. UMAP forces all clusters to have equal size."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "UMAP builds a weighted graph of each point's nearest neighbors and then optimizes a low-dimensional layout whose neighborhood graph matches it. Its objective is therefore about *who is near whom*, not about metric distances, so local structure is preserved at the expense of global geometry."
                    },
                    {
                        "p": "The others are all false and each names a property of a different method. A is impossible in general — no dimension reduction can preserve all pairwise distances (that is classical MDS's goal, achieved only approximately). C describes PCA, which is linear; UMAP is explicitly nonlinear. D describes PCA and autoencoders; UMAP has no decoder and no reconstruction term. E is simply not a property of any of these."
                    },
                    {
                        "p": "The practical consequence is a warning about reading UMAP plots: cluster *sizes* and inter-cluster *distances* in the embedding are largely artefacts of the algorithm and its hyperparameters ($\\texttt{n\\_neighbors}$, $\\texttt{min\\_dist}$), so they should not be interpreted quantitatively. What is trustworthy is which points group together. PCA is the opposite trade — it preserves global variance structure faithfully but cannot unfold a curved manifold at all."
                    },
                    {
                        "result": "B. UMAP prioritizes local neighborhood structure over global distances."
                    }
                ]
            },
            {
                "id": "19.6",
                "kind": "coding",
                "requirement": "You may use np.linalg.svd. Do not use scikit-learn and do not use any loop.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "X_raw = rng.normal(size=(200, 5)) @ rng.normal(size=(5, 20)) + 10.0",
                                "r = 3"
                            ]
                        }
                    },
                    {
                        "p": "Compute the top $r$ principal components and the projected scores, and report the fraction of total variance they explain."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "X = X_raw - X_raw.mean(axis=0)          # centring is mandatory (Part 1)",
                                "U, s, Vt = np.linalg.svd(X, full_matrices=False)",
                                "",
                                "components = Vt[:r]                     # (r, d): the principal directions",
                                "scores = U[:, :r] * s[:r]               # (N, r): equals X @ components.T",
                                "",
                                "var = s ** 2                            # proportional to the eigenvalues of C",
                                "explained = var[:r].sum() / var.sum()",
                                "print(explained)                        # ~1.0 here: X_raw has rank 5"
                            ]
                        }
                    },
                    {
                        "p": "Three points. Centring with $\\texttt{mean(axis=0)}$ subtracts the per-feature mean; skipping it makes the first component point at the offset $10.0$ and wastes a component on it. Computing the scores as $\\texttt{U[:, :r] * s[:r]}$ reuses factors already available rather than recomputing $\\texttt{X @ components.T}$ — the two are equal since $XV = U\\Sigma$. And the explained-variance ratio uses $\\sigma_i^2$; the $1/N$ from Part 4 cancels in the ratio, so it need not appear."
                    },
                    {
                        "p": "For this data $\\texttt{X\\_raw}$ was built as a $200 \\times 5$ matrix times a $5 \\times 20$ matrix, so it has rank $5$ and only five nonzero singular values. Taking $r = 3$ recovers most but not all of the variance; taking $r = 5$ would give exactly $1.0$, with $\\sigma_6$ onward at the level of floating-point noise. Plotting the cumulative ratio against $r$ is the standard way to pick $r$."
                    }
                ]
            }
        ]
    },
    {
        "id": "theory-mlp-backprop-init",
        "moduleId": "neural-networks-perceptrons-mlps-activations",
        "title": "MLPs: Parameter Counting, Backpropagation, and Initialization",
        "difficulty": "Hard",
        "minutes": 55,
        "overview": [
            "Count an MLP's parameters, derive the backpropagation recursions, and derive the weight initialization that keeps signal variance stable with depth."
        ],
        "setup": [
            {
                "p": "Consider a fully connected network with $L$ layers. Layer $\\ell$ maps an input of width $n_{\\ell-1}$ to an output of width $n_\\ell$ by"
            },
            {
                "tex": "z^{(\\ell)} = W^{(\\ell)} a^{(\\ell-1)} + b^{(\\ell)}, \\qquad a^{(\\ell)} = \\phi\\big( z^{(\\ell)} \\big),"
            },
            {
                "p": "with $a^{(0)} = x$ the input and $\\phi$ applied elementwise."
            }
        ],
        "parts": [
            {
                "id": "20.1",
                "kind": "computation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Give the shapes of $W^{(\\ell)}$ and $b^{(\\ell)}$, and the total number of learnable parameters of the network. Evaluate it for widths $(n_0, n_1, n_2, n_3) = (784, 256, 128, 10)$."
                    }
                ],
                "answer": [
                    {
                        "p": "For the matrix product to be defined, $W^{(\\ell)} \\in \\mathbb{R}^{n_\\ell \\times n_{\\ell-1}}$ and $b^{(\\ell)} \\in \\mathbb{R}^{n_\\ell}$, so layer $\\ell$ has $n_\\ell n_{\\ell-1} + n_\\ell = n_\\ell(n_{\\ell-1} + 1)$ parameters and the total is"
                    },
                    {
                        "tex": "\\sum_{\\ell=1}^{L} n_\\ell\\big(n_{\\ell-1} + 1\\big)."
                    },
                    {
                        "p": "For the given widths:"
                    },
                    {
                        "list": [
                            "Layer 1: $256 \\times 784 + 256 = 200{,}704 + 256 = 200{,}960$.",
                            "Layer 2: $128 \\times 256 + 128 = 32{,}768 + 128 = 32{,}896$.",
                            "Layer 3: $10 \\times 128 + 10 = 1{,}280 + 10 = 1{,}290$."
                        ]
                    },
                    {
                        "tex": "\\text{Total} = 200{,}960 + 32{,}896 + 1{,}290 = 235{,}146."
                    },
                    {
                        "p": "Note where the parameters live: the first layer holds $85\\%$ of them, purely because the input is wide. This is the standard motivation for convolutional layers on image input — weight sharing replaces that dense $784 \\times 256$ block with a handful of small kernels. The official paper's Part 1.3.1 asked for exactly this count \"ignoring the bias term\", so read the instruction carefully: dropping biases here would give $234{,}752$."
                    }
                ]
            },
            {
                "id": "20.2",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Let $L$ be a scalar loss and write $\\delta^{(\\ell)} = \\partial L / \\partial z^{(\\ell)}$. Derive the backpropagation recursions for $\\delta^{(\\ell)}$, $\\partial L/\\partial W^{(\\ell)}$, and $\\partial L/\\partial b^{(\\ell)}$."
                    }
                ],
                "answer": [
                    {
                        "p": "Start at the output. For softmax with cross-entropy, Problem 6, Part 3 gives $\\delta^{(L)} = p - y$ directly."
                    },
                    {
                        "p": "Recursion. The loss depends on $z^{(\\ell)}$ only through $a^{(\\ell)} = \\phi(z^{(\\ell)})$ and then through $z^{(\\ell+1)} = W^{(\\ell+1)}a^{(\\ell)} + b^{(\\ell+1)}$. Applying the chain rule in two steps,"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial a^{(\\ell)}} = \\big(W^{(\\ell+1)}\\big)^\\top \\delta^{(\\ell+1)}, \\qquad \\delta^{(\\ell)} = \\frac{\\partial L}{\\partial a^{(\\ell)}} \\odot \\phi'\\big(z^{(\\ell)}\\big),"
                    },
                    {
                        "p": "where $\\odot$ is the elementwise product, appearing because $\\phi$ acts coordinatewise so its Jacobian is diagonal. Combining,"
                    },
                    {
                        "tex": "\\delta^{(\\ell)} = \\Big( \\big(W^{(\\ell+1)}\\big)^\\top \\delta^{(\\ell+1)} \\Big) \\odot \\phi'\\big(z^{(\\ell)}\\big)."
                    },
                    {
                        "p": "Parameter gradients. Since $z^{(\\ell)}_i = \\sum_j W^{(\\ell)}_{ij}a^{(\\ell-1)}_j + b^{(\\ell)}_i$, we have $\\partial z^{(\\ell)}_i/\\partial W^{(\\ell)}_{ij} = a^{(\\ell-1)}_j$ and $\\partial z^{(\\ell)}_i / \\partial b^{(\\ell)}_i = 1$, so"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial W^{(\\ell)}} = \\delta^{(\\ell)}\\big(a^{(\\ell-1)}\\big)^\\top, \\qquad \\frac{\\partial L}{\\partial b^{(\\ell)}} = \\delta^{(\\ell)}."
                    },
                    {
                        "p": "Check the shapes: $\\delta^{(\\ell)}$ is $n_\\ell \\times 1$ and $a^{(\\ell-1)}$ is $n_{\\ell-1} \\times 1$, so the outer product is $n_\\ell \\times n_{\\ell-1}$ — the shape of $W^{(\\ell)}$, as it must be."
                    },
                    {
                        "p": "Two observations. The transpose $\\big(W^{(\\ell+1)}\\big)^\\top$ is the vector-Jacobian product of Problem 5, Part 7, confirming that backpropagation is just reverse-mode differentiation. And the forward activations $a^{(\\ell-1)}$ and pre-activations $z^{(\\ell)}$ both appear in the backward pass, which is why training requires storing them — the memory cost of a deep network, and the reason gradient checkpointing trades recomputation for memory."
                    }
                ]
            },
            {
                "id": "20.3",
                "kind": "derivation",
                "requirement": "A complete derivation is required.",
                "prompt": [
                    {
                        "p": "Consider the transformation $y = \\sum_{c=0}^{C-1} w_c x_c$, where $x_0, \\dots, x_{C-1}$ and $w_0, \\dots, w_{C-1}$ are all independent random variables with $\\mathbb{E}[w_c] = \\mathbb{E}[x_c] = 0$, $\\operatorname{Var}[w_c] = \\sigma_w^2$, and $\\operatorname{Var}[x_c] = \\sigma^2$."
                    },
                    {
                        "p": "We want $y$ to have the same variance as each input $x_c$, that is $\\operatorname{Var}[y] = \\sigma^2$. Compute the $\\sigma_w$ that achieves this."
                    }
                ],
                "answer": [
                    {
                        "p": "Each term $w_c x_c$ is a product of independent mean-zero variables, so its mean is $\\mathbb{E}[w_c]\\mathbb{E}[x_c] = 0$ and its variance is"
                    },
                    {
                        "tex": "\\operatorname{Var}[w_c x_c] = \\mathbb{E}\\big[w_c^2 x_c^2\\big] - \\big(\\mathbb{E}[w_c x_c]\\big)^2 = \\mathbb{E}[w_c^2]\\mathbb{E}[x_c^2] - 0 = \\sigma_w^2 \\sigma^2,"
                    },
                    {
                        "p": "where the factorization uses independence and $\\mathbb{E}[w_c^2] = \\operatorname{Var}[w_c]$ because the mean is zero."
                    },
                    {
                        "p": "The $C$ terms are mutually independent, so their variances add (Problem 8, Part 2):"
                    },
                    {
                        "tex": "\\operatorname{Var}[y] = \\sum_{c=0}^{C-1}\\operatorname{Var}[w_c x_c] = C\\sigma_w^2\\sigma^2."
                    },
                    {
                        "p": "Setting this equal to $\\sigma^2$ and solving,"
                    },
                    {
                        "tex": "C\\sigma_w^2 \\sigma^2 = \\sigma^2 \\ \\Longrightarrow \\ \\sigma_w^2 = \\frac{1}{C} \\ \\Longrightarrow \\ \\sigma_w = \\frac{1}{\\sqrt{C}}."
                    },
                    {
                        "p": "This is Xavier (Glorot) initialization: scale the weights by the inverse square root of the fan-in. The consequence of getting it wrong compounds with depth — if each layer multiplies the activation variance by a factor $\\gamma \\ne 1$, then after $L$ layers the variance is scaled by $\\gamma^L$, so $\\gamma = 2$ explodes and $\\gamma = 0.5$ vanishes exponentially."
                    },
                    {
                        "p": "For ReLU networks the constant changes. ReLU zeroes half the inputs, halving the variance, so one compensates with $\\sigma_w^2 = 2/C$ — He initialization, the default for modern ReLU architectures. The symmetric-derivative version that also balances the backward pass uses $\\sigma_w^2 = 2/(n_{\\text{in}} + n_{\\text{out}})$."
                    }
                ]
            },
            {
                "id": "20.4",
                "kind": "explanation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Explain why initializing all weights to zero prevents a network from learning, and why initializing all weights to the same nonzero constant fails in the same way."
                    }
                ],
                "answer": [
                    {
                        "p": "With all weights equal, every unit in a hidden layer computes the identical function of the input, so all pre-activations $z^{(\\ell)}_i$ within a layer are equal. In the backward pass of Part 2, $\\delta^{(\\ell)} = \\big((W^{(\\ell+1)})^\\top\\delta^{(\\ell+1)}\\big)\\odot\\phi'(z^{(\\ell)})$ is then also identical across units, so every row of the gradient $\\delta^{(\\ell)}(a^{(\\ell-1)})^\\top$ is the same."
                    },
                    {
                        "p": "Gradient descent therefore applies the identical update to every unit, and the units stay identical forever. A layer of width $n_\\ell$ has the expressive power of a single unit no matter how long you train. This is the symmetry-breaking problem, and it is why the constant's value is irrelevant."
                    },
                    {
                        "p": "The all-zeros case fails twice over: in addition to the symmetry, $a^{(\\ell)} = \\phi(0)$ is constant, so with $\\phi = \\tanh$ every activation is $0$ and the signal never propagates forward at all."
                    },
                    {
                        "p": "Random initialization breaks the symmetry, and Part 3 fixes the scale. Biases are the exception — they can safely be initialized to zero, because the weights already differ and that is enough to make the units distinct. This argument applies per layer: it is the units *within* a layer that must be made distinguishable."
                    }
                ]
            },
            {
                "id": "20.5",
                "kind": "derivation",
                "requirement": "Reasoning is required.",
                "prompt": [
                    {
                        "p": "Define the threshold activation"
                    },
                    {
                        "tex": "\\Theta(x) = \\begin{cases} 1 & x \\ge 0 \\\\ 0 & x < 0. \\end{cases}"
                    },
                    {
                        "p": "Show how to build a two-layer network of threshold units that outputs $1$ exactly when a point $(x, y)$ lies inside the triangle with vertices $(0,0)$, $(3,1)$, $(1,5)$, and explain why such a network cannot be trained by gradient descent."
                    }
                ],
                "answer": [
                    {
                        "p": "A triangle is the intersection of three half-planes, so use one threshold unit per edge and one to take the AND."
                    },
                    {
                        "p": "Edge $(0,0)$–$(3,1)$ lies on $x - 3y = 0$; the third vertex $(1,5)$ gives $1 - 15 = -14 < 0$, so the interior satisfies $-x + 3y \\ge 0$. Edge $(0,0)$–$(1,5)$ lies on $5x - y = 0$; the vertex $(3,1)$ gives $15 - 1 = 14 > 0$, so the interior satisfies $5x - y \\ge 0$. Edge $(3,1)$–$(1,5)$ lies on $2x + y = 7$; the origin gives $0 < 7$, so the interior satisfies $-2x - y + 7 \\ge 0$."
                    },
                    {
                        "p": "Layer 1 therefore uses three units, $h_i = \\Theta(w_i^\\top (x,y) + b_i)$ with"
                    },
                    {
                        "tex": "W^{(1)} = \\begin{bmatrix} -1 & 3 \\\\ 5 & -1 \\\\ -2 & -1 \\end{bmatrix}, \\qquad b^{(1)} = \\begin{bmatrix} 0 \\\\ 0 \\\\ 7 \\end{bmatrix}."
                    },
                    {
                        "p": "Layer 2 computes the AND of the three indicators, which fires only when all three are $1$:"
                    },
                    {
                        "tex": "\\text{out} = \\Theta\\big( h_0 + h_1 + h_2 - 3 \\big)."
                    },
                    {
                        "p": "Why gradient descent cannot train it: $\\Theta'(x) = 0$ for every $x \\ne 0$ and is undefined at $0$. In the backward recursion of Part 2, $\\delta^{(\\ell)}$ is multiplied elementwise by $\\phi'(z^{(\\ell)})$, so every gradient is identically zero and no weight ever moves. The loss surface is piecewise constant — flat everywhere, with jumps, so it carries no slope to descend."
                    },
                    {
                        "p": "This is exactly why the official problem specifies inference only, with the weights set by hand and $\\texttt{requires\\_grad = False}$. It is also the historical reason sigmoid replaced the step function: a smooth surrogate with nonzero derivative is what makes backpropagation possible at all."
                    }
                ]
            },
            {
                "id": "20.6",
                "kind": "mcq",
                "requirement": "Reasoning is not required.",
                "prompt": [
                    {
                        "p": "A network stacks three fully connected layers with no activation function between them: $z = W_3 W_2 W_1 x$. Which statement is correct?"
                    },
                    {
                        "choices": [
                            "A. It is strictly more expressive than a single linear layer because it has more parameters.",
                            "B. It computes a linear map and is no more expressive than a single layer $Wx$.",
                            "C. It can approximate any continuous function given enough width.",
                            "D. It is equivalent to a single layer only if all three matrices are square.",
                            "E. It becomes nonlinear once biases are added."
                        ]
                    }
                ],
                "answer": [
                    {
                        "p": "Matrix multiplication is associative, so $W_3W_2W_1x = (W_3W_2W_1)x = Wx$ for the single matrix $W = W_3W_2W_1$. The composition of linear maps is linear, regardless of the shapes involved, so D is wrong too."
                    },
                    {
                        "p": "Extra parameters do not add expressive power here — by Problem 2, Part 7, $\\operatorname{rank}(W) \\le \\min_i \\operatorname{rank}(W_i)$, so stacking can only *lose* rank relative to a single unconstrained layer. E fails as well: adding biases makes the map affine, $Wx + b$, which is still not nonlinear."
                    },
                    {
                        "p": "The activation is what does the work. The universal approximation theorem (option C) requires a nonlinearity; with one, a single sufficiently wide hidden layer can approximate any continuous function on a compact set. Without one, no depth helps."
                    },
                    {
                        "p": "The construction is not useless, though: a deliberate low-rank factorization $W \\approx BA$ with a narrow bottleneck is exactly the LoRA trick from Problem 2, Part 6 — the point there is to *restrict* capacity while cutting parameters, not to add expressiveness."
                    },
                    {
                        "result": "B. It computes a linear map, no more expressive than a single layer."
                    }
                ]
            },
            {
                "id": "20.7",
                "kind": "coding",
                "requirement": "Do not use torch.nn.Linear, and do not use autograd for the backward pass.",
                "prompt": [
                    {
                        "p": "Run the following starter code:"
                    },
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "import numpy as np",
                                "",
                                "rng = np.random.default_rng(0)",
                                "X = rng.normal(size=(64, 20))      # batch of 64",
                                "W1 = rng.normal(size=(32, 20)) * np.sqrt(2 / 20)   # He init",
                                "b1 = np.zeros(32)"
                            ]
                        }
                    },
                    {
                        "p": "Implement one forward pass through a ReLU layer for the whole batch, then the backward pass computing $\\partial L/\\partial W_1$ given an incoming gradient $\\texttt{dA}$ of shape $(64, 32)$."
                    }
                ],
                "answer": [
                    {
                        "code": {
                            "language": "python",
                            "lines": [
                                "# forward: rows are examples, so the layer is X @ W1.T (not W1 @ X)",
                                "Z = X @ W1.T + b1          # (64, 32), b1 broadcasts across the batch",
                                "A = np.maximum(Z, 0)       # ReLU",
                                "",
                                "# backward, given dA = dL/dA of shape (64, 32)",
                                "dZ = dA * (Z > 0)          # ReLU derivative: 1 where Z > 0, else 0",
                                "dW1 = dZ.T @ X             # (32, 20), matching W1",
                                "db1 = dZ.sum(axis=0)       # (32,), summed over the batch"
                            ]
                        }
                    },
                    {
                        "p": "The batch convention is the detail that trips people up. Part 2 wrote column vectors, giving $z = Wa$; with examples stored as *rows* the same computation is $Z = XW^\\top$, and the outer product $\\delta a^\\top$ becomes the matrix product $\\texttt{dZ.T @ X}$, which sums over the batch automatically. Checking shapes at every line is the fastest way to catch a misplaced transpose."
                    },
                    {
                        "p": "$\\texttt{(Z > 0)}$ is the ReLU derivative as a boolean mask, which NumPy promotes to $0/1$ on multiplication. Note it must be evaluated at the pre-activation $\\texttt{Z}$, not at $\\texttt{A}$ — though here $\\texttt{A > 0}$ happens to agree, since ReLU is zero exactly where $Z \\le 0$. The bias gradient sums over the batch axis because $b_1$ is added to every example, so it accumulates a contribution from each."
                    },
                    {
                        "p": "Whether $\\texttt{dW1}$ should be summed or averaged over the batch depends on whether your loss sums or averages over examples — a factor of $1/64$ that silently rescales your effective learning rate if you get it wrong."
                    }
                ]
            }
        ]
    }
];

  window.AIO_THEORY = { problems };
})();
