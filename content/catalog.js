(function () {
  const modules = [
    {
      "id": "python-basics",
      "title": "Python Basics",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Write the plain Python that ML code is built on, from lists and dicts to classes and generators, and read the errors it raises.",
      "prerequisites": [],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.27-PY7-python-basics.md",
      "code": "PY7",
      "number": "1.27",
      "prerequisiteTitles": []
    },
    {
      "id": "programming-essentials",
      "title": "NumPy",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Write correct, vectorized Python with arrays, broadcasting, indexing, and numerical dtypes.",
      "prerequisites": [
        "python-basics"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.1-PY1-programming-essentials.md",
      "code": "PY1",
      "number": "1.1",
      "prerequisiteTitles": [
        "Python Basics"
      ]
    },
    {
      "id": "pandas-data-cleaning-storing",
      "title": "Pandas",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Load, clean, reshape, join, and summarize tabular data with pandas.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.2-PY2-pandas-data-cleaning-storing.md",
      "code": "PY2",
      "number": "1.2",
      "prerequisiteTitles": [
        "NumPy"
      ]
    },
    {
      "id": "plotting-matplotlib-seaborn",
      "title": "Matplotlib and Seaborn",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Turn distributions, relationships, and model diagnostics into clear matplotlib and seaborn figures.",
      "prerequisites": [
        "programming-essentials",
        "pandas-data-cleaning-storing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.3-PY3-plotting-matplotlib-seaborn.md",
      "code": "PY3",
      "number": "1.3",
      "prerequisiteTitles": [
        "NumPy",
        "Pandas"
      ]
    },
    {
      "id": "colab-markdown-notebooks",
      "title": "Colab Notebooks",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Write clean notebooks with Markdown, LaTeX, reproducible cells, and fresh-runtime execution.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.4-PY4-colab-markdown-notebooks.md",
      "code": "PY4",
      "number": "1.4",
      "prerequisiteTitles": [
        "NumPy"
      ]
    },
    {
      "id": "scikit-learn-api-ml-pipelines",
      "title": "Scikit-Learn",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Use estimators, transformers, pipelines, column transforms, and leakage-free validation.",
      "prerequisites": [
        "pandas-data-cleaning-storing",
        "plotting-matplotlib-seaborn"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.5-PY5-scikit-learn-api-ml-pipelines.md",
      "code": "PY5",
      "number": "1.5",
      "prerequisiteTitles": [
        "Pandas",
        "Matplotlib and Seaborn"
      ]
    },
    {
      "id": "pytorch-essentials",
      "title": "PyTorch",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Work with tensors, autograd, modules, datasets, dataloaders, and training loops.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.6-PY6-pytorch-essentials.md",
      "code": "PY6",
      "number": "1.6",
      "prerequisiteTitles": [
        "NumPy"
      ]
    },
    {
      "id": "linear-algebra-i-vectors-matrices-systems-transformations",
      "title": "Vectors and Matrices",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Use vectors, norms, dot products, projections, systems, and matrix transformations.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.7-MA1-linear-algebra-i-vectors-matrices-systems-transformations.md",
      "code": "MA1",
      "number": "1.7",
      "prerequisiteTitles": [
        "NumPy"
      ]
    },
    {
      "id": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
      "title": "Eigenvalues and Spectral Theory",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Analyze eigenvalues, eigenvectors, diagonalization, positive definiteness, and the spectral theorem.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.8-MA2-linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory.md",
      "code": "MA2",
      "number": "1.8",
      "prerequisiteTitles": [
        "Vectors and Matrices"
      ]
    },
    {
      "id": "calculus-gradients",
      "title": "Calculus and Gradients",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Differentiate multivariable functions with gradients, Jacobians, Hessians, and chain rules.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.9-MA3-calculus-gradients.md",
      "code": "MA3",
      "number": "1.9",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Eigenvalues and Spectral Theory"
      ]
    },
    {
      "id": "probability-foundations",
      "title": "Probability and Bayes",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Reason with events, conditional probability, Bayes' theorem, independence, and random variables.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.10-PS1-probability-foundations.md",
      "code": "PS1",
      "number": "1.10",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "NumPy"
      ]
    },
    {
      "id": "expectations-multivariate-distributions",
      "title": "Expectation and Joint Distributions",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Compute expectation, variance, covariance, marginals, conditionals, and common multivariate quantities.",
      "prerequisites": [
        "probability-foundations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.11-PS2-expectations-multivariate-distributions.md",
      "code": "PS2",
      "number": "1.11",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Eigenvalues and Spectral Theory",
        "NumPy"
      ]
    },
    {
      "id": "generalization-bounds",
      "title": "Generalization Bounds",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Bound true error from measured error with Hoeffding's inequality and a union bound.",
      "prerequisites": [
        "probability-foundations",
        "expectations-multivariate-distributions",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.12-PS3-generalization-bounds.md",
      "code": "PS3",
      "number": "1.12",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Expectation and Joint Distributions",
        "Statistical Inference"
      ]
    },
    {
      "id": "data-processing-features",
      "title": "Data Preprocessing",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Prepare model features with splits, encoding, scaling, missing-value handling, and leakage checks.",
      "prerequisites": [
        "pandas-data-cleaning-storing",
        "probability-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.13-ML1-data-processing-features.md",
      "code": "ML1",
      "number": "1.13",
      "prerequisiteTitles": [
        "Pandas",
        "Probability and Bayes",
        "Statistical Inference"
      ]
    },
    {
      "id": "linear-regression",
      "title": "Linear Regression",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Fit a line by least squares, read its coefficients, and regularize it with ridge.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "calculus-gradients",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.14-ML2-linear-regression.md",
      "code": "ML2",
      "number": "1.14",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Calculus and Gradients",
        "Data Preprocessing"
      ]
    },
    {
      "id": "logistic-regression",
      "title": "Logistic Regression",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Model probabilities with the sigmoid, derive the log-loss gradient, and choose a threshold.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "calculus-gradients",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.15-ML3-logistic-regression.md",
      "code": "ML3",
      "number": "1.15",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Calculus and Gradients",
        "Data Preprocessing"
      ]
    },
    {
      "id": "k-nearest-neighbours",
      "title": "k-Nearest Neighbours",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Classify by distance, choose k, pick a metric, and understand the curse of dimensionality.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "calculus-gradients",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.16-ML4-k-nearest-neighbours.md",
      "code": "ML4",
      "number": "1.16",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Calculus and Gradients",
        "Data Preprocessing"
      ]
    },
    {
      "id": "bias-variance-model-selection",
      "title": "Bias, Variance, and Model Selection",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Decompose error into bias and variance, and select models with cross-validation.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "calculus-gradients",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.17-ML5-bias-variance-model-selection.md",
      "code": "ML5",
      "number": "1.17",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Calculus and Gradients",
        "Data Preprocessing"
      ]
    },
    {
      "id": "model-evaluation",
      "title": "Model Evaluation",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Evaluate models with honest splits, confusion-matrix metrics, threshold tradeoffs, curves, and calibration.",
      "prerequisites": [
        "linear-regression",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.18-ML6-model-evaluation.md",
      "code": "ML6",
      "number": "1.18",
      "prerequisiteTitles": [
        "Linear Regression",
        "Statistical Inference"
      ]
    },
    {
      "id": "decision-trees",
      "title": "Decision Trees",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Split the feature space by impurity, and control a tree that will otherwise memorise.",
      "prerequisites": [
        "linear-regression",
        "probability-foundations",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.19-ML7-decision-trees.md",
      "code": "ML7",
      "number": "1.19",
      "prerequisiteTitles": [
        "Linear Regression",
        "Probability and Bayes",
        "Data Preprocessing"
      ]
    },
    {
      "id": "ensembles-bagging-boosting",
      "title": "Ensembles, Bagging, and Boosting",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Combine many weak models by averaging or by correcting, and know which error each reduces.",
      "prerequisites": [
        "decision-trees",
        "bias-variance-model-selection"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.20-ML8-ensembles-bagging-boosting.md",
      "code": "ML8",
      "number": "1.20",
      "prerequisiteTitles": [
        "Decision Trees",
        "Bias, Variance, and Model Selection"
      ]
    },
    {
      "id": "neural-networks-perceptrons-mlps-activations",
      "title": "MLPs and Activations",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Build perceptrons and multilayer networks with nonlinear activations and basic backpropagation.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "probability-foundations",
        "linear-regression"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.21-DL1-neural-networks-perceptrons-mlps-activations.md",
      "code": "DL1",
      "number": "1.21",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Probability and Bayes",
        "Linear Regression"
      ]
    },
    {
      "id": "neural-network-regularization",
      "title": "Regularization",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Control overfitting with weight decay, L1, dropout, and early stopping.",
      "prerequisites": [
        "linear-regression",
        "bias-variance-model-selection",
        "neural-networks-perceptrons-mlps-activations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.22-DL2-neural-network-regularization.md",
      "code": "DL2",
      "number": "1.22",
      "prerequisiteTitles": [
        "Linear Regression",
        "Bias, Variance, and Model Selection",
        "MLPs and Activations"
      ]
    },
    {
      "id": "normalization",
      "title": "Normalization",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Stabilise training with batch, layer, and group normalization, and clip gradients.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.23-DL3-normalization.md",
      "code": "DL3",
      "number": "1.23",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Regularization"
      ]
    },
    {
      "id": "model-training",
      "title": "Learning Rates and Batch Size",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Set the learning rate, schedule it over a run, choose a batch size, and read a loss curve.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "bias-variance-model-selection"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.24-DL4-model-training.md",
      "code": "DL4",
      "number": "1.24",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Bias, Variance, and Model Selection"
      ]
    },
    {
      "id": "optimization-adam-sgd",
      "title": "Optimization",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive and use SGD, momentum, RMSProp, Adam, learning rates, and update rules.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "probability-foundations",
        "model-training"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.25-DL5-optimization-adam-sgd.md",
      "code": "DL5",
      "number": "1.25",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Probability and Bayes",
        "Learning Rates and Batch Size"
      ]
    },
    {
      "id": "convolutional-neural-networks",
      "title": "Convolutional Networks",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Understand convolution, padding, stride, pooling, feature maps, and transfer learning.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.26-CV1-convolutional-neural-networks.md",
      "code": "CV1",
      "number": "1.26",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Optimization",
        "NumPy",
        "PyTorch"
      ]
    },
    {
      "id": "backpropagation-mechanics",
      "title": "Matrix Calculus and Backpropagation",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Differentiate matrix expressions and run the backward pass by hand.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "calculus-gradients"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.1-MA4-backpropagation-mechanics.md",
      "code": "MA4",
      "number": "2.1",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Calculus and Gradients"
      ]
    },
    {
      "id": "singular-value-decomposition",
      "title": "The Singular Value Decomposition",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Factor any matrix into rotation, scaling and rotation, and use it to approximate.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.2-MA5-singular-value-decomposition.md",
      "code": "MA5",
      "number": "2.2",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Eigenvalues and Spectral Theory"
      ]
    },
    {
      "id": "matrix-norms-conditioning",
      "title": "Matrix Norms and Conditioning",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Measure the size of a matrix and predict when a computation will lose precision.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "singular-value-decomposition"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.3-MA6-matrix-norms-conditioning.md",
      "code": "MA6",
      "number": "2.3",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "The Singular Value Decomposition"
      ]
    },
    {
      "id": "convex-optimization",
      "title": "Convex Optimization",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Recognise convexity, and use duality and gradient descent's guarantees.",
      "prerequisites": [
        "calculus-gradients",
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.4-MA7-convex-optimization.md",
      "code": "MA7",
      "number": "2.4",
      "prerequisiteTitles": [
        "Calculus and Gradients",
        "Vectors and Matrices"
      ]
    },
    {
      "id": "support-vector-machines",
      "title": "Support Vector Machines",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Maximise the margin, allow violations with a soft margin, and minimise hinge loss.",
      "prerequisites": [
        "linear-regression",
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.5-ML9-support-vector-machines.md",
      "code": "ML9",
      "number": "2.5",
      "prerequisiteTitles": [
        "Linear Regression",
        "Vectors and Matrices"
      ]
    },
    {
      "id": "k-means-clustering",
      "title": "k-Means Clustering",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Minimise the within-cluster sum of squares with Lloyd's algorithm, initialise it well, and choose K.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.6-ML10-k-means-clustering.md",
      "code": "ML10",
      "number": "2.6",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Data Preprocessing"
      ]
    },
    {
      "id": "principal-component-analysis",
      "title": "Principal Component Analysis",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Project data onto the directions that carry the most variance.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "expectations-multivariate-distributions"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.7-ML11-principal-component-analysis.md",
      "code": "ML11",
      "number": "2.7",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Eigenvalues and Spectral Theory",
        "Expectation and Joint Distributions"
      ]
    },
    {
      "id": "semi-supervised-learning",
      "title": "Semi-Supervised Learning",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Learn from a few labels and many unlabelled examples with pseudo-labels, consistency and graphs, and choose settings without a validation set.",
      "prerequisites": [
        "logistic-regression",
        "k-nearest-neighbours",
        "bias-variance-model-selection",
        "convolutional-neural-networks",
        "k-means-clustering"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.31-ML12-semi-supervised-learning.md",
      "code": "ML12",
      "number": "2.31",
      "prerequisiteTitles": [
        "Logistic Regression",
        "k-Nearest Neighbours",
        "Bias, Variance, and Model Selection",
        "Convolutional Networks",
        "k-Means Clustering"
      ]
    },
    {
      "id": "computer-vision-classification-augmentation",
      "title": "Training Vision Classifiers",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Train an image classifier end to end, with augmentation and the right schedule, and see why adversarial examples fool it.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.8-CV2-computer-vision-classification-augmentation.md",
      "code": "CV2",
      "number": "2.8",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Optimization",
        "NumPy",
        "PyTorch"
      ]
    },
    {
      "id": "residual-networks",
      "title": "ResNets and Compound Scaling",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Understand how residual connections made very deep CNNs trainable, how ResNet's stages build a feature pyramid, and how to scale a CNN up in a balanced way.",
      "prerequisites": [
        "convolutional-neural-networks",
        "computer-vision-classification-augmentation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.9-CV3-residual-networks.md",
      "code": "CV3",
      "number": "2.9",
      "prerequisiteTitles": [
        "Convolutional Networks",
        "Training Vision Classifiers"
      ]
    },
    {
      "id": "semantic-segmentation-unet-masks",
      "title": "U-Net Segmentation",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Label pixels with U-Net-style models, masks, upsampling, Dice/IoU losses, and class imbalance.",
      "prerequisites": [
        "convolutional-neural-networks",
        "residual-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.10-CV4-semantic-segmentation-unet-masks.md",
      "code": "CV4",
      "number": "2.10",
      "prerequisiteTitles": [
        "Convolutional Networks",
        "ResNets and Compound Scaling"
      ]
    },
    {
      "id": "object-detection-fpn-yolo",
      "title": "Object Detection",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Detect objects with bounding boxes, IoU, NMS, anchors, FPNs, YOLO, and mAP.",
      "prerequisites": [
        "convolutional-neural-networks",
        "model-evaluation",
        "neural-network-regularization"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.11-CV5-object-detection-fpn-yolo.md",
      "code": "CV5",
      "number": "2.11",
      "prerequisiteTitles": [
        "Convolutional Networks",
        "Model Evaluation",
        "Regularization"
      ]
    },
    {
      "id": "transformer-fundamentals",
      "title": "Attention Mechanisms",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive scaled dot-product attention and compute it by hand.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.12-TF1-transformer-fundamentals.md",
      "code": "TF1",
      "number": "2.12",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Matrix Calculus and Backpropagation",
        "Probability and Bayes",
        "MLPs and Activations",
        "Regularization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "transformer-block",
      "title": "The Transformer Block",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Assemble attention, the feed-forward layer, residuals and normalization into a block.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.13-TF2-transformer-block.md",
      "code": "TF2",
      "number": "2.13",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Matrix Calculus and Backpropagation",
        "Probability and Bayes",
        "MLPs and Activations",
        "Regularization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "transformer-architectures-bert-mlm",
      "title": "Transformer Architecture Families",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Tell encoder, decoder and encoder-decoder models apart by what each can see.",
      "prerequisites": [
        "transformer-fundamentals",
        "neural-network-regularization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.14-TF3-transformer-architectures-bert-mlm.md",
      "code": "TF3",
      "number": "2.14",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Regularization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "pretraining-objectives",
      "title": "Pretraining Objectives",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Compare masked, causal and denoising objectives and what each teaches.",
      "prerequisites": [
        "transformer-fundamentals",
        "neural-network-regularization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.15-TF4-pretraining-objectives.md",
      "code": "TF4",
      "number": "2.15",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Regularization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "transformer-architectures-gpt-autoregressive",
      "title": "Language Modelling and Decoding",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Train a causal language model and control what it generates.",
      "prerequisites": [
        "transformer-fundamentals",
        "probability-foundations",
        "transformer-architectures-bert-mlm",
        "neural-network-regularization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.16-TF5-transformer-architectures-gpt-autoregressive.md",
      "code": "TF5",
      "number": "2.16",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Probability and Bayes",
        "Transformer Architecture Families",
        "Regularization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "transformer-architectures-t5-encoder-decoder",
      "title": "Sequence-to-Sequence and Attention",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Build an encoder-decoder and use cross-attention to align input and output.",
      "prerequisites": [
        "transformer-fundamentals",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-bert-mlm",
        "neural-network-regularization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.17-TF6-transformer-architectures-t5-encoder-decoder.md",
      "code": "TF6",
      "number": "2.17",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Language Modelling and Decoding",
        "Transformer Architecture Families",
        "Regularization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "positional-encoding-rope",
      "title": "Positional Encoding",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Give a transformer a sense of order, and extend it past its training length.",
      "prerequisites": [
        "transformer-fundamentals",
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.18-TF7-positional-encoding-rope.md",
      "code": "TF7",
      "number": "2.18",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Vectors and Matrices"
      ]
    },
    {
      "id": "vision-transformers-vit-attention",
      "title": "Vision Transformers",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Apply transformers to image patches and compare ViTs with convolutional inductive bias.",
      "prerequisites": [
        "residual-networks",
        "transformer-fundamentals",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.19-TF8-vision-transformers-vit-attention.md",
      "code": "TF8",
      "number": "2.19",
      "prerequisiteTitles": [
        "ResNets and Compound Scaling",
        "Attention Mechanisms",
        "Convolutional Networks"
      ]
    },
    {
      "id": "kv-caching",
      "title": "KV Caching",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Cache keys and values across decoding steps, and budget the memory it costs.",
      "prerequisites": [
        "transformer-fundamentals",
        "transformer-architectures-gpt-autoregressive"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.20-TF9-kv-caching.md",
      "code": "TF9",
      "number": "2.20",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Language Modelling and Decoding"
      ]
    },
    {
      "id": "gqa-mla-attention-complexity",
      "title": "GQA and MLA",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Reduce the cache with multi-query, grouped-query, and multi-head latent attention.",
      "prerequisites": [
        "kv-caching",
        "transformer-fundamentals"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.21-TF10-gqa-mla-attention-complexity.md",
      "code": "TF10",
      "number": "2.21",
      "prerequisiteTitles": [
        "KV Caching",
        "Attention Mechanisms"
      ]
    },
    {
      "id": "tokenization",
      "title": "Tokenization",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Turn text into integers with BPE and WordPiece, and see what the choice costs.",
      "prerequisites": [
        "probability-foundations",
        "transformer-fundamentals",
        "logistic-regression",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.22-NL1-tokenization.md",
      "code": "NL1",
      "number": "2.22",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Attention Mechanisms",
        "Logistic Regression",
        "Vectors and Matrices",
        "Transformer Architecture Families"
      ]
    },
    {
      "id": "word-embeddings",
      "title": "Word Embeddings",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Read a vector space of words: similarity, analogy, and its limits.",
      "prerequisites": [
        "probability-foundations",
        "transformer-fundamentals",
        "logistic-regression",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.23-NL2-word-embeddings.md",
      "code": "NL2",
      "number": "2.23",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Attention Mechanisms",
        "Logistic Regression",
        "Vectors and Matrices",
        "Transformer Architecture Families"
      ]
    },
    {
      "id": "recurrent-neural-networks",
      "title": "Recurrent Neural Networks",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Process a sequence one step at a time, and see where the gradient goes.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "backpropagation-mechanics"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.24-NL3-recurrent-neural-networks.md",
      "code": "NL3",
      "number": "2.24",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Matrix Calculus and Backpropagation"
      ]
    },
    {
      "id": "representation-learning-autoencoders-vaes-latent-spaces",
      "title": "Autoencoders and Latent Spaces",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Learn compressed representations with autoencoders, bottlenecks, reconstruction loss, and latent geometry.",
      "prerequisites": [
        "k-means-clustering",
        "principal-component-analysis",
        "singular-value-decomposition",
        "neural-networks-perceptrons-mlps-activations",
        "computer-vision-classification-augmentation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.25-GM1-representation-learning-autoencoders-vaes-latent-spaces.md",
      "code": "GM1",
      "number": "2.25",
      "prerequisiteTitles": [
        "k-Means Clustering",
        "Principal Component Analysis",
        "The Singular Value Decomposition",
        "MLPs and Activations",
        "Training Vision Classifiers"
      ]
    },
    {
      "id": "generative-model-families",
      "title": "Generative Model Families",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Compare autoregressive, latent-variable, adversarial and diffusion models.",
      "prerequisites": [
        "k-means-clustering",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "transformer-architectures-gpt-autoregressive",
        "probability-foundations",
        "model-evaluation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.26-GM2-generative-model-families.md",
      "code": "GM2",
      "number": "2.26",
      "prerequisiteTitles": [
        "k-Means Clustering",
        "Autoencoders and Latent Spaces",
        "Language Modelling and Decoding",
        "Probability and Bayes",
        "Model Evaluation"
      ]
    },
    {
      "id": "vae-encoder-decoder-generation",
      "title": "Variational Autoencoders",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive VAEs with latent distributions, ELBO, KL terms, and the reparameterization trick.",
      "prerequisites": [
        "k-means-clustering",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "transformer-architectures-gpt-autoregressive",
        "probability-foundations",
        "model-evaluation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.27-GM3-vae-encoder-decoder-generation.md",
      "code": "GM3",
      "number": "2.27",
      "prerequisiteTitles": [
        "k-Means Clustering",
        "Autoencoders and Latent Spaces",
        "Language Modelling and Decoding",
        "Probability and Bayes",
        "Model Evaluation"
      ]
    },
    {
      "id": "generative-adversarial-networks",
      "title": "GANs",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Train generator-discriminator systems and evaluate adversarial generation quality.",
      "prerequisites": [
        "representation-learning-autoencoders-vaes-latent-spaces",
        "transformer-architectures-gpt-autoregressive",
        "vae-encoder-decoder-generation",
        "convex-optimization",
        "probability-foundations",
        "model-evaluation",
        "logistic-regression"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.28-GM4-generative-adversarial-networks.md",
      "code": "GM4",
      "number": "2.28",
      "prerequisiteTitles": [
        "Autoencoders and Latent Spaces",
        "Language Modelling and Decoding",
        "Variational Autoencoders",
        "Convex Optimization",
        "Probability and Bayes",
        "Model Evaluation",
        "Logistic Regression"
      ]
    },
    {
      "id": "diffusion-models",
      "title": "Diffusion Models",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive forward noise, reverse denoising, score estimation, DDPMs, and latent diffusion.",
      "prerequisites": [
        "vae-encoder-decoder-generation",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "semantic-segmentation-unet-masks",
        "residual-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.29-GM5-diffusion-models.md",
      "code": "GM5",
      "number": "2.29",
      "prerequisiteTitles": [
        "Variational Autoencoders",
        "Autoencoders and Latent Spaces",
        "U-Net Segmentation",
        "ResNets and Compound Scaling"
      ]
    },
    {
      "id": "physics-informed-neural-networks",
      "title": "Physics-Informed Neural Networks",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Train networks that satisfy differential equations through residual losses and autograd.",
      "prerequisites": [
        "backpropagation-mechanics",
        "pytorch-essentials",
        "optimization-adam-sgd",
        "convex-optimization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.30-XT1-physics-informed-neural-networks.md",
      "code": "XT1",
      "number": "2.30",
      "prerequisiteTitles": [
        "Matrix Calculus and Backpropagation",
        "PyTorch",
        "Optimization",
        "Convex Optimization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "statistics-hypothesis-testing",
      "title": "Statistical Inference",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Estimate from samples using confidence intervals, hypothesis tests, p-values, and sampling distributions.",
      "prerequisites": [
        "probability-foundations",
        "expectations-multivariate-distributions",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.1-PS4-statistics-hypothesis-testing.md",
      "code": "PS4",
      "number": "3.1",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Expectation and Joint Distributions",
        "NumPy"
      ]
    },
    {
      "id": "entropy-kl-divergence",
      "title": "Entropy and KL Divergence",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Measure uncertainty in bits, and the cost of using the wrong distribution.",
      "prerequisites": [
        "probability-foundations",
        "expectations-multivariate-distributions"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.2-PS5-entropy-kl-divergence.md",
      "code": "PS5",
      "number": "3.2",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Expectation and Joint Distributions"
      ]
    },
    {
      "id": "kernel-methods-svms",
      "title": "Kernels and the Kernel Trick",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Derive the SVM dual, replace inner products with a kernel, and control an RBF model.",
      "prerequisites": [
        "support-vector-machines",
        "convex-optimization"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.3-KM1-kernel-methods-svms.md",
      "code": "KM1",
      "number": "3.3",
      "prerequisiteTitles": [
        "Support Vector Machines",
        "Convex Optimization"
      ]
    },
    {
      "id": "hierarchical-clustering",
      "title": "Hierarchical Clustering",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Build and read a dendrogram, and choose a linkage criterion.",
      "prerequisites": [
        "k-means-clustering",
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.4-UL1-hierarchical-clustering.md",
      "code": "UL1",
      "number": "3.4",
      "prerequisiteTitles": [
        "k-Means Clustering",
        "Vectors and Matrices"
      ]
    },
    {
      "id": "gaussian-mixture-models",
      "title": "Gaussian Mixture Models",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Fit a mixture with EM, read the ELBO, and choose a covariance type.",
      "prerequisites": [
        "k-means-clustering",
        "probability-foundations",
        "expectations-multivariate-distributions"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.5-UL2-gaussian-mixture-models.md",
      "code": "UL2",
      "number": "3.5",
      "prerequisiteTitles": [
        "k-Means Clustering",
        "Probability and Bayes",
        "Expectation and Joint Distributions"
      ]
    },
    {
      "id": "density-based-clustering",
      "title": "Density-Based Clustering",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Find arbitrarily shaped clusters and label noise with DBSCAN.",
      "prerequisites": [
        "k-means-clustering",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.6-UL3-density-based-clustering.md",
      "code": "UL3",
      "number": "3.6",
      "prerequisiteTitles": [
        "k-Means Clustering",
        "Data Preprocessing"
      ]
    },
    {
      "id": "kernel-pca",
      "title": "Kernel PCA",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Run PCA in a feature space you never build, to find curved structure.",
      "prerequisites": [
        "kernel-methods-svms",
        "singular-value-decomposition",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "probability-foundations",
        "k-means-clustering"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.7-UL4-kernel-pca.md",
      "code": "UL4",
      "number": "3.7",
      "prerequisiteTitles": [
        "Kernels and the Kernel Trick",
        "The Singular Value Decomposition",
        "Eigenvalues and Spectral Theory",
        "Vectors and Matrices",
        "Probability and Bayes",
        "k-Means Clustering"
      ]
    },
    {
      "id": "manifold-learning-tsne",
      "title": "Manifold Learning and t-SNE",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Lay high-dimensional data out in two dimensions, and read the result honestly.",
      "prerequisites": [
        "kernel-methods-svms",
        "singular-value-decomposition",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "probability-foundations",
        "k-means-clustering"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.8-UL5-manifold-learning-tsne.md",
      "code": "UL5",
      "number": "3.8",
      "prerequisiteTitles": [
        "Kernels and the Kernel Trick",
        "The Singular Value Decomposition",
        "Eigenvalues and Spectral Theory",
        "Vectors and Matrices",
        "Probability and Bayes",
        "k-Means Clustering"
      ]
    },
    {
      "id": "stochastic-nonconvex-optimization",
      "title": "Stochastic and Non-Convex Optimization",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Reason about SGD noise, saddle points, and what convergence means without convexity.",
      "prerequisites": [
        "optimization-adam-sgd",
        "backpropagation-mechanics",
        "singular-value-decomposition",
        "statistics-hypothesis-testing",
        "neural-networks-perceptrons-mlps-activations",
        "probability-foundations",
        "linear-regression",
        "kernel-methods-svms",
        "data-processing-features",
        "model-training"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.9-DL6-stochastic-nonconvex-optimization.md",
      "code": "DL6",
      "number": "3.9",
      "prerequisiteTitles": [
        "Optimization",
        "Matrix Calculus and Backpropagation",
        "The Singular Value Decomposition",
        "Statistical Inference",
        "MLPs and Activations",
        "Probability and Bayes",
        "Linear Regression",
        "Kernels and the Kernel Trick",
        "Data Preprocessing",
        "Learning Rates and Batch Size"
      ]
    },
    {
      "id": "transfer-learning",
      "title": "Transfer Learning",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Reuse a pretrained backbone: freeze, fine-tune, and choose between them.",
      "prerequisites": [
        "residual-networks",
        "computer-vision-classification-augmentation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.10-CV6-transfer-learning.md",
      "code": "CV6",
      "number": "3.10",
      "prerequisiteTitles": [
        "ResNets and Compound Scaling",
        "Training Vision Classifiers"
      ]
    },
    {
      "id": "linear-attention",
      "title": "Linear Attention",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Rewrite attention to cost linear time, and know what the rewrite gives up.",
      "prerequisites": [
        "transformer-fundamentals",
        "singular-value-decomposition"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.11-TF11-linear-attention.md",
      "code": "TF11",
      "number": "3.11",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "The Singular Value Decomposition"
      ]
    },
    {
      "id": "lstm-gru",
      "title": "LSTM and GRU",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Use gates and a cell state to carry information across long sequences.",
      "prerequisites": [
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.12-NL4-lstm-gru.md",
      "code": "NL4",
      "number": "3.12",
      "prerequisiteTitles": [
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "fine-tuning-adaptation",
      "title": "Fine-Tuning and Adaptation",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Adapt a pretrained language model: full fine-tuning, adapters, and LoRA.",
      "prerequisites": [
        "transformer-architectures-bert-mlm",
        "pretraining-objectives"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.13-NL5-fine-tuning-adaptation.md",
      "code": "NL5",
      "number": "3.13",
      "prerequisiteTitles": [
        "Transformer Architecture Families",
        "Pretraining Objectives"
      ]
    },
    {
      "id": "diffusion-sampling-guidance",
      "title": "Diffusion Sampling and Guidance",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Sample a diffusion model in few steps, and steer it with guidance.",
      "prerequisites": [
        "vae-encoder-decoder-generation",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "semantic-segmentation-unet-masks",
        "residual-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.14-GM6-diffusion-sampling-guidance.md",
      "code": "GM6",
      "number": "3.14",
      "prerequisiteTitles": [
        "Variational Autoencoders",
        "Autoencoders and Latent Spaces",
        "U-Net Segmentation",
        "ResNets and Compound Scaling"
      ]
    },
    {
      "id": "contrastive-learning",
      "title": "Contrastive Learning",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn embeddings with positive/negative pairs, InfoNCE, temperature, SimCLR, MoCo, and CLIP.",
      "prerequisites": [
        "linear-regression",
        "convolutional-neural-networks",
        "k-means-clustering",
        "neural-network-regularization",
        "residual-networks",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.15-RP1-contrastive-learning.md",
      "code": "RP1",
      "number": "3.15",
      "prerequisiteTitles": [
        "Linear Regression",
        "Convolutional Networks",
        "k-Means Clustering",
        "Regularization",
        "ResNets and Compound Scaling",
        "Transformer Architecture Families"
      ]
    },
    {
      "id": "non-contrastive-methods",
      "title": "Non-Contrastive Methods",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn representations without negatives, and avoid collapse.",
      "prerequisites": [
        "linear-regression",
        "convolutional-neural-networks",
        "k-means-clustering",
        "neural-network-regularization",
        "residual-networks",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.16-RP2-non-contrastive-methods.md",
      "code": "RP2",
      "number": "3.16",
      "prerequisiteTitles": [
        "Linear Regression",
        "Convolutional Networks",
        "k-Means Clustering",
        "Regularization",
        "ResNets and Compound Scaling",
        "Transformer Architecture Families"
      ]
    },
    {
      "id": "self-supervised-learning",
      "title": "Self-Supervised Learning",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Design a pretext task, and evaluate the representation it produces.",
      "prerequisites": [
        "linear-regression",
        "convolutional-neural-networks",
        "k-means-clustering",
        "neural-network-regularization",
        "residual-networks",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.17-RP3-self-supervised-learning.md",
      "code": "RP3",
      "number": "3.17",
      "prerequisiteTitles": [
        "Linear Regression",
        "Convolutional Networks",
        "k-Means Clustering",
        "Regularization",
        "ResNets and Compound Scaling",
        "Transformer Architecture Families"
      ]
    },
    {
      "id": "self-supervised-vision",
      "title": "Self-Supervised Vision",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Pretrain a vision model without labels, and measure what transferred.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.18-RP4-self-supervised-vision.md",
      "code": "RP4",
      "number": "3.18",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Optimization",
        "NumPy",
        "PyTorch"
      ]
    },
    {
      "id": "cross-attention-multimodal-attention",
      "title": "Multimodal Alignment",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Put images and text in one space, and measure whether they line up.",
      "prerequisites": [
        "transformer-fundamentals",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "contrastive-learning",
        "vision-transformers-vit-attention",
        "residual-networks",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.19-MM1-cross-attention-multimodal-attention.md",
      "code": "MM1",
      "number": "3.19",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Eigenvalues and Spectral Theory",
        "Matrix Calculus and Backpropagation",
        "Probability and Bayes",
        "Contrastive Learning",
        "Vision Transformers",
        "ResNets and Compound Scaling",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "mutual-information",
      "title": "Mutual Information",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Measure how much two variables tell you about each other, and what processing can never add.",
      "prerequisites": [
        "entropy-kl-divergence",
        "expectations-multivariate-distributions"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.1-PS6-mutual-information.md",
      "code": "PS6",
      "number": "4.1",
      "prerequisiteTitles": [
        "Entropy and KL Divergence",
        "Expectation and Joint Distributions"
      ]
    },
    {
      "id": "flash-attention",
      "title": "FlashAttention",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Make attention memory-bound rather than compute-bound by never writing the matrix.",
      "prerequisites": [
        "transformer-fundamentals",
        "programming-essentials",
        "gqa-mla-attention-complexity",
        "convolutional-neural-networks",
        "kernel-methods-svms",
        "singular-value-decomposition",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.2-TF12-flash-attention.md",
      "code": "TF12",
      "number": "4.2",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "NumPy",
        "GQA and MLA",
        "Convolutional Networks",
        "Kernels and the Kernel Trick",
        "The Singular Value Decomposition",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "sparse-long-context-attention",
      "title": "Sparse and Long-Context Attention",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Attend to a chosen subset of positions, and keep a usable receptive field.",
      "prerequisites": [
        "transformer-fundamentals",
        "programming-essentials",
        "gqa-mla-attention-complexity",
        "convolutional-neural-networks",
        "kernel-methods-svms",
        "singular-value-decomposition",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.3-TF13-sparse-long-context-attention.md",
      "code": "TF13",
      "number": "4.3",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "NumPy",
        "GQA and MLA",
        "Convolutional Networks",
        "Kernels and the Kernel Trick",
        "The Singular Value Decomposition",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "low-rank-hashing-attention",
      "title": "Low-Rank and Hashing Attention",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Approximate the attention matrix by projection or by bucketing similar queries.",
      "prerequisites": [
        "transformer-fundamentals",
        "programming-essentials",
        "gqa-mla-attention-complexity",
        "convolutional-neural-networks",
        "kernel-methods-svms",
        "singular-value-decomposition",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.4-TF14-low-rank-hashing-attention.md",
      "code": "TF14",
      "number": "4.4",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "NumPy",
        "GQA and MLA",
        "Convolutional Networks",
        "Kernels and the Kernel Trick",
        "The Singular Value Decomposition",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "state-space-models",
      "title": "State-Space Models",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Process a sequence as a linear recurrence that can be run as a convolution.",
      "prerequisites": [
        "transformer-fundamentals",
        "programming-essentials",
        "gqa-mla-attention-complexity",
        "convolutional-neural-networks",
        "kernel-methods-svms",
        "singular-value-decomposition",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.5-TF15-state-space-models.md",
      "code": "TF15",
      "number": "4.5",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "NumPy",
        "GQA and MLA",
        "Convolutional Networks",
        "Kernels and the Kernel Trick",
        "The Singular Value Decomposition",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "rag-retrieval-embeddings",
      "title": "RAG and Retrieval",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Build retrieval-augmented systems with embeddings, vector search, chunking, and evidence grounding.",
      "prerequisites": [
        "transformer-fundamentals",
        "tokenization",
        "contrastive-learning",
        "transformer-architectures-gpt-autoregressive"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.6-TF16-rag-retrieval-embeddings.md",
      "code": "TF16",
      "number": "4.6",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Tokenization",
        "Contrastive Learning",
        "Language Modelling and Decoding"
      ]
    },
    {
      "id": "vision-language-models",
      "title": "Vision-Language Models",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Fuse vision and language in one model, and reason over both.",
      "prerequisites": [
        "transformer-fundamentals",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "contrastive-learning",
        "vision-transformers-vit-attention",
        "residual-networks",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.7-MM2-vision-language-models.md",
      "code": "MM2",
      "number": "4.7",
      "prerequisiteTitles": [
        "Attention Mechanisms",
        "Eigenvalues and Spectral Theory",
        "Matrix Calculus and Backpropagation",
        "Probability and Bayes",
        "Contrastive Learning",
        "Vision Transformers",
        "ResNets and Compound Scaling",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "markov-decision-processes",
      "title": "Markov Decision Processes",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "State a decision problem as an MDP and solve it with value and policy iteration.",
      "prerequisites": [
        "probability-foundations",
        "convex-optimization",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-regression",
        "convolutional-neural-networks",
        "neural-network-regularization",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.8-RF1-markov-decision-processes.md",
      "code": "RF1",
      "number": "4.8",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Convex Optimization",
        "Eigenvalues and Spectral Theory",
        "Linear Regression",
        "Convolutional Networks",
        "Regularization",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "temporal-difference-learning",
      "title": "Temporal-Difference Learning",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn values from experience alone, bootstrapping from your own estimates.",
      "prerequisites": [
        "probability-foundations",
        "convex-optimization",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-regression",
        "convolutional-neural-networks",
        "neural-network-regularization",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.9-RF2-temporal-difference-learning.md",
      "code": "RF2",
      "number": "4.9",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Convex Optimization",
        "Eigenvalues and Spectral Theory",
        "Linear Regression",
        "Convolutional Networks",
        "Regularization",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "deep-q-networks",
      "title": "Deep Q-Networks",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Approximate action values with a network, and keep the training stable.",
      "prerequisites": [
        "probability-foundations",
        "convex-optimization",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-regression",
        "convolutional-neural-networks",
        "neural-network-regularization",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.10-RF3-deep-q-networks.md",
      "code": "RF3",
      "number": "4.10",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Convex Optimization",
        "Eigenvalues and Spectral Theory",
        "Linear Regression",
        "Convolutional Networks",
        "Regularization",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "policy-gradient-methods",
      "title": "Policy Gradient Methods",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Differentiate expected reward with respect to a policy, and reduce the variance.",
      "prerequisites": [
        "probability-foundations",
        "convex-optimization",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-regression",
        "convolutional-neural-networks",
        "neural-network-regularization",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.11-RF4-policy-gradient-methods.md",
      "code": "RF4",
      "number": "4.11",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Convex Optimization",
        "Eigenvalues and Spectral Theory",
        "Linear Regression",
        "Convolutional Networks",
        "Regularization",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "rlhf-preference-optimization",
      "title": "RLHF and Preference Optimization",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Train on human preferences with a reward model, PPO, and the direct alternatives.",
      "prerequisites": [
        "probability-foundations",
        "convex-optimization",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-regression",
        "convolutional-neural-networks",
        "neural-network-regularization",
        "recurrent-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.12-RF5-rlhf-preference-optimization.md",
      "code": "RF5",
      "number": "4.12",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Convex Optimization",
        "Eigenvalues and Spectral Theory",
        "Linear Regression",
        "Convolutional Networks",
        "Regularization",
        "Recurrent Neural Networks"
      ]
    },
    {
      "id": "neural-operators",
      "title": "Neural Operators",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn a map between functions, and solve a whole family of PDEs at once.",
      "prerequisites": [
        "backpropagation-mechanics",
        "pytorch-essentials",
        "optimization-adam-sgd",
        "convex-optimization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.13-XT2-neural-operators.md",
      "code": "XT2",
      "number": "4.13",
      "prerequisiteTitles": [
        "Matrix Calculus and Backpropagation",
        "PyTorch",
        "Optimization",
        "Convex Optimization",
        "Convolutional Networks"
      ]
    },
    {
      "id": "graph-neural-networks",
      "title": "Graph Neural Networks",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Pass messages between neighbours, keep the output permutation-invariant, and choose an aggregator.",
      "prerequisites": [
        "convolutional-neural-networks",
        "transformer-fundamentals",
        "linear-regression",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "singular-value-decomposition",
        "neural-networks-perceptrons-mlps-activations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.14-XT3-graph-neural-networks.md",
      "code": "XT3",
      "number": "4.14",
      "prerequisiteTitles": [
        "Convolutional Networks",
        "Attention Mechanisms",
        "Linear Regression",
        "Eigenvalues and Spectral Theory",
        "The Singular Value Decomposition",
        "MLPs and Activations"
      ]
    },
    {
      "id": "spectral-graph-networks",
      "title": "Spectral Graph Networks and Their Limits",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Read a graph through the Laplacian spectrum, and see what message passing can never distinguish.",
      "prerequisites": [
        "graph-neural-networks",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.15-XT4-spectral-graph-networks.md",
      "code": "XT4",
      "number": "4.15",
      "prerequisiteTitles": [
        "Graph Neural Networks",
        "Eigenvalues and Spectral Theory"
      ]
    },
    {
      "id": "hierarchical-vision-architectures",
      "title": "Hierarchical Vision Architectures: Swin and ConvNeXt",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "See why a plain Vision Transformer cannot replace a ResNet backbone, how Swin rebuilds the ResNet pyramid with windowed attention, and what ConvNeXt's ablation says about attention versus convolution.",
      "prerequisites": [
        "residual-networks",
        "transformer-fundamentals",
        "vision-transformers-vit-attention"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.16-CV7-hierarchical-vision-architectures.md",
      "code": "CV7",
      "number": "4.16",
      "prerequisiteTitles": [
        "ResNets and Compound Scaling",
        "Attention Mechanisms",
        "Vision Transformers"
      ]
    }
  ];

  window.AIO_CONTENT = { modules };
})();
