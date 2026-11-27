(function () {
  const problems = [
      {
            "id": "rf3-dqn-tour",
            "moduleId": "deep-q-networks",
            "title": "Deep Q-Networks Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rf3-dqn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. A linear TD update diverging only when function approximation, bootstrapping and off-policy data all meet, overestimation against double DQN's target, and a real DQN on CartPole with its replay buffer and target network removed one at a time.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "xt2-neural-operator-tour",
            "moduleId": "neural-operators",
            "title": "Neural Operators Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=xt2-neural-operator-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "A spectral layer recovering the heat equation's multipliers from data and working on grids it never saw, DeepONet's factorization by least squares, mode truncation on smooth, steep and discontinuous fields, and a linear spectral operator's ceiling on nonlinear Burgers.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "xt3-gnn-tour",
            "moduleId": "graph-neural-networks",
            "title": "Graph Neural Networks Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=xt3-gnn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Renumbering the nodes shown to renumber a GCN's output and nothing else, why GCN normalises, sum, mean and max told apart on neighbour sets each cannot distinguish, and node classification rising then collapsing with depth as features over-smooth.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv7-hierarchical-vision-tour",
            "moduleId": "hierarchical-vision-architectures",
            "title": "Hierarchical Vision Architectures Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv7-hierarchical-vision-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Window attention cutting stage-1 cost from 2.0 to 0.15 billion multiply-adds and the saving vanishing by stage 4, the shift mask checked against the true shifted partition, patch merging rebuilding the 56-to-7 pyramid, and the ConvNeXt training recipe outweighing the final architecture gap.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "xt4-spectral-tour",
            "moduleId": "spectral-graph-networks",
            "title": "Spectral Graph Networks Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=xt4-spectral-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Laplacian eigenvectors reading as graph frequency, a Chebyshev polynomial matching a full spectral filter while staying local, two graphs message passing cannot separate though their spectra differ, and over-squashing measured at equal distance.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ps6-mutual-information-tour",
            "moduleId": "mutual-information",
            "title": "Mutual Information Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ps6-mutual-information-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "y = x^2 at correlation zero and mutual information of 2.7 bits, processing that can only lose information measured along a chain, the positive bias of a histogram estimate on independent data, and the information bottleneck traced by its fixed-point iteration.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf12-flash-attention-tour",
            "moduleId": "flash-attention",
            "title": "FlashAttention Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf12-flash-attention-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Tiled attention matching the standard output to rounding while its peak memory stays flat, the online softmax stepped through by hand and surviving scores that overflow the naive form, and the traffic arithmetic.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf13-sparse-attention-tour",
            "moduleId": "sparse-long-context-attention",
            "title": "Sparse and Long-Context Attention Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf13-sparse-attention-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "A stack of windows whose reach is linear in depth while the far end gets a thousandth of the mass, global tokens working only when non-causal, renormalisation when an attention sink is evicted, and eviction policies on a planted fact.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf14-low-rank-tour",
            "moduleId": "low-rank-hashing-attention",
            "title": "Low-Rank and Hashing Attention Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf14-low-rank-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Attention spectra for diffuse and sharp patterns, Nystrom and Linformer measured against the Eckart-Young floor, Linformer's causality violation in one matrix, and LSH bucket collisions matched against the theoretical curve.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf15-ssm-tour",
            "moduleId": "state-space-models",
            "title": "State-Space Models Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf15-ssm-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "The recurrence and its convolution matching to rounding, a random matrix forgetting exponentially while HiPPO's decay stays polynomial, an input gate doing what no fixed dynamics can, and a scan in logarithmic depth.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf16-rag-tour",
            "moduleId": "rag-retrieval-embeddings",
            "title": "RAG and Retrieval Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf16-rag-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "BM25 and dense retrieval each winning on the queries the other misses, rank fusion recovering both at a cost, a fact diluted out of a long document until it is chunked, and IVF search trading recall for distance computations.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "mm2-vlm-tour",
            "moduleId": "vision-language-models",
            "title": "Vision-Language Models Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=mm2-vlm-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Connector sizes and the context an image eats, a query-token summary keeping the image's energy while losing a small detail, Flamingo's zero gate leaving the base model exact while still receiving a gradient, and a model that barely uses its image exposed by ablation.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rf1-mdp-tour",
            "moduleId": "markov-decision-processes",
            "title": "Markov Decision Processes Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rf1-mdp-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Value iteration checked against the exact linear solve, the Bellman operator's contraction never exceeding gamma in 2000 random pairs, value iteration against policy iteration, and a chain where going for the far reward is optimal only inside a window of gamma.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rf2-td-tour",
            "moduleId": "temporal-difference-learning",
            "title": "Temporal-Difference Learning Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rf2-td-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "TD and Monte Carlo racing on a random walk, SARSA and Q-learning choosing different paths on the cliff, and maximization bias measured then removed by double Q-learning.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rf4-policy-gradient-tour",
            "moduleId": "policy-gradient-methods",
            "title": "Policy Gradient Methods Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rf4-policy-gradient-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "The score-function gradient matched against the exact one, a baseline leaving the mean alone and rescuing learning from a large constant reward, GAE's lambda dialling between biased and noisy, and the PPO clip case by case.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rf5-rlhf-tour",
            "moduleId": "rlhf-preference-optimization",
            "title": "RLHF and Preference Optimization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rf5-rlhf-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Bradley-Terry recovering hidden scores from comparisons, the KL-tilted policy matched to its closed form, a reward model correlating 0.94 with the truth still exploited as the penalty falls, and DPO reaching the same place with no reward model.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv6-transfer-tour",
            "moduleId": "transfer-learning",
            "title": "Transfer Learning Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv6-transfer-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Scratch, frozen and fine-tuned models compared from 20 labels to 12,500, the source task forgotten as the backbone rate rises, and scratch beating everything at every budget when the two tasks share nothing.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf11-linear-attention-tour",
            "moduleId": "linear-attention",
            "title": "Linear Attention Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf11-linear-attention-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "The reassociation exact to rounding and timed against the quadratic form, a recurrent state that never grows, a permutation matrix leaving 94% of its energy out of reach at rank 64, and trigonometric features going negative half the time where positive ones cannot.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "nl5-adaptation-tour",
            "moduleId": "fine-tuning-adaptation",
            "title": "Fine-Tuning and Adaptation Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=nl5-adaptation-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "A LoRA update fitted against rank on a real rank-8 target, merged weights matching the adapter to rounding, fifty tasks on one base model, and reasoning chains compounding their per-step error.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rp1-contrastive-tour",
            "moduleId": "contrastive-learning",
            "title": "Contrastive Learning Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rp1-contrastive-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. InfoNCE by hand, temperature deciding which negatives get the gradient, the collapsed loss sitting exactly at log(2N-1), and an encoder taught to discard whichever factor the augmentation randomises.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rp2-non-contrastive-tour",
            "moduleId": "non-contrastive-methods",
            "title": "Non-Contrastive Methods Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rp2-non-contrastive-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. A real encoder collapsing without its stop-gradient or predictor while its loss looks better than the healthy run's, BYOL and SimSiam staying spread out, and VICReg and Barlow Twins keeping every dimension alive with no asymmetry at all.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rp3-ssl-tour",
            "moduleId": "self-supervised-learning",
            "title": "Self-Supervised Learning Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rp3-ssl-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. A perfect pretext score that ranks two encoders the wrong way round once its planted cue is removed, a linear probe at 0.975 and k-NN at 0.120 on the same features until they are whitened, and accuracy against the label budget.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "rp4-ssl-vision-tour",
            "moduleId": "self-supervised-vision",
            "title": "Self-Supervised Vision Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=rp4-ssl-vision-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Neighbour survival against mask ratio on a real 14x14 grid, interpolation's error on a smooth image, MAE's encoder and decoder costs counted for ViT-Base and ViT-Large, and DINO's centring and sharpening each shown to prevent the other's collapse.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "mm1-multimodal-tour",
            "moduleId": "cross-attention-multimodal-attention",
            "title": "Multimodal Alignment Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=mm1-multimodal-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Cross-attention counted against joint attention, CCA aligning two unrelated encoders, recall collapsing as the gallery grows with the model unchanged, a caption pair no pooled score can separate, and a retrieve-then-rerank cascade measured.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "gm2-families-tour",
            "moduleId": "generative-model-families",
            "title": "Generative Model Families Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=gm2-families-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "An autoregressive model's exact likelihood matched against its samples, the squared-error optimum on a two-mode target landing where no data exists, and FID, precision and recall told apart on collapse, noise and memorisation.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "gm3-vae-tour",
            "moduleId": "vae-encoder-decoder-generation",
            "title": "Variational Autoencoders Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=gm3-vae-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "The closed-form KL matched by Monte Carlo, reparameterization at 12x lower variance than the score-function estimator, the ELBO's gap equal to the KL from the true posterior in every row, and importance weights closing that gap.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "gm5-diffusion-tour",
            "moduleId": "diffusion-models",
            "title": "Diffusion Models Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=gm5-diffusion-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "The one-shot forward formula matching a thousand simulated steps, noise prediction shown to be the score by binning four million samples, and a full DDPM sampler recovering a two-mode distribution with the exact denoiser in place of a network.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "gm6-sampling-guidance-tour",
            "moduleId": "diffusion-sampling-guidance",
            "title": "Diffusion Sampling and Guidance Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=gm6-sampling-guidance-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "DDIM and stochastic sampling measured against the true distribution from 1000 steps down to 5, deterministic sampling inverted back to its starting noise, guidance pushing the mean past the conditional it extrapolates from, and the steps a linear schedule wastes.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf8-vit-tour",
            "moduleId": "vision-transformers-vit-attention",
            "title": "Vision Transformers Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf8-vit-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Patch embedding shown identical to a stride-16 convolution, tokens that move exactly under a whole-patch shift and change under a one-pixel one, attention at 4% of a layer at 224 and 81% at 2240, and the position grid resized.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "xt1-pinn-tour",
            "moduleId": "physics-informed-neural-networks",
            "title": "Physics-Informed Neural Networks Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=xt1-pinn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Autograd's second derivative matched to machine precision, a PINN solving a boundary-value problem with no solution data, soft boundary weights against a hard constraint, and spectral bias on a two-frequency target that Fourier features repair at the right scale.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "gm1-autoencoder-tour",
            "moduleId": "representation-learning-autoencoders-vaes-latent-spaces",
            "title": "Autoencoders and Latent Spaces Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=gm1-autoencoder-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. A linear autoencoder matching PCA's reconstruction exactly with latent axes that are neither ordered nor uncorrelated, a denoising autoencoder learning what an overcomplete plain one will not, and a latent space where 65% of the bounding box is empty.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "gm4-gan-tour",
            "moduleId": "generative-adversarial-networks",
            "title": "GANs Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=gm4-gan-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. The optimal discriminator matched numerically to five decimals, the saturating generator loss going flat exactly where the non-saturating one gives a signal, and mode collapse measured on a mixture of eight Gaussians.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "nl4-lstm-tour",
            "moduleId": "lstm-gru",
            "title": "LSTM and GRU Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=nl4-lstm-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. The gated gradient decaying orders of magnitude more slowly than a plain RNN's, addition against multiplication over 100 steps, and a default-initialised LSTM failing a copy task at chance that the same LSTM with forget bias 2 solves exactly.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ps5-entropy-kl-tour",
            "moduleId": "entropy-kl-divergence",
            "title": "Entropy and KL Divergence Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ps5-entropy-kl-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Entropy checked against Huffman coding as the bound it is, cross-entropy splitting exactly into entropy plus KL in every row, and a single Gaussian fitted to a bimodal target landing between the modes under forward KL and on one of them under reverse.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ul4-kernel-pca-tour",
            "moduleId": "kernel-pca",
            "title": "Kernel PCA Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ul4-kernel-pca-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Two concentric rings that linear PCA separates at 0.17 and an RBF kernel at 1.82, the four-term centering that has to happen in feature space, and a gamma sweep showing the usable window is about one order of magnitude wide.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ul5-manifold-tour",
            "moduleId": "manifold-learning-tsne",
            "title": "Manifold Learning and t-SNE Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ul5-manifold-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "A swiss roll where PCA keeps 0.36 of the true sheet neighbourhoods and t-SNE 0.87, cluster radii and between-cluster gaps shown to be distorted by factors of 17 and 1.7, and the perplexity sweep peaking at 30.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "dl6-stochastic-opt-tour",
            "moduleId": "stochastic-nonconvex-optimization",
            "title": "Stochastic and Non-Convex Optimization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=dl6-stochastic-opt-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Minibatch gradient noise measured unbiased and falling as 1/sqrt(batch), SGD settling at a floor the learning rate sets rather than converging, and a saddle point noiseless descent sits on for ever that 1e-6 of noise escapes.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf10-gqa-mla-tour",
            "moduleId": "gqa-mla-attention-complexity",
            "title": "GQA and MLA Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf10-gqa-mla-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Grouped-query attention shown to reproduce MHA exactly when groups equal heads, the cache falling 8x while the FLOPs stay identical, and MLA's absorption trick verified to 8e-15 so the reconstruction never has to happen.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "nl3-rnn-tour",
            "moduleId": "recurrent-neural-networks",
            "title": "Recurrent Neural Networks Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=nl3-rnn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "One recurrence unrolled with a parameter count independent of sequence length, the gradient through 50 steps spanning 20 orders of magnitude between recurrent scales 0.3 and 3.0, and the forward pass forgetting its first input within about 21 steps at every scale.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf7-rope-tour",
            "moduleId": "positional-encoding-rope",
            "title": "Positional Encoding Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf7-rope-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "RoPE's relative-position property verified to twelve places even at position 1000, norms unchanged by the rotation, wavelengths from 6 to 47,000 tokens across the coordinate pairs, and position interpolation explained by how much of each pair's circle the model has actually seen.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf9-kv-cache-tour",
            "moduleId": "kv-caching",
            "title": "KV Caching Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf9-kv-cache-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. The cache formula checked byte-for-byte against a real cache, 10.7 GB per sequence for a 70B model at 4096 tokens, and caching timed against recomputing from break-even at d=64 to 12x at d=512.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "nl1-tokenization-tour",
            "moduleId": "tokenization",
            "title": "Tokenization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=nl1-tokenization-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "BPE merges learned from a corpus and read step by step, the vocabulary-against-sequence-length trade measured, and 1234 and 1235 segmenting completely differently - most of why language models are bad at arithmetic.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "nl2-embeddings-tour",
            "moduleId": "word-embeddings",
            "title": "Word Embeddings Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=nl2-embeddings-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Embeddings factored out of a PPMI matrix with the frequency component dropped, word classes separating at 0.39 across against 0.999 within, the analogy test returning one of its own inputs when they are not excluded, and the Frobenius norm of the Gram matrix matching its SVD form exactly.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf3-families-tour",
            "moduleId": "transformer-architectures-bert-mlm",
            "title": "Transformer Architecture Families Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf3-families-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "The three families built from nothing but their attention mask, information flow traced by editing a token inside and outside a prefix, and an encoder-decoder costing 2.33x a decoder of the same depth.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf4-objectives-tour",
            "moduleId": "pretraining-objectives",
            "title": "Pretraining Objectives Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf4-objectives-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Causal and masked language modelling on one sequence, the 6.7x difference in predictions each extracts from the same tokens, and a span-corruption input and target built by hand.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf5-decoding-tour",
            "moduleId": "transformer-architectures-gpt-autoregressive",
            "title": "Language Modelling and Decoding Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf5-decoding-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Perplexity shown to be the effective branching factor, temperature and top-p reshaping one fixed distribution, and greedy decoding falling into a three-token loop that sampling escapes.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf6-seq2seq-tour",
            "moduleId": "transformer-architectures-t5-encoder-decoder",
            "title": "Sequence-to-Sequence and Attention Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf6-seq2seq-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. An encoder-decoder trained to reverse a sequence, the cross-attention it learns turning out to be exactly the anti-diagonal alignment, and the same model without attention reaching 0.32 where it reached 1.00.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv2-vision-training-tour",
            "moduleId": "computer-vision-classification-augmentation",
            "title": "Training Vision Classifiers Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv2-vision-training-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Normalization statistics from the training split and the leak from using the test split's, augmentation turning a memorised 40-image set from 0.53 test accuracy to 0.69, and resolution costing 4x in convolution against 16x in attention.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv3-resnets-tour",
            "moduleId": "residual-networks",
            "title": "ResNets and Compound Scaling Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv3-resnets-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. A plain stack's gradient underflowing to zero by depth 40 where a residual stack's holds steady, the residual block shown to start as the identity, plain training loss getting worse with depth, and the channels-double-resolution-halves pattern costing identical FLOPs at every stage.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf1-attention-tour",
            "moduleId": "transformer-fundamentals",
            "title": "Attention Mechanisms Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf1-attention-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Attention computed by hand on four tokens, the 1/sqrt(d) scaling holding softmax entropy near 5 bits from d=4 to d=1024 where unscaled it collapses to 0.20, a causal mask tested by editing the last token, and heads shown to cost no parameters.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "tf2-transformer-block-tour",
            "moduleId": "transformer-block",
            "title": "The Transformer Block Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=tf2-transformer-block-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. The four parts with the feed-forward holding two thirds of them, a one-token perturbation spreading through attention but not the feed-forward, attention shown permutation-equivariant, and the pre-norm gradient 31x the post-norm one at depth 40.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv4-unet-tour",
            "moduleId": "semantic-segmentation-unet-masks",
            "title": "U-Net Segmentation Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv4-unet-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Encoder shapes down to a 4x4 bottleneck, a diagonal edge losing a sixth of its pixels through it and recovered exactly from a skip, Dice and IoU shown to determine each other, and 99% of cross-entropy's gradient coming from background on a 1% foreground.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv5-detection-tour",
            "moduleId": "object-detection-fpn-yolo",
            "title": "Object Detection Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv5-detection-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "IoU by hand and shown scale-free across three orders of magnitude, NMS collapsing five detections onto two objects, average precision built from a ranked list, and AP falling from 0.75 to 0.08 on identical predictions as the threshold tightens.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ps3-generalization-tour",
            "moduleId": "generalization-bounds",
            "title": "Generalization Bounds Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ps3-generalization-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Hoeffding's bound measured against the tail it actually bounds - ninefold loose at worst, and no violations at all in 200,000 trials once the error is small - then the test-set size a given precision costs and the sqrt(log H) price of choosing among many candidates.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml6-evaluation-tour",
            "moduleId": "model-evaluation",
            "title": "Model Evaluation Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml6-evaluation-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A 99%-accurate model that finds nothing, the confusion matrix behind every metric, five thresholds on one set of scores looking like five models, ROC-AUC holding at 0.98 while PR-AUC collapses to 0.58, and a distorted model with identical ROC-AUC and 70x the calibration error.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma4-matrix-calculus-tour",
            "moduleId": "backpropagation-mechanics",
            "title": "Matrix Calculus and Backpropagation Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma4-matrix-calculus-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Three Jacobian identities checked against central differences, a two-layer backward pass written by hand and matching autograd to 1e-16, and the backward pass timed against finite differences as the parameter count grows - 20x, then 100x, then 637x.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma5-svd-tour",
            "moduleId": "singular-value-decomposition",
            "title": "The Singular Value Decomposition Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma5-svd-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "The three factors and the norms you can read off them, truncation error matching the discarded singular values exactly as Eckart-Young says, rank as a tolerance on a spectrum that is 1e-15 rather than zero, and the pseudoinverse shown to be the minimum-norm solution.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma6-conditioning-tour",
            "moduleId": "matrix-norms-conditioning",
            "title": "Matrix Norms and Conditioning Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma6-conditioning-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Three norms from one spectrum, a condition number of 1e10 moving a tenth-digit perturbation into the first, the normal equations returning 56% error where QR returns 2e-9, and unscaled features costing eight orders of magnitude of conditioning.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma7-convex-optimization-tour",
            "moduleId": "convex-optimization",
            "title": "Convex Optimization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma7-convex-optimization-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Convexity decided by Hessian eigenvalues, gradient descent flipping from converging to diverging between step sizes 0.0999 and 0.1001 where the theory puts the limit at 2/L, and a non-convex loss returning two different minima depending only on where you started.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml11-pca-tour",
            "moduleId": "principal-component-analysis",
            "title": "Principal Component Analysis Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml11-pca-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Components from the covariance eigendecomposition with variance explained summing to one, reconstruction error equal to the discarded eigenvalues to machine precision, PC1 becoming whichever feature has the big units, and whitening multiplying a near-empty direction by 98x.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py2-pandas-tour",
            "moduleId": "pandas-data-cleaning-storing",
            "title": "Pandas Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py2-pandas-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A worked run-through of every pandas call in the module, in the same order and with the same comments, against one small table. Each group shows the table it uses, then prints each call above the value it returns.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma1-vectors-tour",
            "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
            "title": "Vectors and Matrices Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma1-vectors-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Every idea in the module, implemented and run on numbers small enough to check on paper: lengths, dot products, angles, the projection worked example step by step, matrices as maps, and the three things Ax = b can do.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py5-sklearn-tour",
            "moduleId": "scikit-learn-api-ml-pipelines",
            "title": "Scikit-Learn Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py5-sklearn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Every idea in the module fitted on a small dataset: what each transformer stores, why a pipeline's scaler sees only the training rows, stratified folds against plain ones, and a leakage demonstration on 400 columns of pure noise.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma3-calculus-tour",
            "moduleId": "calculus-gradients",
            "title": "Calculus and Gradients Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma3-calculus-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Every derivative in the module checked against finite differences: the activation derivatives, the vector-Jacobian product a backward pass computes, the steepest direction, and a Hessian classified as bowl, saddle or dome.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ps1-probability-tour",
            "moduleId": "probability-foundations",
            "title": "Probability and Bayes Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ps1-probability-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The overview's screening example counted out, then simulated on two million people, plus independence, the variance of a sum, and every named distribution checked against its formula.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml4-knn-tour",
            "moduleId": "k-nearest-neighbours",
            "title": "k-Nearest Neighbours Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml4-knn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The algorithm in eight lines, k swept from 1 to n, the effect of rescaling one column, and the distance ratio that makes 'nearest' meaningless in high dimensions.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "dl5-optimization-tour",
            "moduleId": "optimization-adam-sgd",
            "title": "Optimization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=dl5-optimization-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Every update rule in the module driven over the narrow valley from the overview, with the stability limit, bias correction, and why weight decay in the loss behaves wrongly under Adam.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml2-linear-regression-tour",
            "moduleId": "linear-regression",
            "title": "Linear Regression Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml2-linear-regression-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The overview's four points fitted by the normal equations, the residual shown perpendicular to both columns, and ridge pulling two collinear coefficients back from -13.7 and +16.7 while holding their sum.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml3-logistic-regression-tour",
            "moduleId": "logistic-regression",
            "title": "Logistic Regression Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml3-logistic-regression-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The sigmoid and the log-odds, a fit by gradient descent checked against scikit-learn, the Hessian shown positive definite, weights running away on separable data, and what moving the threshold does.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml5-bias-variance-tour",
            "moduleId": "bias-variance-model-selection",
            "title": "Bias, Variance, and Model Selection Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml5-bias-variance-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The decomposition measured rather than stated: 300 refits per degree, bias squared falling as variance rises, their sum matching the measured error, and the optimism of a selected cross-validation score.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ma2-eigenvalues-tour",
            "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "title": "Eigenvalues Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ma2-eigenvalues-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The module's worked example computed from the characteristic equation and checked against the trace and determinant, then the spectral theorem's three promises verified on a random symmetric matrix.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml7-svm-tour",
            "moduleId": "support-vector-machines",
            "title": "Support Vector Machines Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml7-svm-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "The margin width and support vectors of a hard-margin fit on six points, then C traded against margin width and the number of support vectors.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml12-kernels-tour",
            "moduleId": "kernel-methods-svms",
            "title": "Kernels and the Kernel Trick Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml12-kernels-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "The RBF kernel computed from its formula and from the series expansion that shows it is infinite-dimensional, then a gamma-by-C sweep where training accuracy reaches 1.000 while cross-validation collapses.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml8-decision-trees-tour",
            "moduleId": "decision-trees",
            "title": "Decision Trees Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml8-decision-trees-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Gini and entropy measured on a node, the information gain from a real split, and the depth sweep where training accuracy reaches 1.000 while test accuracy falls.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml9-ensembles-tour",
            "moduleId": "ensembles-bagging-boosting",
            "title": "Ensembles Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml9-ensembles-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Bagging and a random forest measured against one unpruned tree, how far a single tree moves between resamples, and boosting with and without shrinkage.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml8-kmeans-tour",
            "moduleId": "k-means-clustering",
            "title": "k-Means Clustering Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml8-kmeans-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Lloyd's algorithm written out and converging on six points, the four data shapes the objective cannot find, and inertia against the silhouette for choosing K.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml9-hierarchical-tour",
            "moduleId": "hierarchical-clustering",
            "title": "Hierarchical Clustering Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml9-hierarchical-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "A merge table read row by row, the same tree cut at four heights, the four linkage criteria compared, and a bridge of 30 points chaining two blobs under single linkage.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml10-gmm-tour",
            "moduleId": "gaussian-mixture-models",
            "title": "Gaussian Mixture Models Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml10-gmm-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "A tight cluster inside a broad one that k-means cannot split, the responsibilities a mixture assigns instead, EM's log-likelihood rising every iteration, and what each covariance type costs.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml11-dbscan-tour",
            "moduleId": "density-based-clustering",
            "title": "Density-Based Clustering Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml11-dbscan-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Two crescents and twenty planted outliers, the narrow band of eps that recovers them, and reading eps off the k-distance curve without labels.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ps3-inference-tour",
            "moduleId": "statistics-hypothesis-testing",
            "title": "Statistical Inference Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ps3-inference-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Ten thousand confidence intervals counted for coverage, Bessel's correction measured, p-values shown uniform under the null, twenty tests producing a false alarm 63% of the time, and a bootstrap standard error for the median.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml1-preprocessing-tour",
            "moduleId": "data-processing-features",
            "title": "Data Preprocessing Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml1-preprocessing-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The overview's sentinel age column, what each repair costs the distribution, robust scaling against an outlier, a log transform that preserves ordering, and a target encoder scoring 0.76 on a coin flip.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ps2-expectation-tour",
            "moduleId": "expectations-multivariate-distributions",
            "title": "Expectation and Joint Distributions Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ps2-expectation-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The two thermometers from the overview, the variance of a sum with its covariance term, a perfect nonlinear relationship correlating at zero, and the central limit theorem by simulation.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "dl1-mlp-tour",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "MLPs and Activations Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=dl1-mlp-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Every straight line failing on XOR at 0.75, the two ReLU features that fix it, two linear layers collapsing into one, and a network trained on XOR in twenty lines of NumPy.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "dl2-regularization-tour",
            "moduleId": "neural-network-regularization",
            "title": "Regularization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=dl2-regularization-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "An overfit built on purpose, then ridge, lasso, dropout's scaling and early stopping each measured against it.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "dl3-normalization-tour",
            "moduleId": "normalization",
            "title": "Normalization Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=dl3-normalization-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "BatchNorm standardising columns and LayerNorm standardising rows on the same matrix, and gradient clipping bounding a step's length without turning it.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "dl4-training-tour",
            "moduleId": "model-training",
            "title": "Learning Rates and Batch Size Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=dl4-training-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The same model at four learning rates - barely moved, trained, trained, diverged - then warmup into cosine decay across six peak rates, what batch size changes about the gradient, and the loss curve that diagnoses each failure.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "cv1-cnn-tour",
            "moduleId": "convolutional-neural-networks",
            "title": "Convolutional Networks Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=cv1-cnn-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A convolution in four lines, the same detector finding a line wherever it moves, the output-size formula checked against the loop, receptive field growth, and pooling absorbing a shift.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py3-plotting-tour",
            "moduleId": "plotting-matplotlib-seaborn",
            "title": "Matplotlib and Seaborn Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py3-plotting-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Runnable cells that draw each plot the module describes: the same data at three bin widths, overplotting against hexbin, a linear and a log axis, a truncated bar chart, three residual shapes, and seaborn's aggregating default. Run the cells and look at what they draw.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py6-pytorch-tour",
            "moduleId": "pytorch-essentials",
            "title": "PyTorch Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py6-pytorch-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Tensors and views, the autograd worked example, what registers on a Module, dropout's scaling, a full training loop, and the gradient growing when zero_grad is missing.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py4-colab-template",
            "moduleId": "colab-markdown-notebooks",
            "title": "Colab Notebook Template",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py4-colab-template",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Download this one and open it in Colab - it is a skeleton to copy into your own work. The setup cell, the seeds, the version record, a state check, output discipline, and a Markdown cell worth imitating.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py1-function-tour",
            "moduleId": "programming-essentials",
            "title": "NumPy Function Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py1-function-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A worked run-through of every function in the NumPy Programming module, in the same order and with the same comments. Each group defines its inputs, then prints each call above the value it returns. Nothing to solve \u2014 run it top to bottom, or jump to the section you are looking up.",
            "answer": "There is no answer to check. The notebook is the answer: every cell already carries the output its code produces."
      },
      {
            "id": "orientation-implementation-task",
            "moduleId": "colab-markdown-notebooks",
            "title": "Pandas Data Cleaning and Summary Statistics",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=orientation",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Pandas data cleaning + summary statistics. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell checks all three answers (floats are checked with a small tolerance). All three must be correct to pass."
      },
      {
            "id": "notebooks-markdown-implementation-task",
            "moduleId": "plotting-matplotlib-seaborn",
            "title": "Exploratory Data Analysis Practice",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=notebooks-markdown",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Exploratory data analysis with pandas (correlation, group comparison). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the ground truth and checks all three answers (floats with tolerance)."
      },
      {
            "id": "python-core-implementation-task",
            "moduleId": "programming-essentials",
            "title": "Core Python Data Processing Practice",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=python-core",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Core Python: dicts, loops, comprehensions (no pandas). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the ground truth independently and checks all three answers."
      },
      {
            "id": "vectors-matrices-implementation-task",
            "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
            "title": "Nearest-Centroid Classifier From Scratch",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=vectors-matrices",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "NumPy vector arithmetic: means, norms, broadcasting (no sklearn). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "linear-transformations-eigen-implementation-task",
            "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "title": "Power Iteration for the Dominant Eigenvector",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=linear-transformations-eigen",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Power iteration (repeated matrix-vector products + normalization). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Eigenvalue must be within 0.1% of the truth and your eigenvector must satisfy |cosine similarity| > 0.999 with the true one."
      },
      {
            "id": "linear-algebra-implementation-task",
            "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
            "title": "Least Squares by the Normal Equations",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=linear-algebra",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Normal equations / `np.linalg.solve` (no sklearn estimators). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "matrix-calculus-implementation-task",
            "moduleId": "backpropagation-mechanics",
            "title": "Gradient Checking with Finite Differences",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=matrix-calculus",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Chain rule on matrices; verify against finite differences. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell runs a central-difference gradient check on every parameter. Maximum relative error must be below 1e-4."
      },
      {
            "id": "probability-statistics-implementation-task",
            "moduleId": "probability-foundations",
            "title": "Gaussian Naive Bayes From Scratch",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=probability-statistics",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Bayes' rule with Gaussian likelihoods and log-probabilities. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "calculus-foundations-implementation-task",
            "moduleId": "calculus-gradients",
            "title": "Curve Fitting with Gradient Descent",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=calculus-foundations",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Batch gradient descent on MSE (no closed form, no sklearn). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "data-processing-implementation-task",
            "moduleId": "data-processing-features",
            "title": "Data Preprocessing Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=data-processing",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Missing-value handling, type coercion, categorical encoding, scaling. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "numpy-pandas-implementation-task",
            "moduleId": "pandas-data-cleaning-storing",
            "title": "Pandas GroupBy and Vectorization Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=numpy-pandas",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Pandas groupby / value_counts / boolean masks (no Python loops over rows). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the truth and checks all four answers."
      },
      {
            "id": "classical-ml-overview-implementation-task",
            "moduleId": "linear-regression",
            "title": "Classical ML Baseline Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=classical-ml-overview",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Any classical scikit-learn model + a validation split. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "linear-regression-implementation-task",
            "moduleId": "linear-regression",
            "title": "Ridge Regression Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=linear-regression",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Ridge (L2-regularized) linear regression. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "logistic-regression-implementation-task",
            "moduleId": "logistic-regression",
            "title": "Logistic Regression by Gradient Descent",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=logistic-regression",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Sigmoid + binary cross-entropy + your own gradient descent loop. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "knn-implementation-task",
            "moduleId": "k-nearest-neighbours",
            "title": "k-Nearest Neighbors From Scratch",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=knn",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "K-nearest neighbors with feature standardization (no sklearn). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "decision-trees-implementation-task",
            "moduleId": "decision-trees",
            "title": "Decision Tree Classification Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=decision-trees",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Decision tree with depth tuning (sklearn allowed). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "random-forests-implementation-task",
            "moduleId": "ensembles-bagging-boosting",
            "title": "Random Forest Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=random-forests",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Random forest (bagging + feature subsampling). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "gradient-boosting-implementation-task",
            "moduleId": "ensembles-bagging-boosting",
            "title": "Gradient Boosting Regression Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=gradient-boosting",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Gradient-boosted trees for regression. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "neural-networks-implementation-task",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "Multilayer Perceptron Classification Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=neural-networks",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A small multilayer perceptron (sklearn MLP or PyTorch). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "model-training-implementation-task",
            "moduleId": "bias-variance-model-selection",
            "title": "Overfitting and Model Selection Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=model-training",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Train/validation discipline + model-complexity selection. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "past-problems-implementation-task",
            "moduleId": "model-evaluation",
            "title": "End-to-End Tabular Contest Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=past-problems",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Full contest workflow: clean → validate → model → predict. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "calculus-optimization-implementation-task",
            "moduleId": "optimization-adam-sgd",
            "title": "Adam Optimizer From Scratch",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=calculus-optimization",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Momentum / Adam optimizer implemented from scratch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell checks that `f(w_opt) < 0.01` (plain GD with a safe learning rate stalls far above this)."
      },
      {
            "id": "attention-mechanisms-implementation-task",
            "moduleId": "transformer-fundamentals",
            "title": "Scaled Dot-Product Attention with a Causal Mask",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=attention-mechanisms",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Softmax attention with a causal mask, implemented in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
            "id": "mha-gqa-implementation-task",
            "moduleId": "gqa-mla-attention-complexity",
            "title": "Grouped-Query Attention Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=mha-gqa",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Multi-head reshaping + KV-head sharing (GQA) in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
            "id": "mla-implementation-task",
            "moduleId": "gqa-mla-attention-complexity",
            "title": "Multi-Head Latent Attention Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=mla",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Low-rank latent compression of keys/values (DeepSeek-style MLA) in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
            "id": "linear-attention-round2-implementation-task",
            "moduleId": "linear-attention",
            "title": "Linear Attention Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=linear-attention-round2",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Kernel feature maps (elu+1) and associativity of matrix products. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Max absolute difference from the reference (computed the slow O(n²) way, which is mathematically identical) must be below 1e-8."
      },
      {
            "id": "advanced-linear-algebra-implementation-task",
            "moduleId": "singular-value-decomposition",
            "title": "Matrix Completion with Truncated SVD",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=advanced-linear-algebra",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Iterative truncated-SVD imputation (soft-impute style). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. RMSE over the missing entries must be below 0.5 — mean-filling scores roughly 3, so the low-rank structure has to do the work."
      },
      {
            "id": "advanced-optimization-implementation-task",
            "moduleId": "optimization-adam-sgd",
            "title": "Ill-Conditioned Optimization Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=advanced-optimization",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Feature normalization / momentum / Adam for badly scaled problems. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "dimensionality-reduction-implementation-task",
            "moduleId": "principal-component-analysis",
            "title": "PCA From Scratch",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dimensionality-reduction",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "PCA via eigendecomposition of the covariance matrix (no sklearn PCA). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "clustering-implementation-task",
            "moduleId": "k-means-clustering",
            "title": "k-Means From Scratch",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=clustering",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Lloyd's algorithm + k-means++-style restarts (no sklearn KMeans). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Adjusted Rand Index vs the hidden truth must be ≥ 0.75."
      },
      {
            "id": "unsupervised-implementation-task",
            "moduleId": "density-based-clustering",
            "title": "Unsupervised Anomaly Detection Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=unsupervised",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Unsupervised anomaly detection (PCA reconstruction / IsolationForest / distances). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. F1 score on the anomaly class must be ≥ 0.6."
      },
      {
            "id": "convolutional-neural-networks-implementation-task",
            "moduleId": "convolutional-neural-networks",
            "title": "Convolution and Pooling From Scratch",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=convolutional-neural-networks",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implementing convolution, ReLU, and max-pooling with NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell computes the exact reference result with an independent implementation and requires agreement to within 1e-6."
      },
      {
            "id": "computer-vision-round2-implementation-task",
            "moduleId": "computer-vision-classification-augmentation",
            "title": "Data Augmentation Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=computer-vision-round2",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Data augmentation (random shifts) for distribution shift. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "cv2-fgsm-aimed-noise",
            "moduleId": "computer-vision-classification-augmentation",
            "title": "Noise Does Nothing Until You Aim It",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=cv2-fgsm-aimed-noise",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Random noise of three grey levels leaves a 3-versus-9 digit classifier perfect, while the same noise aimed by the gradient's sign leaves it 12% right. Write FGSM, then show the score moves by exactly eps times the L1 norm of w.",
            "answer": "Auto-graded inside the notebook. All five arrays must match to 1e-6, every score shift must equal eps times the L1 norm of w, and the flip thresholds must reproduce the accuracy curve."
      },
      {
            "id": "transformer-fundamentals-implementation-task",
            "moduleId": "positional-encoding-rope",
            "title": "Sinusoidal Positional Encoding Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=transformer-fundamentals",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implementing the sin/cos positional-encoding formula from the paper. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Max absolute difference from the reference matrix must be below 1e-9."
      },
      {
            "id": "model-evaluation-implementation-task",
            "moduleId": "model-evaluation",
            "title": "Class Imbalance and F1 Optimization Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=model-evaluation",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Class imbalance handling + decision-threshold tuning for F1. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell reports precision, recall, and F1 on the test set; F1 must reach the target. Accuracy is shown only to make a point."
      },
      {
            "id": "autoencoders-representation-implementation-task",
            "moduleId": "representation-learning-autoencoders-vaes-latent-spaces",
            "title": "Autoencoder Anomaly Detection Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=autoencoders-representation",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "An autoencoder (PyTorch) or linear bottleneck; score = reconstruction error. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. ROC-AUC of your scores against the hidden flags must be ≥ 0.85."
      },
      {
            "id": "classic-models-implementation-task",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "Perceptron From Scratch",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=classic-models",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The perceptron learning rule, implemented from scratch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "sklearn-workflow-implementation-task",
            "moduleId": "scikit-learn-api-ml-pipelines",
            "title": "Scikit-Learn Pipeline Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=sklearn-workflow",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Pipeline + ColumnTransformer (imputation, encoding, scaling in one object). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "pytorch-basics-implementation-task",
            "moduleId": "pytorch-essentials",
            "title": "PyTorch Training Loop Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=pytorch-basics",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Torch tensors, `nn.Sequential`, an optimizer, and a training loop. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "contest-strategy-implementation-task",
            "moduleId": "model-evaluation",
            "title": "Contest Baseline Workflow Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=contest-strategy",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Time-boxed workflow: majority baseline → simple model → one upgrade. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "backprop-mlp-implementation-task",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "Backpropagation From Scratch",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=backprop-mlp",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A NumPy MLP with hand-written forward and backward passes. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "nlp-foundations-implementation-task",
            "moduleId": "word-embeddings",
            "title": "TF-IDF Text Classification Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nlp-foundations",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "TF-IDF / bag-of-n-grams + linear classifier. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "information-theory-implementation-task",
            "moduleId": "mutual-information",
            "title": "Mutual Information Feature Selection Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=information-theory",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Entropy & mutual information estimation via histogram binning. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "contrastive-learning-implementation-task",
            "moduleId": "contrastive-learning",
            "title": "Contrastive Embedding Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=contrastive-learning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Metric/contrastive embedding + nearest-neighbor classification. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "modern-cnn-architectures-implementation-task",
            "moduleId": "residual-networks",
            "title": "Residual CNN Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=modern-cnn-architectures",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "A small ResNet-style CNN (residual blocks) in PyTorch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "cnn-vision-implementation-task",
            "moduleId": "convolutional-neural-networks",
            "title": "CNN Image Classification Practice",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=cnn-vision",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A small CNN (PyTorch), or a well-tuned MLP, on synthetic images. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "transformer-architectures-implementation-task",
            "moduleId": "transformer-architectures-gpt-autoregressive",
            "title": "Causal Language Modeling Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=transformer-architectures",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Causal language modeling on synthetic sequences (PyTorch), or careful context analysis. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell (~0.86 is optimal)."
      },
      {
            "id": "transformers-implementation-task",
            "moduleId": "transformer-architectures-bert-mlm",
            "title": "Transformer Sequence Classification Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=transformers",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "A small sequence model (transformer encoder / embedding pooling) in PyTorch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "advanced-computer-vision-implementation-task",
            "moduleId": "object-detection-fpn-yolo",
            "title": "Object Localization Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=advanced-computer-vision",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Coordinate regression / detection on images. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Mean Euclidean error over the test set must be below 1.5 pixels."
      },
      {
            "id": "generative-modeling-implementation-task",
            "moduleId": "generative-adversarial-networks",
            "title": "Gaussian Mixture EM Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=generative-modeling",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "The Expectation-Maximization algorithm with full covariances (NumPy). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Adjusted Rand Index vs the hidden truth must be ≥ 0.70."
      },
      {
            "id": "nlp-generative-implementation-task",
            "moduleId": "transformer-architectures-gpt-autoregressive",
            "title": "Character-Level Language Model Practice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=nlp-generative",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "N-gram counts with backoff (or a tiny neural LM) at character level. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Next-character accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "statistical-learning-implementation-task",
            "moduleId": "bias-variance-model-selection",
            "title": "Bias-Variance and Cross-Validation Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=statistical-learning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Cross-validation over model complexity (degree × regularization grid). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
            "id": "efficient-attention-implementation-task",
            "moduleId": "sparse-long-context-attention",
            "title": "Sliding-Window Attention Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=efficient-attention",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Local (windowed) causal attention masks in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
            "id": "reinforcement-learning-implementation-task",
            "moduleId": "temporal-difference-learning",
            "title": "Tabular Q-Learning Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=reinforcement-learning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Tabular Q-learning with epsilon-greedy exploration. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. The evaluation cell runs your greedy policy for 300 fresh episodes and requires an average return ≥ 5.0 (the optimal policy scores ≈ 8; random scores ≈ −15)."
      },
      {
            "id": "multimodal-learning-implementation-task",
            "moduleId": "vision-language-models",
            "title": "Multimodal Feature Fusion Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=multimodal-learning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Feature fusion: combine image and tabular inputs in one model. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "graph-neural-networks-implementation-task",
            "moduleId": "graph-neural-networks",
            "title": "Graph Message Passing Practice",
            "source": "Custom",
            "difficulty": "Very Hard",
            "url": "/editor/?nb=graph-neural-networks",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Neighborhood feature propagation (the core GNN operation) + a classifier. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
            "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
            "id": "theory-vectors-norms-projections",
            "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
            "title": "Vectors, Norms, and Orthogonal Projection",
            "source": "USAAIO-style",
            "difficulty": "Easy",
            "url": "/theory/?id=theory-vectors-norms-projections",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Project a vector onto a direction by hand, prove the leftover residual is orthogonal to it, and write the same computation as vectorized NumPy. 9 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-matrix-linear-maps",
            "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "title": "Matrices as Linear Maps, Rank, and Outer-Product Decomposition",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-matrix-linear-maps",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Recover a matrix from the linear map it performs, find its rank and null space, and split it into the fewest possible rank-one pieces. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-eigen-spectral",
            "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "title": "Eigenvalues, Eigenvectors, and the Spectral Theorem",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-eigen-spectral",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Round 1"
            ],
            "prompt": "Diagonalize a small symmetric matrix by hand, prove its eigenvectors are orthogonal, and derive how fast power iteration converges. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-svd-lowrank",
            "moduleId": "singular-value-decomposition",
            "title": "SVD, the Frobenius Norm, and Optimal Low-Rank Approximation",
            "source": "USAAIO-style",
            "difficulty": "Hard",
            "url": "/theory/?id=theory-svd-lowrank",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 2"
            ],
            "prompt": "Link the SVD of an embedding matrix to the eigenvalues of its similarity matrix, then derive the best low-rank approximation and its exact error. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-matrix-calculus-gradients",
            "moduleId": "backpropagation-mechanics",
            "title": "Matrix Calculus: Derivatives, Gradients, and Hessians",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-matrix-calculus-gradients",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 2"
            ],
            "prompt": "Differentiate tanh and the sigmoid, derive the gradient and Hessian of the mean squared error, then implement that gradient with no loops and no np.linalg. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-chain-rule-activations",
            "moduleId": "calculus-gradients",
            "title": "The Chain Rule, Softmax, and Cross-Entropy",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-chain-rule-activations",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Derive the softmax Jacobian, show that softmax with cross-entropy collapses to predicted minus actual, and write a softmax that cannot overflow. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-probability-bayes",
            "moduleId": "probability-foundations",
            "title": "Bayes' Rule, Conditional Independence, and Naive Bayes",
            "source": "USAAIO-style",
            "difficulty": "Easy",
            "url": "/theory/?id=theory-probability-bayes",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Round 1"
            ],
            "prompt": "Apply Bayes' rule to a screening test, then build a Naive Bayes classifier and count what its independence assumption buys you. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-expectation-mle",
            "moduleId": "expectations-multivariate-distributions",
            "title": "Expectation, Variance, and Maximum Likelihood",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-expectation-mle",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Derive the maximum likelihood estimators for a Gaussian and a Bernoulli, show the variance estimate is biased, and connect least squares to Gaussian noise. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-hoeffding-generalization",
            "moduleId": "generalization-bounds",
            "title": "Hoeffding's Inequality and Generalization",
            "source": "USAAIO-style",
            "difficulty": "Hard",
            "url": "/theory/?id=theory-hoeffding-generalization",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Bound the gap between test error and true error, invert the bound to size a test set, then extend it with a union bound over many candidate models. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-convexity-gradient-descent",
            "moduleId": "convex-optimization",
            "title": "Convexity, Gradient Descent, and Step Sizes",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-convexity-gradient-descent",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Round 2"
            ],
            "prompt": "Prove a convex function has no bad local minima, derive the exact step sizes that converge on a quadratic, and tie the speed to the condition number. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-linear-regression-ols",
            "moduleId": "linear-regression",
            "title": "Linear Regression: Normal Equations and Geometry",
            "source": "USAAIO-style",
            "difficulty": "Easy",
            "url": "/theory/?id=theory-linear-regression-ols",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Derive the normal equations, prove the hat matrix is an orthogonal projection, and fit a three-point dataset entirely by hand. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-regularization-ridge-lasso",
            "moduleId": "linear-regression",
            "title": "Ridge, Lasso, and Where Sparsity Comes From",
            "source": "USAAIO-style",
            "difficulty": "Hard",
            "url": "/theory/?id=theory-regularization-ridge-lasso",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Derive the ridge solution and read it through the SVD, then derive the soft-thresholding rule that makes Lasso coefficients exactly zero. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-logistic-regression-crossentropy",
            "moduleId": "logistic-regression",
            "title": "Logistic Regression, Log-Odds, and Convexity",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-logistic-regression-crossentropy",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Derive the gradient and Hessian of logistic regression, prove the loss is convex, and show why perfectly separable data has no solution. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-bias-variance-cv",
            "moduleId": "bias-variance-model-selection",
            "title": "The Bias-Variance Decomposition and Cross-Validation",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-bias-variance-cv",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Round 1"
            ],
            "prompt": "Derive the bias-variance decomposition, then pick a sound cross-validation scheme and find the leak in a flawed one. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-classification-metrics",
            "moduleId": "model-evaluation",
            "title": "Confusion Matrices, Precision, Recall, and F1",
            "source": "USAAIO-style",
            "difficulty": "Easy",
            "url": "/theory/?id=theory-classification-metrics",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Compute accuracy, precision, recall, and F1 from one confusion matrix, and show why accuracy is the wrong metric on imbalanced data. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-knn-curse",
            "moduleId": "k-nearest-neighbours",
            "title": "k-Nearest Neighbors and the Curse of Dimensionality",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-knn-curse",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Work out what k-nearest-neighbors costs, how k trades bias against variance, and why distances stop meaning anything in high dimensions. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-decision-trees-entropy",
            "moduleId": "decision-trees",
            "title": "Entropy, Information Gain, and Decision Trees",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-decision-trees-entropy",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Compute entropy and information gain for a candidate split, prove the gain is never negative, and show how an ID column breaks the criterion. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-kmeans-lloyd",
            "moduleId": "k-means-clustering",
            "title": "k-Means, Lloyd's Algorithm, and Why It Converges",
            "source": "USAAIO-style",
            "difficulty": "Medium",
            "url": "/theory/?id=theory-kmeans-lloyd",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 2"
            ],
            "prompt": "Prove both steps of Lloyd's algorithm decrease the distortion, run one iteration by hand, and explain why it still lands on the wrong clustering. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-pca-variance",
            "moduleId": "principal-component-analysis",
            "title": "PCA from Variance Maximization",
            "source": "USAAIO-style",
            "difficulty": "Hard",
            "url": "/theory/?id=theory-pca-variance",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 2"
            ],
            "prompt": "Derive the first principal component two ways, by maximizing variance and by minimizing reconstruction error, then prove the two agree. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "theory-mlp-backprop-init",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "MLPs: Parameter Counting, Backpropagation, and Initialization",
            "source": "USAAIO-style",
            "difficulty": "Hard",
            "url": "/theory/?id=theory-mlp-backprop-init",
            "tags": [
                  "Theory",
                  "Multi-part",
                  "Includes code",
                  "Round 1"
            ],
            "prompt": "Count an MLP's parameters, derive the backpropagation recursions, and derive the weight initialization that keeps signal variance stable with depth. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
            "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
            "id": "py1-sensor-gaps",
            "moduleId": "programming-essentials",
            "title": "The Greenhouse With Flaky Sensors",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=py1-sensor-gaps",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Clean a sensor matrix with scattered NaNs: NaN-aware column statistics, mean imputation, then standardization using the pre-imputation statistics. NumPy only, no row loops.",
            "answer": "Auto-graded inside the notebook. Column means, standard deviations, and the cleaned matrix must match the reference to 1e-6."
      },
      {
            "id": "py1-drawdown",
            "moduleId": "programming-essentials",
            "title": "Worst Week on the Leaderboard",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=py1-drawdown",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Rank 200 training curves by their worst peak-to-trough regression using np.maximum.accumulate, with no Python loop over steps.",
            "answer": "Auto-graded inside the notebook. The length-200 drawdown array must match the reference to 1e-9."
      },
      {
            "id": "py2-merge-audit",
            "moduleId": "pandas-data-cleaning-storing",
            "title": "The Join That Lost Half the Orders",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=py2-merge-audit",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "pandas",
                  "Round 1"
            ],
            "prompt": "Rebuild a revenue report after a bad inner join dropped orders: left-join a partial price catalogue, count unpriced orders, and total revenue by region without turning missing prices into zeros.",
            "answer": "Auto-graded inside the notebook. Order counts must match exactly and per-region revenue to 1e-6."
      },
      {
            "id": "py2-session-buckets",
            "moduleId": "pandas-data-cleaning-storing",
            "title": "Sessionizing a Ragged Event Log",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=py2-session-buckets",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "pandas",
                  "Round 1"
            ],
            "prompt": "Sessionize an unsorted clickstream: split each user's events wherever the gap exceeds 30 minutes, using a cumulative sum over a boolean rather than a Python loop.",
            "answer": "Auto-graded inside the notebook. Session count and largest session must match exactly, mean duration to 1e-6."
      },
      {
            "id": "py3-batched-forward",
            "moduleId": "pytorch-essentials",
            "title": "Shapes, Broadcasting, and One Off-By-One Axis",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=py3-batched-forward",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Write one batched forward pass by hand — linear layer, numerically stable softmax, cross-entropy, and the softmax+CE gradient — on logits large enough that the naive exp overflows.",
            "answer": "Auto-graded inside the notebook. Probabilities, loss, and dZ must match the reference to 1e-6 with no NaNs."
      },
      {
            "id": "ma1-rank-deficient-projection",
            "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
            "title": "Projecting Onto a Basis That Isn't One",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma1-rank-deficient-projection",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Project a signal onto the span of five reference signals when one is an exact combination of two others, so the normal equations are singular. Use the pseudo-inverse or an orthonormal basis.",
            "answer": "Auto-graded inside the notebook. The projection must match to 1e-6, the rank exactly, and the residual must be orthogonal to every column."
      },
      {
            "id": "ma1-cosine-dedup",
            "moduleId": "linear-algebra-i-vectors-matrices-systems-transformations",
            "title": "Near-Duplicate Hunting With Cosine Similarity",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=ma1-cosine-dedup",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Find near-duplicate documents by cosine similarity when lengths vary 100x and five documents are all-zero, so the obvious normalization divides by zero.",
            "answer": "Auto-graded inside the notebook. Zero-row and duplicate-pair counts must match exactly, the maximum similarity to 1e-6, with no NaNs."
      },
      {
            "id": "ma2-pagerank-dangling",
            "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "title": "Power Iteration and the Pages That Link Nowhere",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma2-pagerank-dangling",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Compute PageRank by power iteration on a crawl with 30 dead-end pages, patching the all-zero columns to uniform so probability mass stops leaking.",
            "answer": "Auto-graded inside the notebook. The rank vector must match to 1e-8 and sum to 1; the top-5 indices must match exactly."
      },
      {
            "id": "ma2-spectral-reconstruct",
            "moduleId": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "title": "A Covariance Matrix With a Negative Eigenvalue",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma2-spectral-reconstruct",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Repair a covariance matrix whose rounding left negative eigenvalues: use eigh, clip to the nearest PSD matrix, and build the rank-10 truncation.",
            "answer": "Auto-graded inside the notebook. Matrices must match to 1e-8, the negative count exactly, and the repaired matrix must have no negative eigenvalues."
      },
      {
            "id": "ma3-step-size-sweet-spot",
            "moduleId": "calculus-gradients",
            "title": "The Finite Difference That Gets Worse As h Shrinks",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma3-step-size-sweet-spot",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Sweep 40 step sizes to find where finite-difference error stops improving and roundoff takes over, and confirm the central difference's extra order of accuracy.",
            "answer": "Auto-graded inside the notebook. Error curves must match to 1e-6 and the central difference must beat the forward one at its optimum."
      },
      {
            "id": "ma3-safeguarded-newton",
            "moduleId": "calculus-gradients",
            "title": "Newton's Method Runs Away",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ma3-safeguarded-newton",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Plain Newton diverges from this starting point because the function flattens out. Implement safeguarded Newton — Newton step inside the bracket, bisection when it escapes — and show the difference.",
            "answer": "Auto-graded inside the notebook. The root must match to 1e-8 with |g(root)| under 1e-10, and plain Newton must be shown to diverge."
      },
      {
            "id": "ma4-two-layer-grads",
            "moduleId": "backpropagation-mechanics",
            "title": "Backprop by Hand, Checked Against Finite Differences",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma4-two-layer-grads",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Derive and implement every gradient of a two-layer tanh network with softmax cross-entropy, then have the notebook check each one against central differences.",
            "answer": "Auto-graded inside the notebook. All four gradients must agree with a numerical estimate to 1e-5."
      },
      {
            "id": "ma4-jacobian-tricks",
            "moduleId": "backpropagation-mechanics",
            "title": "Three Jacobians You Should Never Build",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ma4-jacobian-tricks",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement Jacobian-vector products for tanh, a linear map, and softmax at width 2000 without ever forming the 4-million-entry Jacobian.",
            "answer": "Auto-graded inside the notebook. Each JVP must match a central-difference directional derivative to 1e-5."
      },
      {
            "id": "ps1-two-tests",
            "moduleId": "probability-foundations",
            "title": "Two Tests, One Rare Disease",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=ps1-two-tests",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Work the base-rate fallacy in odds form: posterior after one positive screening test, after a second conditionally independent one, and the false-to-true positive ratio.",
            "answer": "Auto-graded inside the notebook. All three quantities must match to a relative tolerance of 1e-6."
      },
      {
            "id": "ps1-monte-carlo-ci",
            "moduleId": "probability-foundations",
            "title": "How Many Samples Before You Believe It",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ps1-monte-carlo-ci",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Estimate a tail probability for a sum of 20 Gamma latencies by simulation, then report its standard error, 95% interval, and the sample size needed to halve the width.",
            "answer": "Auto-graded inside the notebook. The estimate must land within Monte Carlo tolerance of truth and the derived quantities must be internally consistent."
      },
      {
            "id": "ps2-bootstrap-median",
            "moduleId": "statistics-hypothesis-testing",
            "title": "A Confidence Interval With No Formula",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ps2-bootstrap-median",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Build a 95% bootstrap percentile interval for a median latency, and show why the interval is not symmetric around the sample median.",
            "answer": "Auto-graded inside the notebook. The median, interval endpoints, bootstrap standard error, and asymmetry must match the reference to 1e-6."
      },
      {
            "id": "ps2-peeking",
            "moduleId": "statistics-hypothesis-testing",
            "title": "The A/B Test You Checked Too Often",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ps2-peeking",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Simulate 4,000 A/B tests with zero true effect, peek 20 times each, and measure how far repeated significance testing inflates the false-positive rate above the nominal 5%.",
            "answer": "Auto-graded inside the notebook. Both rates and their ratio must match the reference, and the peeking rate must land well above 0.05."
      },
      {
            "id": "ml1-leaky-scaler",
            "moduleId": "data-processing-features",
            "title": "The Scaler That Saw the Test Set",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml1-leaky-scaler",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Measure preprocessing leakage directly: standardize before the split versus inside each fold, on a wide noisy dataset where the difference is large.",
            "answer": "Auto-graded inside the notebook. Both cross-validated accuracies must match the reference to 1e-6 and the leaky estimate must be the optimistic one."
      },
      {
            "id": "ml1-unseen-categories",
            "moduleId": "data-processing-features",
            "title": "The Category That Only Exists in Production",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml1-unseen-categories",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Build a frequency encoder that survives production: fold rare training levels and never-before-seen test levels into one bucket instead of raising KeyError.",
            "answer": "Auto-graded inside the notebook. Level and row counts must match exactly and the encoded test vector to 1e-9."
      },
      {
            "id": "ml2-ridge-path",
            "moduleId": "linear-regression",
            "title": "Do Not Penalize the Intercept",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml2-ridge-path",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Fit a ridge path in closed form with an unpenalized intercept, select lambda on validation, and verify the model is invariant to shifting the target by a constant.",
            "answer": "Auto-graded inside the notebook. The validation curve, chosen lambda, and test RMSE must match to 1e-6, and the shift-invariance check must pass."
      },
      {
            "id": "ml2-huber-irls",
            "moduleId": "linear-regression",
            "title": "Five Bad Rows Ruin Least Squares",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml2-huber-irls",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Five rows corrupted by 1000x wreck least squares. Fit Huber regression by iteratively reweighted least squares and measure how much closer it lands to the true coefficients.",
            "answer": "Auto-graded inside the notebook. Both coefficient vectors must match to 1e-5 and the Huber fit must be at least 10x closer to truth."
      },
      {
            "id": "ml3-newton-separable",
            "moduleId": "logistic-regression",
            "title": "Logistic Regression Refuses to Converge",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml3-newton-separable",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "On separable data the unpenalized logistic MLE does not exist. Run Newton's method both ways and show the ridge term is what restores a finite optimum.",
            "answer": "Auto-graded inside the notebook. The penalized fit must match the reference to 1e-5, and the unpenalized norm must be shown to diverge."
      },
      {
            "id": "ml3-threshold-tuning",
            "moduleId": "logistic-regression",
            "title": "Accuracy Says 99%, and the Model Is Useless",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml3-threshold-tuning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "At a 1.2% base rate the default 0.5 threshold catches almost nothing. Keep the logistic model, sweep the threshold for F1, and watch accuracy fall as the model becomes useful.",
            "answer": "Auto-graded inside the notebook. All five quantities must match to 1e-6, with tuned F1 above the default and accuracy below it."
      },
      {
            "id": "ml4-weighted-knn-ties",
            "moduleId": "k-nearest-neighbours",
            "title": "Even k, Two Classes, and a Coin Flip",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml4-weighted-knn-ties",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "With even k and two classes, 4-4 votes are decided by an arbitrary tiebreak. Count the ties, then replace the vote with inverse-distance weighting.",
            "answer": "Auto-graded inside the notebook. Tie count and both accuracies must match the reference, and ties must actually occur."
      },
      {
            "id": "ml4-knn-regression-k",
            "moduleId": "k-nearest-neighbours",
            "title": "Choosing k Without Fooling Yourself",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml4-knn-regression-k",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Sweep k for k-NN regression and compare training error against 5-fold cross-validated error, showing why zero training error at k=1 measures nothing.",
            "answer": "Auto-graded inside the notebook. Both error curves and the selected k must match the reference to 1e-6."
      },
      {
            "id": "ml5-nested-cv",
            "moduleId": "bias-variance-model-selection",
            "title": "The Score You Get From Tuning on Your Test Set",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml5-nested-cv",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "With labels that are pure noise, compare flat cross-validation over 40 hyperparameters against nested cross-validation, and measure the selection optimism.",
            "answer": "Auto-graded inside the notebook. Both estimates must match to 1e-6, with the flat estimate optimistic and the nested one near chance."
      },
      {
            "id": "ml6-hinge-subgradient",
            "moduleId": "support-vector-machines",
            "title": "A Loss With a Corner In It",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml6-hinge-subgradient",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Train a linear SVM by subgradient descent on the hinge loss, handling the non-differentiable corner at the margin, and check the result against sklearn's solver.",
            "answer": "Auto-graded inside the notebook. Weights, bias, objective, and accuracy must match to 1e-5 and land within 3 points of LinearSVC."
      },
      {
            "id": "ml6-support-vectors",
            "moduleId": "support-vector-machines",
            "title": "Throw Away 96% of the Data, Keep the Same Model",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml6-support-vectors",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Fit a linear SVM, keep only the support vectors, refit, and verify the decision function is unchanged — the solution depends on a small fraction of the data.",
            "answer": "Auto-graded inside the notebook. Support counts must match exactly and the two decision functions must agree to within solver tolerance."
      },
      {
            "id": "ml7-kernel-ridge-median",
            "moduleId": "kernel-methods-svms",
            "title": "Picking the RBF Bandwidth Without a Grid Search",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml7-kernel-ridge-median",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Implement kernel ridge regression from the normal equations and set the RBF bandwidth with the median heuristic, checking it against a full grid search.",
            "answer": "Auto-graded inside the notebook. The bandwidth and all RMSEs must match to 1e-6 and the heuristic must land within a factor of two of the best grid value."
      },
      {
            "id": "ml7-random-features",
            "moduleId": "kernel-methods-svms",
            "title": "Faking a Kernel With 400 Random Numbers",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml7-random-features",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Approximate an RBF kernel with 400 random Fourier features and measure the Gram-matrix error, getting the sqrt(2/D) normalization right.",
            "answer": "Auto-graded inside the notebook. Errors and the diagonal mean must match the reference to 1e-6, with mean error below 0.05."
      },
      {
            "id": "ml8-id-column-split",
            "moduleId": "decision-trees",
            "title": "The Feature That Splits Everything Perfectly",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml8-id-column-split",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement multi-way information gain and watch a unique customer-ID column score the maximum possible gain, then find out which of gain ratio and a minimum branch size actually defeats it.",
            "answer": "Auto-graded inside the notebook. Gains and gain ratios must match to 1e-9, with raw gain picking the ID, gain ratio cutting its lead 10x without dethroning it, and the minimum branch size rejecting it."
      },
      {
            "id": "ml9-bagging-variance",
            "moduleId": "ensembles-bagging-boosting",
            "title": "Bagging Cuts Variance, Not Bias",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml9-bagging-variance",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Estimate bias and variance separately over 60 training sets for a single deep tree and for a 25-tree bag, and show which term bagging actually reduces.",
            "answer": "Auto-graded inside the notebook. All four components must match to 1e-6, with variance down at least 40% and squared bias negligible throughout."
      },
      {
            "id": "ml9-boosting-shrinkage",
            "moduleId": "ensembles-bagging-boosting",
            "title": "Boosting Without the Brakes",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml9-boosting-shrinkage",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Build gradient boosting from stumps at learning rates 1.0 and 0.1, and show shrinkage reaches a lower test minimum while needing far more rounds.",
            "answer": "Auto-graded inside the notebook. Both test curves and their minima must match to 1e-6, with shrinkage winning and converging more slowly."
      },
      {
            "id": "ml10-kmeans-init",
            "moduleId": "k-means-clustering",
            "title": "Same Algorithm, Twenty Different Answers",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml10-kmeans-init",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Run Lloyd's algorithm 40 times from random starts and 40 times from k-means++ starts, and compare the spread of final inertias.",
            "answer": "Auto-graded inside the notebook. Both inertia arrays and their summaries must match to 1e-6, with k-means++ the more stable initialization."
      },
      {
            "id": "ml11-elliptical-clusters",
            "moduleId": "gaussian-mixture-models",
            "title": "Clusters That Are Not Round",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml11-elliptical-clusters",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "On two elongated diagonal clusters, compare k-means, a full-covariance Gaussian mixture, and a spherical one by adjusted Rand index to isolate what actually fails.",
            "answer": "Auto-graded inside the notebook. All three scores must match to 1e-6, with the full-covariance mixture well ahead of both spherical methods."
      },
      {
            "id": "ml12-linkage-chaining",
            "moduleId": "hierarchical-clustering",
            "title": "One Bridge Ruins Single Linkage",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml12-linkage-chaining",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Two blobs joined by a 12-point bridge: measure how single linkage chains them into one cluster while complete linkage keeps them apart.",
            "answer": "Auto-graded inside the notebook. Both Rand indices and cluster sizes must match to 1e-6, with complete linkage recovering the blobs and single linkage failing."
      },
      {
            "id": "ml12-dendrogram-cut",
            "moduleId": "hierarchical-clustering",
            "title": "Build the Merge Tree Yourself",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml12-dendrogram-cut",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Implement average-linkage agglomerative clustering from scratch, record every merge height, and cut your own dendrogram at four clusters.",
            "answer": "Auto-graded inside the notebook. Merge heights and the cut labelling must match to 1e-9 and the cut must recover the four planted groups exactly."
      },
      {
            "id": "ml13-dbscan-knee",
            "moduleId": "density-based-clustering",
            "title": "Choosing eps From the k-Distance Curve",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml13-dbscan-knee",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Pick DBSCAN's eps from the knee of the sorted k-distance curve using the chord method, then recover two crescents and separate the noise.",
            "answer": "Auto-graded inside the notebook. eps, cluster and noise counts, and the Rand index must match to 1e-6, with exactly two clusters found."
      },
      {
            "id": "dl1-xor-hidden-layer",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "One Layer Cannot Do XOR, and Two Can",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl1-xor-hidden-layer",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Train a linear logistic model and a 2-4-1 tanh network from scratch on XOR-structured data, and measure exactly how much the hidden layer buys.",
            "answer": "Auto-graded inside the notebook. Both accuracies and the final loss must match to 1e-5, with the linear model near chance and the MLP above 0.9."
      },
      {
            "id": "dl1-dead-relu",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "Half Your Network Is Already Dead",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl1-dead-relu",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Count dead ReLU units under three initializations before training starts, and see how a negative bias or tiny weights can delete an entire layer.",
            "answer": "Auto-graded inside the notebook. Dead-unit counts and zero fractions must match exactly, with He leaving none dead and the tiny-weight scheme killing all 512."
      },
      {
            "id": "mlp-mnist",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "Recognize Handwritten Digits with an MLP",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=mlp-mnist",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Flatten MNIST into rows of 784 numbers, compute one neuron and one layer by hand, build and train the 784-16-16-10 network to about 95%, redo its forward pass from the trained weights, find the digits it still misreads, and compare three learning rates.",
            "answer": "Self-checking: every part ends with a check cell that prints 'checks passed', and a worked solution sits at the end of the notebook."
      },
      {
            "id": "mlp-activations",
            "moduleId": "neural-networks-perceptrons-mlps-activations",
            "title": "Sigmoid, Tanh and ReLU on MNIST",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=mlp-activations",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Download this one and open it in Colab - the in-browser runtime has no PyTorch. Write sigmoid, tanh and ReLU and their slopes so they hold up at z = 100, train the same network with each, measure how much gradient reaches every layer of an 8-layer net, and repair the deep ReLU network with a better initialization.",
            "answer": "Self-checking: every part ends with a check cell that says whether your code is right, and a worked solution sits at the end of the notebook."
      },
      {
            "id": "dl2-adam-bias-correction",
            "moduleId": "optimization-adam-sgd",
            "title": "Adam's First Step Is Three Times Too Big",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl2-adam-bias-correction",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement SGD and Adam with and without bias correction, and measure how much larger the uncorrected first steps are and how fast that inflation decays.",
            "answer": "Auto-graded inside the notebook. All three loss curves and the step-size ratio must match to 1e-6, with the first step 3.2x too large and the inflation largely gone by step 200."
      },
      {
            "id": "dl3-warmup-cosine",
            "moduleId": "model-training",
            "title": "Build the Schedule Everyone Uses",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=dl3-warmup-cosine",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement linear warmup into cosine decay and verify the properties that matter: continuity at the handoff, a peak at the right step, and a monotone tail.",
            "answer": "Auto-graded inside the notebook. The full schedule and its summary values must match to 1e-9, rising through warmup and falling monotonically after."
      },
      {
            "id": "dl3-lr-range-test",
            "moduleId": "model-training",
            "title": "Find the Largest Learning Rate That Does Not Explode",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl3-lr-range-test",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Sweep 60 learning rates on a quadratic to find the empirical stability limit, and check it against the theoretical 2/L bound from the largest Hessian eigenvalue.",
            "answer": "Auto-graded inside the notebook. The loss sweep and both learning rates must match to 1e-6, with the empirical limit sitting below 2/L."
      },
      {
            "id": "dl4-inverted-dropout",
            "moduleId": "neural-network-regularization",
            "title": "The Dropout Bug That Only Shows Up at Test Time",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl4-inverted-dropout",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement vanilla and inverted dropout, and measure the train/test activation mismatch that appears when the 1/(1-p) rescaling is left out.",
            "answer": "Auto-graded inside the notebook. All four statistics must match to 1e-6, with inverted dropout matching its test-time mean and drift near 1/(1-p)."
      },
      {
            "id": "dl4-early-stopping",
            "moduleId": "neural-network-regularization",
            "title": "Stop Before It Memorizes",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl4-early-stopping",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Train an overfitting network and implement early stopping with patience and best-weight restoration, then measure what restoration is worth on test.",
            "answer": "Auto-graded inside the notebook. The validation curve, best epoch, and both test errors must match to 1e-6, with restoration beating the final weights."
      },
      {
            "id": "dl5-batchnorm-modes",
            "moduleId": "normalization",
            "title": "Batch Norm Behaves Differently When You Are Watching",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=dl5-batchnorm-modes",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement batch norm's training path, its inference path, and the running-statistics update, then measure how far the two modes drift apart on non-stationary data.",
            "answer": "Auto-graded inside the notebook. Running statistics and both output modes must match to 1e-6, with training standardized and eval lagging the drift."
      },
      {
            "id": "dl5-layernorm-batch-one",
            "moduleId": "normalization",
            "title": "Batch Size One Breaks Batch Norm",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl5-layernorm-batch-one",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement batch norm and layer norm, apply both to a batch of one, and show why only one of them survives — and why layer norm is batch-independent.",
            "answer": "Auto-graded inside the notebook. All five quantities must match to 1e-6, with batch norm collapsing to zero and layer norm unchanged by batch size."
      },
      {
            "id": "cv1-conv-vs-correlation",
            "moduleId": "convolutional-neural-networks",
            "title": "Every Framework Calls It Convolution and Computes Correlation",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=cv1-conv-vs-correlation",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Implement 2D convolution with stride and padding both ways — kernel flipped and not — and show why frameworks can call cross-correlation convolution without consequence.",
            "answer": "Auto-graded inside the notebook. Output shape and all sums must match to 1e-9, differing on an asymmetric kernel and agreeing on a symmetric one."
      },
      {
            "id": "ma5-rank-storage",
            "moduleId": "singular-value-decomposition",
            "title": "When Compression Stops Paying",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma5-rank-storage",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Find the rank capturing 95% of a matrix's energy and the rank where truncated-SVD storage stops beating the original, then verify Eckart-Young predicts the error without building the approximation.",
            "answer": "Auto-graded inside the notebook. The energy curve, both ranks, and the error must match to 1e-8, and the Eckart-Young identity must hold."
      },
      {
            "id": "ma5-procrustes-reflection",
            "moduleId": "singular-value-decomposition",
            "title": "The Rotation That Turned Out To Be a Mirror",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ma5-procrustes-reflection",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Align two point clouds with the SVD Procrustes recipe, detect when it returns a reflection instead of a rotation, and constrain it to the proper-rotation component.",
            "answer": "Auto-graded inside the notebook. All four alignment errors and the determinant must match to 1e-6, with the unconstrained mirror fit having determinant -1."
      },
      {
            "id": "ma6-condition-number",
            "moduleId": "matrix-norms-conditioning",
            "title": "A Tiny Residual and a Useless Answer",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ma6-condition-number",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Solve an ill-conditioned Hilbert system and show the residual can sit at machine precision while every digit of the answer is wrong, bounded exactly by the condition number.",
            "answer": "Auto-graded inside the notebook. Residual, forward error, condition number, and amplification must match to 1e-6, with the bound holding."
      },
      {
            "id": "ma6-gram-schmidt",
            "moduleId": "matrix-norms-conditioning",
            "title": "Classical Gram-Schmidt Loses Orthogonality",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ma6-gram-schmidt",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement classical and modified Gram-Schmidt on a nearly-dependent basis and measure how much orthogonality each one loses.",
            "answer": "Auto-graded inside the notebook. All three orthogonality losses and the condition number must match to 1e-6, with modified at least 100x better."
      },
      {
            "id": "dl6-convexity-certificate",
            "moduleId": "convex-optimization",
            "title": "Convex Here, Not Convex There",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl6-convexity-certificate",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Test three functions for convexity with the chord inequality and numerical Hessian eigenvalues, and locate the region where the quartic stops being convex.",
            "answer": "Auto-graded inside the notebook. All violation counts and the minimum eigenvalue must match to 1e-6, with the quartic failing at every near-origin point."
      },
      {
            "id": "dl7-gradient-noise-scale",
            "moduleId": "stochastic-nonconvex-optimization",
            "title": "Four Times the Batch, Half the Noise",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=dl7-gradient-noise-scale",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Measure how minibatch gradient noise scales with batch size across three orders of magnitude, and recover the -1/2 exponent by a log-log fit.",
            "answer": "Auto-graded inside the notebook. The noise curve, fitted slope, and bias check must match to 1e-6, with the slope near -0.5."
      },
      {
            "id": "ml14-whitening-blowup",
            "moduleId": "principal-component-analysis",
            "title": "Whitening Makes the Noise as Loud as the Signal",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml14-whitening-blowup",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Whiten a rank-deficient dataset three ways and measure how much of the total variance naive whitening hands to directions made of pure rounding error.",
            "answer": "Auto-graded inside the notebook. Eigenvalues and all three variance fractions must match to 1e-6, with naive whitening giving the noise most of the variance."
      },
      {
            "id": "ml15-kernel-pca-circles",
            "moduleId": "kernel-pca",
            "title": "Two Rings PCA Cannot Separate",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml15-kernel-pca-circles",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "On two concentric rings, compare a linear classifier on raw coordinates, on PCA components, and on RBF kernel PCA components.",
            "answer": "Auto-graded inside the notebook. All three accuracies and the component gap must match to 1e-6, with kernel PCA above 0.95 and linear PCA near chance."
      },
      {
            "id": "ml15-kernel-centering",
            "moduleId": "kernel-pca",
            "title": "You Cannot Subtract a Mean You Cannot See",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml15-kernel-centering",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Centre a kernel matrix in feature space using the double-centering identity, and verify it against an explicit polynomial feature map where the mean is visible.",
            "answer": "Auto-graded inside the notebook. The agreement, row means, and traces must match to 1e-8, with the two centering routes identical."
      },
      {
            "id": "ml16-perplexity-search",
            "moduleId": "manifold-learning-tsne",
            "title": "Every Point Gets Its Own Bandwidth",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ml16-perplexity-search",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Implement t-SNE's per-point bandwidth search: binary search each sigma so the neighbour distribution hits a target perplexity, on data with two very different densities.",
            "answer": "Auto-graded inside the notebook. Sigmas and achieved perplexities must match to 1e-5, hitting the target and adapting to local density."
      },
      {
            "id": "ml16-trustworthiness",
            "moduleId": "manifold-learning-tsne",
            "title": "Scoring an Embedding Without Looking at It",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml16-trustworthiness",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Implement the trustworthiness metric and use it to score PCA, t-SNE, and a random embedding of a Swiss roll without looking at a single plot.",
            "answer": "Auto-graded inside the notebook. All three scores must match to 1e-6, lie in [0,1], and rank t-SNE above PCA above random."
      },
      {
            "id": "ml17-roc-vs-pr",
            "moduleId": "model-evaluation",
            "title": "ROC-AUC Says 0.93 and the Model Is Unusable",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml17-roc-vs-pr",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Compute ROC-AUC and average precision from scratch at a 0.5% base rate, and quantify how many false alarms hide behind a good-looking ROC curve.",
            "answer": "Auto-graded inside the notebook. Both areas and the operating-point statistics must match to 1e-6 and agree with sklearn."
      },
      {
            "id": "ml18-calibration-ece",
            "moduleId": "model-evaluation",
            "title": "Confident and Wrong",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml18-calibration-ece",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Measure expected calibration error on overconfident scores, fix it with Platt scaling, and confirm AUC does not move because calibration is what ranking metrics discard.",
            "answer": "Auto-graded inside the notebook. Both ECEs and both AUCs must match to 1e-6, with calibration at least 2x better and AUC unchanged."
      },
      {
            "id": "ml18-mape-trap",
            "moduleId": "model-evaluation",
            "title": "The Metric That Divides by Almost Zero",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=ml18-mape-trap",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Score two demand models with MAE, RMSE, MAPE, and sMAPE on data containing near-zero days, and find out which metric changes the ranking and why.",
            "answer": "Auto-graded inside the notebook. All eight metric values must match to 1e-6, and the metrics must not all agree on the winner."
      },
      {
            "id": "cv2-nms",
            "moduleId": "object-detection-fpn-yolo",
            "title": "Six Boxes, One Object",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=cv2-nms",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement IoU with the intersection clamp and greedy non-maximum suppression, then collapse 120 detections down to one box per object.",
            "answer": "Auto-graded inside the notebook. Kept counts, scores, and the maximum surviving IoU must match to 1e-9, with no kept pair above the threshold."
      },
      {
            "id": "cv3-dice-empty-mask",
            "moduleId": "semantic-segmentation-unet-masks",
            "title": "A Perfect Score on an Empty Mask",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=cv3-dice-empty-mask",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Compute Dice and IoU over slices where most ground-truth masks are empty, and measure how much the empty-empty convention moves the headline number.",
            "answer": "Auto-graded inside the notebook. All three Dice conventions, IoU, and the counts must match to 1e-9 and differ by more than 0.2."
      },
      {
            "id": "cv3-boundary-iou",
            "moduleId": "semantic-segmentation-unet-masks",
            "title": "IoU Cannot See the Edges",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=cv3-boundary-iou",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement binary erosion and boundary IoU, and show how a blob prediction with the right area hides from plain IoU but not from the boundary metric.",
            "answer": "Auto-graded inside the notebook. Both IoUs, both boundary IoUs, and their gaps must match to 1e-9, with the boundary gap at least twice as large."
      },
      {
            "id": "cv4-pck-normalization",
            "moduleId": "semantic-segmentation-unet-masks",
            "title": "A Keypoint Metric That Does Not Care How Big You Are",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=cv4-pck-normalization",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Score two pose models with raw-pixel PCK and torso-normalized PCK on a dataset with mixed subject scales, and find the ranking reverses.",
            "answer": "Auto-graded inside the notebook. All four PCK values must match to 1e-9 and the two metrics must disagree about the better model."
      },
      {
            "id": "tf1-masked-softmax-nan",
            "moduleId": "transformer-fundamentals",
            "title": "The Attention Row That Masks Everything",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=tf1-masked-softmax-nan",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement causal plus padding masked attention, find the query rows where every key is masked, and fix the 0/0 that turns the loss into NaN.",
            "answer": "Auto-graded inside the notebook. Dead-row and non-finite counts must match exactly, with the naive version producing NaN and the safe one clean."
      },
      {
            "id": "tf2-prenorm-postnorm",
            "moduleId": "transformer-block",
            "title": "Why Every Transformer Moved the LayerNorm",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=tf2-prenorm-postnorm",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Backpropagate through 48 pre-norm and 48 post-norm residual blocks and measure how much gradient each design delivers to the first layer.",
            "answer": "Auto-graded inside the notebook. Both gradient-norm curves and their ratios must match to 1e-5, with pre-norm delivering at least 3x more gradient to block 1."
      },
      {
            "id": "rp1-linear-ae-subspace",
            "moduleId": "representation-learning-autoencoders-vaes-latent-spaces",
            "title": "A Linear Autoencoder Finds PCA's Subspace, Not Its Axes",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=rp1-linear-ae-subspace",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Train a linear autoencoder, compare its weights to PCA's eigenvectors, and then compare the subspaces via projectors and principal angles instead.",
            "answer": "Auto-graded inside the notebook. Errors, weight distance, subspace distance, and principal angles must match to 1e-4, with matching subspaces and mismatched bases."
      },
      {
            "id": "rp2-reparam-variance",
            "moduleId": "representation-learning-autoencoders-vaes-latent-spaces",
            "title": "Two Gradient Estimators, One Is 100x Noisier",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=rp2-reparam-variance",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement the score-function and reparameterization gradient estimators for a Gaussian expectation, confirm both are unbiased, and measure the variance gap.",
            "answer": "Auto-graded inside the notebook. Both means and standard deviations must match to 1e-6, both estimators must be unbiased within three standard errors, and the reparameterized one must have at least 20x lower variance."
      },
      {
            "id": "rp3-analogy-exclusion",
            "moduleId": "word-embeddings",
            "title": "The Analogy Task Everyone Accidentally Cheats At",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rp3-analogy-exclusion",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Run vector-arithmetic word analogies with and without excluding the three query words, and measure how much of the reported accuracy depends on that one detail.",
            "answer": "Auto-graded inside the notebook. Both accuracies, the input-return fraction, and the mean rank must match to 1e-9, with exclusion worth over 30 points."
      },
      {
            "id": "rp4-probe-vs-finetune",
            "moduleId": "transfer-learning",
            "title": "Sixteen Thousand Parameters That Buy Nothing",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rp4-probe-vs-finetune",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Compare a frozen linear probe against the same head with a 128x128 linear adapter beneath it, and show that 25x the parameters buys no accuracy at any training-set size.",
            "answer": "Auto-graded inside the notebook. Both accuracy curves must match to 1e-6 and stay within 3 points of each other despite a 25x parameter difference."
      },
      {
            "id": "rp5-pretext-shortcut",
            "moduleId": "self-supervised-learning",
            "title": "Your Pretext Task Has a Shortcut",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rp5-pretext-shortcut",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Show that a rotation-prediction pretext task can be solved from four border pixels alone, and confirm the centre crop carries no rotation signal at all.",
            "answer": "Auto-graded inside the notebook. All three accuracies must match to 1e-6, with the border features far above chance and the centre crop at chance."
      },
      {
            "id": "rp7-collapse-rank",
            "moduleId": "non-contrastive-methods",
            "title": "Detecting Collapse Before It Ruins the Run",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rp7-collapse-rank",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Compute effective rank and normalized per-dimension spread for four checkpoints, and identify three different ways a non-contrastive encoder can collapse.",
            "answer": "Auto-graded inside the notebook. Effective ranks and spread values must match to 1e-6, correctly flagging the collapsed runs."
      },
      {
            "id": "nl1-bpe-merges",
            "moduleId": "tokenization",
            "title": "Train a Tokenizer in Forty Lines",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nl1-bpe-merges",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement byte-pair encoding end to end — count pairs, merge the most frequent, repeat — then encode held-out words and measure what an unfamiliar spelling costs.",
            "answer": "Auto-graded inside the notebook. Merge count, vocabulary size, and per-word token counts must match to 1e-9, with the rare word costing more than twice the common ones."
      },
      {
            "id": "nl2-top-p-sampling",
            "moduleId": "transformer-architectures-gpt-autoregressive",
            "title": "Top-k Is the Wrong Shape",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nl2-top-p-sampling",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement temperature, top-k, and nucleus sampling and measure how each responds to the model's own uncertainty across six distributions.",
            "answer": "Auto-graded inside the notebook. Entropies, kept masses, and nucleus sizes must match to 1e-6, with nucleus size tracking entropy and temperature."
      },
      {
            "id": "nl3-vanishing-bptt",
            "moduleId": "recurrent-neural-networks",
            "title": "How Far Back Can a Vanilla RNN See?",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nl3-vanishing-bptt",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Backpropagate through 80 steps of a tanh RNN at three spectral radii and measure how far back a usable gradient survives once saturation is accounted for.",
            "answer": "Auto-graded inside the notebook. Gradient-norm curves and effective memory must match to 1e-6, with all three radii decaying and memory growing with radius."
      },
      {
            "id": "nl4-gate-gradient-highway",
            "moduleId": "lstm-gru",
            "title": "The Cell State Is a Gradient Highway",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=nl4-gate-gradient-highway",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Compare gradient flow through 100 steps of a vanilla RNN against an LSTM's cell path, and see what the positive forget-gate bias is worth.",
            "answer": "Auto-graded inside the notebook. Both norm curves, the mean forget gate, and both ratios must match to 1e-6, with the LSTM retaining a million times more gradient."
      },
      {
            "id": "nl5-attention-alignment",
            "moduleId": "transformer-architectures-t5-encoder-decoder",
            "title": "Attention Learns the Alignment You Never Labelled",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nl5-attention-alignment",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Train additive attention on a copy-with-offset task and check that the alignment it learns matches the true one it was never shown directly.",
            "answer": "Auto-graded inside the notebook. Loss, alignment accuracy, and attention entropy must match to 1e-5, with at least 90% of positions aligned correctly."
      },
      {
            "id": "nl6-mlm-vs-clm-signal",
            "moduleId": "pretraining-objectives",
            "title": "Counting the Gradient Signal per Token",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=nl6-mlm-vs-clm-signal",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Count the prediction targets per sequence under causal and masked language modelling, including the 80/10/10 corruption rule, and quantify the signal-density gap.",
            "answer": "Auto-graded inside the notebook. All counts and fractions must match to 1e-6, reproducing the 80/10/10 split and a signal ratio near 7."
      },
      {
            "id": "nl7-lora-rank",
            "moduleId": "fine-tuning-adaptation",
            "title": "How Much Can You Say With Rank 8?",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nl7-lora-rank",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Measure how much of a full-rank fine-tuning update survives a rank-r approximation, and convert that into LoRA's parameter saving.",
            "answer": "Auto-graded inside the notebook. The capture curve, parameter counts, and the 95% rank must match to 1e-8, with at least a 5x saving."
      },
      {
            "id": "nl8-scaling-law-fit",
            "moduleId": "fine-tuning-adaptation",
            "title": "Fit the Power Law, Then Spend the Budget",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=nl8-scaling-law-fit",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Fit a two-term scaling law to 40 training runs by grid-searching the exponents with a closed-form inner solve, then use it to allocate three compute budgets.",
            "answer": "Auto-graded inside the notebook. Exponents, constants, and the optimal allocations must match to 1e-5, recovering the true exponents and a near-constant tokens-per-parameter ratio."
      },
      {
            "id": "tf4-moe-load-balance",
            "moduleId": "transformer-block",
            "title": "One Expert Gets All the Traffic",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=tf4-moe-load-balance",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Simulate the router feedback loop that makes mixture-of-experts collapse onto a few experts, then add the auxiliary load-balancing gradient and measure what it recovers.",
            "answer": "Auto-graded inside the notebook. All six routing statistics must match to 1e-6, with the plain run collapsing to two live experts and the balanced run keeping all sixteen."
      },
      {
            "id": "tf5-kv-cache-budget",
            "moduleId": "kv-caching",
            "title": "The Cache Is Bigger Than the Model",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=tf5-kv-cache-budget",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Compute the KV cache footprint of MHA, MQA, GQA, and MLA across three context lengths and convert each into the largest batch that fits on one card.",
            "answer": "Auto-graded inside the notebook. Per-token bytes, cache sizes, and maximum batches must match to 1e-9, ordered MHA > GQA > MQA with MLA smallest."
      },
      {
            "id": "tf6-online-softmax",
            "moduleId": "flash-attention",
            "title": "Softmax Without Ever Storing the Row",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=tf6-online-softmax",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Implement the streaming softmax behind FlashAttention with running max and sum rescaling, and show it matches the two-pass version to machine precision.",
            "answer": "Auto-graded inside the notebook. The difference, running statistics, and overflow flag must match to 1e-9, with the online result exact to 1e-12."
      },
      {
            "id": "tf7-rope-relative",
            "moduleId": "positional-encoding-rope",
            "title": "RoPE's One Property, and Where It Stops Holding",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=tf7-rope-relative",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement rotary embeddings, verify the dot product depends only on relative position to machine precision, and locate why extrapolation past the training length fails.",
            "answer": "Auto-graded inside the notebook. The relative-position error, wavelength, and coverage fraction must match to 1e-9, with the property exact and the slowest frequency under-trained."
      },
      {
            "id": "tf8-window-receptive-field",
            "moduleId": "sparse-long-context-attention",
            "title": "A 4096-Token Window and a 100,000-Token Document",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=tf8-window-receptive-field",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Compute the receptive field of stacked sliding-window attention, verify it by propagating a reachability mask, and find how many layers each document length needs.",
            "answer": "Auto-graded inside the notebook. The reach, empirical propagation, and layer requirements must match to 1e-9, with the empirical result confirming the formula."
      },
      {
            "id": "ps3-kl-asymmetry",
            "moduleId": "entropy-kl-divergence",
            "title": "Which Way Round Does Your KL Go?",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ps3-kl-asymmetry",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Fit a single Gaussian to a bimodal target under forward and reverse KL, and see mass-covering and mode-seeking behaviour fall out of the direction alone.",
            "answer": "Auto-graded inside the notebook. Both fits and the cross-entropy identity must match to 1e-6, with the forward fit at least twice as wide."
      },
      {
            "id": "gm3-flow-change-of-variables",
            "moduleId": "generative-model-families",
            "title": "The Jacobian Determinant Is the Whole Trick",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=gm3-flow-change-of-variables",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Implement an affine coupling layer with its closed-form log-determinant, verify it against a numerically-built Jacobian, and confirm the inverse is exact.",
            "answer": "Auto-graded inside the notebook. The log-determinant, its gap against the numeric Jacobian, and the inverse error must match to 1e-5."
      },
      {
            "id": "gm4-forward-process",
            "moduleId": "diffusion-models",
            "title": "Jump to Any Timestep in One Line",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=gm4-forward-process",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Derive and verify the closed-form diffusion forward process against a 100-step simulation, and read the signal-to-noise curve off the schedule.",
            "answer": "Auto-graded inside the notebook. Alpha-bar values, SNR, and the simulation gaps must match to 1e-5, with SNR falling monotonically."
      },
      {
            "id": "gm5-cfg-scale",
            "moduleId": "diffusion-sampling-guidance",
            "title": "Turning Up the Guidance Until It Breaks",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=gm5-cfg-scale",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Camp"
            ],
            "prompt": "Work classifier-free guidance out in closed form on a Gaussian toy, and measure how prompt adherence and sample diversity trade off as the scale rises.",
            "answer": "Auto-graded inside the notebook. Guided means, standard deviations, and adherence fractions must match to 1e-5, with diversity falling as guidance rises."
      },
      {
            "id": "ps4-vc-bound-slack",
            "moduleId": "generalization-bounds",
            "title": "The Bound Is True and Useless",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ps4-vc-bound-slack",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Measure the true generalization gap of a threshold classifier across sample sizes and compare it against the VC bound it is supposed to satisfy.",
            "answer": "Auto-graded inside the notebook. Empirical gaps and bound values must match to 1e-6, with the bound holding everywhere and loose by at least 3x."
      },
      {
            "id": "ps5-random-labels",
            "moduleId": "generalization-bounds",
            "title": "It Fits Random Labels Perfectly",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ps5-random-labels",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Fit random labels at six model widths, measure where memorization becomes perfect, and track empirical Rademacher complexity alongside real-label test accuracy.",
            "answer": "Auto-graded inside the notebook. All four curves must match to 1e-6, with the widest model fitting noise perfectly while real-label test accuracy holds up."
      },
      {
            "id": "rf1-discount-horizon",
            "moduleId": "markov-decision-processes",
            "title": "What Gamma Actually Buys You",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rf1-discount-horizon",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Solve a 40-state corridor MDP by value iteration at six discount factors and find where the effective horizon becomes too short to see the distant reward.",
            "answer": "Auto-graded inside the notebook. Policies, start values, and horizons must match to 1e-8, with short discounts chasing the distractor."
      },
      {
            "id": "rf3-target-network",
            "moduleId": "deep-q-networks",
            "title": "Seven States That Break Q-Learning",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=rf3-target-network",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Run Baird's counterexample to watch off-policy semi-gradient TD diverge on a problem whose exact answer is zero, then measure how much a frozen target network slows it.",
            "answer": "Auto-graded inside the notebook. Both weight-norm curves must match to 1e-6, with the plain run growing more than 10x and the frozen target at least halving the final norm."
      },
      {
            "id": "rf4-baseline-variance",
            "moduleId": "policy-gradient-methods",
            "title": "Subtracting a Constant That Changes Everything",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rf4-baseline-variance",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Estimate a policy gradient with three baselines, confirm all are unbiased, and measure how much variance the mean-reward and variance-optimal baselines remove.",
            "answer": "Auto-graded inside the notebook. The exact gradient, biases, and variances must match to 1e-5, with all estimators unbiased and variance cut at least 20x."
      },
      {
            "id": "rf5-bradley-terry",
            "moduleId": "rlhf-preference-optimization",
            "title": "Turning Comparisons Into a Reward Model",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=rf5-bradley-terry",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Fit a Bradley-Terry reward model to 3,000 pairwise preferences, measure how well it recovers the latent rewards, and confirm the likelihood cannot identify the absolute level.",
            "answer": "Auto-graded inside the notebook. Likelihood, correlation, and rank agreement must match to 1e-5, with the likelihood exactly invariant to shifting every reward."
      },
      {
            "id": "tf10-attention-rank-floor",
            "moduleId": "low-rank-hashing-attention",
            "title": "The Error No Low-Rank Method Can Beat",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=tf10-attention-rank-floor",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Compute the Eckart-Young error floor for four attention patterns at five ranks, and predict which heads a low-rank method will destroy before implementing one.",
            "answer": "Auto-graded inside the notebook. Floors, energy fractions, and required ranks must match to 1e-8, with retrieval heads showing an unavoidable rank-64 error above 0.8."
      },
      {
            "id": "xt3-ssm-duality",
            "moduleId": "state-space-models",
            "title": "The Same Model, Twice",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=xt3-ssm-duality",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Implement a state-space model as both a recurrence and an FFT convolution, verify they agree to machine precision, and show a nonlinearity destroys the equivalence.",
            "answer": "Auto-graded inside the notebook. Outputs and kernel statistics must match to 1e-8, with the two linear forms agreeing to 1e-9 and the nonlinear one diverging."
      },
      {
            "id": "xt5-laplacian-spectrum",
            "moduleId": "graph-neural-networks",
            "title": "Reading a Graph Off Its Spectrum",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=xt5-laplacian-spectrum",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Compute a graph's normalized Laplacian spectrum, read the component count off the zero eigenvalues, and partition the graph with the Fiedler vector and spectral clustering.",
            "answer": "Auto-graded inside the notebook. Component count, Fiedler value, and both Rand indices must match to 1e-6, with three-way spectral clustering above 0.9."
      },
      {
            "id": "cv6-vit-attention-curated",
            "moduleId": "vision-transformers-vit-attention",
            "title": "Attention Mechanics for Vision Transformers",
            "source": "Curated",
            "difficulty": "Medium",
            "url": "/editor/?nb=transformer-fundamentals",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Use the transformer fundamentals notebook as the attention core behind ViT patch-token models. Focus on positional encodings and attention shapes.",
            "answer": "Auto-graded inside the notebook. This is a shared prerequisite drill for transformer-style vision modules."
      },
      {
            "id": "tf5-embedding-retrieval-curated",
            "moduleId": "rag-retrieval-embeddings",
            "title": "Embedding Retrieval Practice",
            "source": "Curated",
            "difficulty": "Medium",
            "url": "/editor/?nb=contrastive-learning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Use the contrastive embedding notebook as retrieval practice: learn an embedding space, compare nearest neighbors, and reason about retrieval quality.",
            "answer": "Auto-graded inside the notebook. Treat the embedding search portion as the RAG/retrieval bridge."
      },
      {
            "id": "tf7-multimodal-attention-curated",
            "moduleId": "vision-language-models",
            "title": "Multimodal Fusion Practice",
            "source": "Curated",
            "difficulty": "Medium",
            "url": "/editor/?nb=multimodal-learning",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Advanced"
            ],
            "prompt": "Use the multimodal learning notebook to practice combining visual and text-like features before studying cross-attention architectures.",
            "answer": "Auto-graded inside the notebook. The task checks whether fused features improve over single-modality baselines."
      },
      {
            "id": "xt1-pinn-residual-optimization-curated",
            "moduleId": "physics-informed-neural-networks",
            "title": "Residual Optimization Drill",
            "source": "Curated",
            "difficulty": "Hard",
            "url": "/editor/?nb=calculus-optimization",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Use the optimization notebook as a PINN-adjacent residual minimization drill: write gradients carefully and reason about unstable objectives.",
            "answer": "Auto-graded inside the notebook. This is the closest existing notebook until a dedicated PINN problem set is added."
      },
      {
            "id": "py7-python-tour",
            "moduleId": "python-basics",
            "title": "Python Basics Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=py7-python-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "The division table run line by line, copies that turn out to share data, NumPy layers called the way nn.Module is called, a dataset class, a generator that runs out after one pass, and the error messages behind the usual bugs.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "py7-sweep-shared-config",
            "moduleId": "python-basics",
            "title": "The Sweep That Ran One Config Nine Times",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=py7-sweep-shared-config",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Nine configs built with a shallow copy share one inner dict, so the sweep trains the last setting nine times. Write a config override that copies deeply, run the 3x3 grid, and find the real winner.",
            "answer": "Auto-graded inside the notebook. The validation-loss grid and the winning learning rate and weight decay must match to 1e-6, base_cfg must come through unchanged, and override must return a config that shares no dict with its input."
      },
      {
            "id": "py7-exhausted-generator",
            "moduleId": "python-basics",
            "title": "Twenty Epochs That Trained for One",
            "source": "Custom",
            "difficulty": "Easy",
            "url": "/editor/?nb=py7-exhausted-generator",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "A mini-batch generator made once above the epoch loop runs out in epoch 1, so nineteen epochs train on nothing. Write a Dataset-style class and a batch generator, run the loop both ways, and compare.",
            "answer": "Auto-graded inside the notebook. Both loss curves, both update counts and the final weights must match to 1e-6, with the broken curve flat after epoch 1."
      },
      {
            "id": "py7-hooks-late-binding",
            "moduleId": "python-basics",
            "title": "Every Hook Reports the Last Layer",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=py7-hooks-late-binding",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 1"
            ],
            "prompt": "Hooks registered in a loop read the loop variable when they run, so all of them write under the last layer's name. Build Module, Linear, ReLU and Sequential in NumPy, with __call__ running the hooks, and record every layer's statistics correctly.",
            "answer": "Auto-graded inside the notebook. The network output and each layer's mean and zero fraction must match to 1e-6, with all five layers present in stats and the hooks firing through model(x)."
      },
      {
            "id": "ml12-semi-supervised-tour",
            "moduleId": "semi-supervised-learning",
            "title": "Semi-Supervised Learning Tour",
            "source": "AIO Initiative",
            "difficulty": "Example",
            "url": "/editor/?nb=ml12-semi-supervised-tour",
            "tags": [
                  "Coding",
                  "Reference",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Labels spread around two rings that copying the nearest label gets wrong, the four-point chain solved three ways, a boundary the unlabelled points cannot find, pseudo-label count against purity on the digits, why a model's own soft labels give a zero gradient, the module's FixMatch batch, and how far a 40-image held-out score can mislead.",
            "answer": "There is no answer to check. Every cell already carries the output its code produces."
      },
      {
            "id": "ml12-pseudo-label-balance",
            "moduleId": "semi-supervised-learning",
            "title": "Correct Pseudo-Labels, Worse Model",
            "source": "Custom",
            "difficulty": "Medium",
            "url": "/editor/?nb=ml12-pseudo-label-balance",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "Self-training on the digits with a 0.9 confidence threshold trains on pseudo-labels that are 99.5% correct and still drags test accuracy from 0.82 to 0.67. Find the cause in which digits get pseudo-labels, then show that taking the same number from every digit each round beats the baseline.",
            "answer": "Auto-graded inside the notebook. All eight values must match to 1e-6, with the threshold loop ending at least 5 points below the 30-label baseline and the balanced loop at least 4 points above it."
      },
      {
            "id": "ssl-semi-supervised-em",
            "moduleId": "semi-supervised-learning",
            "title": "A Mixture Model Fitted with Six Labels",
            "source": "Custom",
            "difficulty": "Hard",
            "url": "/editor/?nb=ssl-semi-supervised-em",
            "tags": [
                  "Coding",
                  "Implementation",
                  "Notebook",
                  "Round 2"
            ],
            "prompt": "A thousand seed lengths, six of them identified by hand. Over 50 choices of the six, compare a Gaussian per variety fitted to the six alone with semi-supervised EM on all thousand lengths, the six held to their varieties.",
            "answer": "Auto-graded inside the notebook. Both accuracy arrays, the draw-0 parameters and the final log-likelihood must match to 1e-6, with EM steady across the draws and the six-seed model's worst draw at least 0.2 below EM's."
      }
];

  const contests = [
      {
            "id": "round-1-foundations-sprint",
            "title": "Round 1 Foundations Sprint",
            "durationMinutes": 55,
            "description": "A short set covering math foundations, data processing, and first ML models.",
            "problemIds": [
                  "vectors-matrices-implementation-task",
                  "probability-statistics-implementation-task",
                  "linear-regression-implementation-task",
                  "model-training-implementation-task"
            ]
      },
      {
            "id": "round-2-modeling-check",
            "title": "Round 2 Modeling Check",
            "durationMinutes": 60,
            "description": "Attention, evaluation, dimensionality reduction, and implementation discipline.",
            "problemIds": [
                  "attention-mechanisms-implementation-task",
                  "model-evaluation-implementation-task",
                  "dimensionality-reduction-implementation-task",
                  "pytorch-basics-implementation-task"
            ]
      },
      {
            "id": "camp-architecture-mix",
            "title": "Camp Architecture Mix",
            "durationMinutes": 70,
            "description": "Modern neural architectures, information theory, contrastive learning, and generative modeling.",
            "problemIds": [
                  "information-theory-implementation-task",
                  "contrastive-learning-implementation-task",
                  "transformer-architectures-implementation-task",
                  "generative-modeling-implementation-task"
            ]
      },
      {
            "id": "advanced-frontier-set",
            "title": "Advanced Frontier Set",
            "durationMinutes": 75,
            "description": "Efficient attention, reinforcement learning, multimodal learning, and graph neural networks.",
            "problemIds": [
                  "efficient-attention-implementation-task",
                  "reinforcement-learning-implementation-task",
                  "multimodal-learning-implementation-task",
                  "graph-neural-networks-implementation-task"
            ]
      }
];

  window.AIO_PROBLEMS = { problems, contests };
})();
