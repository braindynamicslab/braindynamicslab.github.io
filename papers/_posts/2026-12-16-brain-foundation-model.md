---
layout: paper
title: Calibrating a brain foundation model to individual viewers
image: /images/papers/raphael-tribe.png
authors: Hauser R., Kavak E., Lee Y.-E., Saggar M.
year: 2026
ref: Hauser R., Kavak E., Lee Y.-E., Saggar M. (2026) bioRxiv
journal: "bioRxiv"
doi: 10.64898/2026.12.10.772790
biorxiv: https://www.biorxiv.org/content/10.64898/2026.12.10.772790v1
tags: [artificial intelligence (AI), deep learning, foundation models, individual variation, embedding]
theme: "Brain dynamics, TDA, and embedding"
---

# Abstract

Brain foundation models predict stimulus-evoked neural responses across individuals, but their capacity for personalization remains poorly understood. Here, we investigated how individual calibration data improve predictions of cortical responses to naturalistic movies using the pretrained multimodal model TRIBE v2. Across two cohorts (HCP, N = 174; Spacetop, N = 79), a population readout fitted to the frozen representation improved upon zero-shot predictions. Adding a participant-specific ridge correction (ridge personalization) improved accuracy in a prespecified HCP confirmation (30 of 30, mean 0.0079), across a full-cohort HCP extension (169 of 174; family-weighted mean 0.0064, 95% CI 0.0054 to 0.0075), and in a prespecified Spacetop replication (77 of 79, mean 0.0061). Calibration benefits were participant-specific, increased with personal data, and were distributed across the cortex. Neither joint fine-tuning, linear probing followed by fine-tuning, nor low-rank adaptation improved over ridge personalization. However, the empirical mean response of other viewers to the same movies substantially outperformed personalized predictions, with an accuracy advantage roughly an order of magnitude larger than individual calibration gains. Together, these findings demonstrate the utility of frozen brain foundation models for individualized neural prediction while highlighting the substantial shared stimulus-locked neural response structure that remains unexplained by TRIBE v2.
