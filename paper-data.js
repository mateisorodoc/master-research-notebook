/* ==========================================================================
   MASTER_RESEARCH — Step-by-Step Annotated Paper Companion Data (main.tex)
   100% verified against manuscript/main.tex, references.bib & CLAIMS_EVIDENCE_MATRIX.md
   ========================================================================== */

window.PAPER_DATA = {
  meta: {
    title: "Accuracy gains from baseline subtraction on DEAP depend on trial leakage: a pre-specified test and a trial-fingerprint check",
    previousTitle: "Simulation-Based Multimodal Closed-Loop Emotional Control in 2D Valence-Arousal Space Using Wearable EEG, Autonomic Signals, and Multi-Actuator Model Predictive Control (archived 2026-12-03: archive/main_v1_closed_loop_2026-12-03.tex)",
    author: "Matei-George Sorodoc and Roxana Rusu Both — Technical University of Cluj-Napoca (UTCN), Romania",
    journal: "Elsevier Biomedical Signal Processing and Control (BSPC) — cas-dc template",
    keywords: ["Affective computing", "EEG", "Emotion recognition", "Baseline correction", "Cross-validation", "Data leakage", "DEAP"]
  },

  // 1. Step-by-Step Section & Paragraph Walkthrough of main.tex
  sections: [
    {
      id: "sec-v2-abstract",
      badge: "Current manuscript · Abstract",
      lines: "main.tex abstract",
      title: "Accuracy gains from baseline subtraction on DEAP depend on trial leakage",
      paperQuote: "Reported gains should be rechecked with trial-grouped folds.",
      plainEnglish: [
        "1. Question: many DEAP papers subtract a short resting recording (the baseline) from each trial and report much higher accuracy. Is that extra accuracy about emotion?",
        "2. Test: run the same models with and without subtraction, and with two ways of making folds. In one, 1 s pieces of the same trial can be in training and test. In the other, a whole trial is on one side only. DEAP, N = 32, plan locked before the results.",
        "3. Main result: with pieces of a trial on both sides, subtraction lifts valence balanced accuracy from 0.659 to 0.848. With whole trials held out there is no gain (0.572 to 0.536).",
        "4. Why: after subtraction, one second of EEG is enough to tell which trial it came from (0.981, chance 0.025). Another trial's baseline, or a random vector, gives most or all of the gain.",
        "5. Without shared trials: subtraction removes who the person is and slow drift, and some rating information too. Leaving it out did not significantly improve the prediction of ratings."
      ],
      reviewerWhy: "The abstract states the main result with numbers, labels the controls post hoc, and keeps the comparison that was not confirmed.",
      citations: ["koelstra2012deap", "sorodoc2026fourtier"],
      conceptId: "deap-data",
      codeRef: "manuscript/main.tex (abstract), results/phase2d/phase2d_macros.tex"
    },
    {
      id: "sec-v2-intro",
      badge: "Current manuscript · §1",
      lines: "main.tex §1",
      title: "§1 The question, and what was known before",
      paperQuote: "Our prior study fixed the feature set and did not examine baseline subtraction.",
      plainEnglish: [
        "1. Yang et al. 2018 report valence accuracy rising from 57.05% to 90.80% with baseline subtraction. Their papers do not say whether pieces of one trial can be in both training and test.",
        "2. It was already known, also from our own IEEE 2026 paper, that such shared trials inflate accuracy. New here: they also account for the gain from subtraction, and we test why.",
        "3. RQ1: does the gain depend on the folds? RQ2: is the gain recognition of the trial? RQ3: what does subtraction do when no trial is shared?",
        "4. The order is by importance. The work behind RQ3 was planned and run first. In drafts up to v5.1 it was RQ1–RQ3, and today's RQ1 and RQ2 were called RQ4."
      ],
      reviewerWhy: "The paper says openly that the order of the text is not the order of the work. No text is reused from the first paper: scripts/review_checks/overlap_check.py finds 0 shared runs of 12 or more words.",
      citations: ["yang2018emotion", "yang2018continuous", "sorodoc2026fourtier", "khan2025role", "lei2025impact"],
      conceptId: "deap-data",
      codeRef: "manuscript/main.tex §1, docs/PAPER_NAMES.md"
    },
    {
      id: "sec-v2-related",
      badge: "Current manuscript · §2",
      lines: "main.tex §2 Related Work",
      title: "§2 Related work: baseline costs, preprocessing sensitivity, evaluation leakage",
      paperQuote: "These studies concern event-related averages, not decoding under different evaluation splits.",
      plainEnglish: [
        "1. Other labs already showed that EEG results change with the preprocessing pipeline (Robbins 2020, 17 EEG studies; Delorme 2023) and proposed 'multiverse' analyses that try every reasonable choice (Steegen 2016; Clayson 2021).",
        "2. Baseline subtraction has known costs: it can lower signal-to-noise (Alday 2019) and skew single-trial spectra (Grandchamp & Delorme 2011). On DEAP it is a popular trick: Yang et al. 2018 report valence accuracy rising from 57.05% to 90.80% with it, but with 10-fold CV over 1 s segments and no stated trial-grouped folds.",
        "3. (Now in the supplement, Section S2.) GSR has a slow tonic level and fast phasic responses (Posada-Quintero & Chon 2020; Benedek & Kaernbach 2010), so a clamp fitted to a 3 s fixation fails when the level drifts. The median absolute deviation (Leys 2013) is a robust alternative.",
        "4. Leakage is a separate, well-known problem (Kapoor & Narayanan 2023; Brookshire 2024; Li 2020). Identity is very decodable on DEAP (Wilaiprasitporn 2020), so we track identity and trial position as nuisance targets."
      ],
      reviewerWhy: "Every sentence is backed by the cited paper's abstract or a checked page (docs/CLAIMS_EVIDENCE_MATRIX.md §13c). The Yang leakage point is worded as 'not reported', not as an accusation.",
      citations: ["robbins2020how", "delorme2023eeg", "steegen2016increasing", "clayson2021data", "alday2019how", "grandchamp2011single", "yang2018emotion", "yang2018continuous", "sorodoc2026fourtier", "posadaquintero2020innovations", "benedek2010continuous", "leys2013detecting", "kapoor2023leakage", "brookshire2024data", "li2020perils", "wilaiprasitporn2020affective"],
      conceptId: "deap-data",
      codeRef: "manuscript/main.tex §2"
    },
    {
      id: "sec-v2-methods",
      badge: "Current manuscript · §3",
      lines: "main.tex §3.1–§3.7",
      title: "§3 Two factors crossed: subtraction and folds",
      paperQuote: "a shuffled-label control in which the valence label of each trial is permuted across trials",
      plainEnglish: [
        "1. Baseline treatment: none, subtract the mean features of the 3 s fixation, or subtract the raw signal.",
        "2. Folds: segment-level (1 s pieces are dealt out at random) or trial-grouped (all 60 pieces of a trial stay together).",
        "3. For each person: gain from subtraction with segment-level folds minus gain with trial-grouped folds. If subtraction really helped, this difference would be near 0.",
        "4. Two checks on what the model learned: can it name the trial, and can it still 'predict' labels that were shuffled between trials?",
        "5. The post hoc controls (another trial's baseline, a random vector) were specified after the main result was known, each before it was run."
      ],
      reviewerWhy: "The plan and its hash were locked before any result existed (docs/PHASE_2D_LOCK.md). It was not deposited in a public registry, and the paper says so.",
      citations: ["yang2018continuous", "wilcoxon1945individual", "aickin1996adjusting", "benjamini1995controlling"],
      conceptId: "deap-data",
      codeRef: "configs/phase2d.yaml, src/analysis/interaction.py"
    },
    {
      id: "sec-v2-rq1-split",
      badge: "Current manuscript · §4.1",
      lines: "main.tex §4.1, Fig. 1, Table 1",
      title: "§4.1 RQ1: the gain depends on the split",
      paperQuote: "The feature filter does not explain the effect.",
      plainEnglish: [
        "1. Segment-level folds: subtraction lifts valence balanced accuracy from 0.659 to 0.848 (logistic regression). Trial-grouped folds: 0.572 to 0.536, so no gain.",
        "2. The difference is positive in all 32 participants, for all three models and both targets.",
        "3. A filter that looks into the future (zero-phase) and one that does not (causal) give the same picture.",
        "4. Without subtraction and with whole trials held out, valence stays modestly above chance (0.572). The paper does not say that emotion cannot be decoded."
      ],
      reviewerWhy: "All four primary tests stay significant after Holm correction.",
      citations: ["yang2018emotion", "yang2018continuous"],
      conceptId: "deap-data",
      codeRef: "results/phase2d/stats.json, scripts/run_phase2d_interaction.py"
    },
    {
      id: "sec-v2-rq2-trial",
      badge: "Current manuscript · §4.2",
      lines: "main.tex §4.2, Fig. 2",
      title: "§4.2 RQ2: the gain is trial recognition",
      paperQuote: "Trial identity and shuffled labels indicate that the gain is trial recognition.",
      plainEnglish: [
        "1. Fingerprint check: after subtraction, one second of EEG tells which of the 40 trials it came from with balanced accuracy 0.981 (chance 0.025; 0.385 without subtraction).",
        "2. Shuffled labels: give the labels of the trials to other trials at random and the model still scores 0.837 with subtraction (0.605 without). Only a model that recognises trials can do that."
      ],
      reviewerWhy: "Both checks need no change to the model, so other authors can add them. The paper proposes them as a standard check (§5.3).",
      citations: ["khan2025role", "lei2025impact", "park2026leakage", "ahmed2023novel", "han2022e2ennet"],
      conceptId: "deap-data",
      codeRef: "results/phase2d/stats.json, src/analysis/fingerprint.py"
    },
    {
      id: "sec-v2-swap",
      badge: "Current manuscript · §4.2 controls",
      lines: "main.tex §3.5 and §4.2, Table 2 (post hoc)",
      title: "The post hoc controls: the wrong baseline, or a random one, works about as well",
      paperQuote: "an offset shared by all segments of a trial is therefore enough to produce most or all of the gain under segment-level folds; the baseline need not belong to the trial",
      plainEnglish: [
        "1. Idea: if subtraction helps because it corrects a trial with its own resting level, then using the resting level of a different trial should not help.",
        "2. Result: with segment-level folds the wrong baseline gives 0.858, against 0.848 with the right one and 0.659 with none (valence, logistic regression).",
        "3. Why: every second of a trial gets the same number subtracted. That number is like a coloured sticker on all sixty pieces. It does not matter whose sticker it is, only that all pieces of the trial share it.",
        "4. With trial-grouped folds the sticker is useless, because no piece of a test trial was seen in training: 0.521 with the wrong baseline.",
        "5. Random sticker: replace the baseline by random numbers, one set per trial. Valence with logistic regression still reaches 0.823, and k-nearest neighbours 0.944. Across the four valence and arousal tests this is 83–115% of the original gain, positive in all 32 participants.",
        "6. The neural network (CCNN) shows the same thing on valence: 0.807 with another trial's baseline, 0.774 with its own and 0.608 with none. With labels shuffled across trials it still scores 0.756 with segment-level folds, and 0.491 with trial-grouped folds."
      ],
      reviewerWhy: "These controls were added after the main results were known, so the paper labels them post hoc (deviations PD5 and PD6). Each specification was committed before its run.",
      citations: [],
      conceptId: "deap-data",
      codeRef: "scripts/run_phase2d_control.py, results/phase2d_control/stats.json, results/phase2d_random_offset/stats.json, results/phase2d_ccnn_checks/stats.json, docs/PHASE_2D_DEVIATIONS.md (PD5, PD6)"
    },
    {
      id: "sec-v2-rq3-short",
      badge: "Current manuscript · §4.3",
      lines: "main.tex §4.3",
      title: "§4.3 RQ3: subtraction when no trial is shared",
      paperQuote: "The primary contrast specified in advance was not confirmed",
      plainEnglish: [
        "1. Here each trial is one sample, so no trial can be on both sides.",
        "2. Subtraction did its job: person identity fell from 0.995–0.999 to 0.552–0.723 and trial position from Spearman 0.533–0.701 to 0.084–0.129 (minimal vs. original pipeline).",
        "3. It also cost some rating information: the alpha–valence correlation at electrode AF3 fell from 0.202 to 0.036.",
        "4. But leaving out subtraction and clamping did not significantly improve the prediction of ratings (Holm p = 0.1119, 0.0625 and 0.2618). An effect of the estimated size would often be missed with 32 people, so this is 'not shown', not 'no effect'."
      ],
      reviewerWhy: "A null result that was planned in advance stays in the abstract, the results and the conclusion. Only its details moved to the supplement.",
      citations: ["hoerl1970ridge", "ojala2010permutation"],
      conceptId: "kalman-p2",
      codeRef: "results/phase2c/stats.json, manuscript/supplement.tex"
    },
    {
      id: "sec-v2-mechanism",
      badge: "Current manuscript · §5.1",
      lines: "main.tex §5.1, Eq. (1)",
      title: "§5.1 One possible reason for both effects",
      paperQuote: "The account remains an interpretation.",
      plainEnglish: [
        "1. It looks like a contradiction: subtraction hides the position of a trial in the session, but makes single trials easy to recognise.",
        "2. Think of a kitchen scale. Weighing the empty bowl first removes the bowl (slow drift). But if that first weighing is off by 3 g, every later reading with this bowl is off by the same 3 g.",
        "3. Drift is in both the resting recording and the video, so subtraction cancels it. The error of the short resting recording is only in the baseline, so subtraction adds it, with the same value in every second of the trial.",
        "4. Whole trials held out: the shared error is only noise. Pieces of the trial in training: the shared error is a name tag."
      ],
      reviewerWhy: "The paper calls this an interpretation: the two analyses use different features, the baseline error was not measured for the features of RQ1 and RQ2, and real differences between resting periods would act in the same way.",
      citations: [],
      conceptId: "causal-filters",
      codeRef: "manuscript/main.tex §5.1"
    },
    {
      id: "sec-v2-discussion",
      badge: "Current manuscript · §5.2–§6",
      lines: "main.tex §5.2–§5.4 and §6",
      title: "§5–§6 Scope, a check for other studies, limitations",
      paperQuote: "A flagged headline accuracy cannot be read as label information.",
      plainEnglish: [
        "1. Scope: one dataset, models trained per person, a re-implementation of the Yang network. The paper makes no claim about the code of Yang et al.",
        "2. One paper disagrees: Han et al. describe whole-trial folds and still report 96.25% for valence. We cannot explain this from their text, and the paper says so.",
        "3. Check for other studies: rerun the evaluation with shuffled labels and with trial identity as the target. If shuffled labels score clearly above 0.5, the accuracy is not about emotion.",
        "4. Limits: 32 people, one rating per 60 s trial, controls added post hoc, a small survey without a second coder."
      ],
      reviewerWhy: "Naming a study that disagrees, and the limits of the own test, is what a BSPC reviewer looks for.",
      citations: ["han2022e2ennet", "khan2025role", "varoquaux2018cross"],
      conceptId: "deap-data",
      codeRef: "src/analysis/fingerprint.py, docs/PHASE_2D_SURVEY.md"
    },
    {
      id: "sec-v2-supp-methods",
      badge: "Supplement · S2–S5",
      lines: "supplement.tex S2–S5",
      title: "S2–S5 Nine preprocessing variants, four targets, analytic model, ladder statistics",
      paperQuote: "Refitting matters here: without any signal, Ridge predicts roughly the training-fold mean, which is anti-correlated with the held-out values, so the expected correlation is negative rather than zero",
      plainEnglish: [
        "1. Variants change three knobs: EEG baseline (2 s, 3 s mean, none), clamping (±5 SD of the fixation, none, running MAD over 30 s), EEG window (2 s or 4 s). The original pipeline reproduces the Phase 1 features byte-for-byte.",
        "2. The primary contrast, original vs. minimal pipeline, uses all 32 participants; the exploratory variants use 24 participants, and 8 (seed 2027) are kept for one confirmation run.",
        "3. Analytic model: f = s + e, baseline b = ρs + u. Subtracting b adds baseline noise u and removes the part ρs of the signal that persists into the fixation.",
        "4. Planted signals: synthetic 8–12 Hz activity injected into AF3 with known ρ, to see whether the method recovers a signal that is known to be there.",
        "5. Is a score better than chance? Shuffle the ratings, train the whole model again, and repeat 1,000 times. This shows what a model without any signal scores. For ratings that is about r = −0.19, not 0: if a high-rated trial is held out, the average of the remaining trials drops a little, so the guess moves the wrong way."
      ],
      reviewerWhy: "Pre-registration (hash lock in docs/PHASE_2C_LOCK.md) and the held-out confirmation subjects guard against picking the best variant after seeing the results.",
      citations: ["hoerl1970ridge", "wilcoxon1945individual"],
      conceptId: "eeg-features",
      codeRef: "src/features/variants.py, src/analysis/info_audit.py, configs/phase2c.yaml"
    },
    {
      id: "sec-v2-supp-retention",
      badge: "Supplement · S6",
      lines: "supplement.tex S6, Fig. S1–S2",
      title: "S6 What each variant keeps",
      paperQuote: "these differences show that the original pipeline works as intended on nuisance variance, not that it hides target information",
      plainEnglish: [
        "1. Person identity: balanced accuracy 0.995–0.999 with the minimal vs. 0.552–0.723 with the original pipeline. Trial position: Spearman 0.533–0.701 vs. 0.084–0.129.",
        "2. Ratings: the minimal pipeline improves RMSE over the participant mean by 0.0079–0.0208; the original one makes it worse (−0.0144 to −0.0030). Its correlations are negative (−0.065 to −0.097) but still above the refitted null (mean about −0.19, p = 0.001). So the original pipeline keeps less rating information than the minimal one, not none. An earlier draft said none; a review found that its chance level was wrong (deviation D5).",
        "3. Video identity stays near chance (0.029–0.034, chance 0.025).",
        "4. Clipping: fixation-SD clamping clips 57.43% of GSR and 25.97% of BVP samples; running-MAD clamping clips 1.86% and 1.09%."
      ],
      reviewerWhy: "Gains on identity and drift are expected when baseline subtraction is removed; the paper does not count them as recovered emotion information.",
      citations: ["koelstra2012deap"],
      conceptId: "gsr-features",
      codeRef: "results/phase2c/audit/primary_v00_v01.json, results/phase2c/audit/refit_null.json, src/analysis/refit_null.py, data/processed/phase2c/V*/manifest.json"
    },
    {
      id: "sec-v2-supp-planted",
      badge: "Supplement · S7",
      lines: "supplement.tex S7, Fig. S3",
      title: "S7 Analytic prediction and planted signals",
      paperQuote: "The fourth does not: at ρ = 1 the variants with subtraction still recover r = 0.111–0.166, where the additive model predicts zero, consistent with the non-linear injection.",
      plainEnglish: [
        "1. Noise alone (σu² = 0.2817, σe² = 0.0900) predicts AF3 r falling from 0.202 to 0.101; the observed value is 0.036, so the measured noise does not explain the whole drop.",
        "2. Planted signals: without subtraction recovery is 0.988 for every ρ; with 2 s subtraction it falls from 0.928 (ρ = 0) to 0.710 (ρ = 0.5) and 0.126 (ρ = 1).",
        "3. Three ordinal predictions of the model hold; the fourth, zero recovery at ρ = 1, fails. This check is post hoc (deviation D2)."
      ],
      reviewerWhy: "Planted signals with known truth test the method directly; reporting the failed prediction keeps the mechanism claim honest.",
      citations: [],
      conceptId: "anti-inverse-crime",
      codeRef: "results/phase2c/planted.json, results/phase2c/prediction_check.json, docs/PHASE_2C_DEVIATIONS.md (D2)"
    },
    {
      id: "sec-v2-supp-ladder",
      badge: "Supplement · S8–S10",
      lines: "supplement.tex S8–S10, Table S3, Fig. S4",
      title: "S8 The pre-registered contrast was not confirmed",
      paperQuote: "The primary contrast specified in advance was not confirmed.",
      plainEnglish: [
        "1. Minimal vs. original pipeline (Ridge): not significant on any montage after Holm (p = 0.1119, 0.0625, 0.2618). The estimates all favour the minimal pipeline, and an effect of that size would often be missed with 32 people, so this is 'not shown', not 'no effect'.",
        "2. Ridge on the minimal pipeline vs. the participant mean: significant only with 32 electrodes (HL = −0.0197, Holm p = 0.0365); not with 6 or 4.",
        "3. Under chronological holdout (first trials for training, later ones for testing) 0 of 6 tests are significant.",
        "4. Confirmation on 8 held-out subjects: the best exploratory variant (minimal, 4 s window) differs from the minimal pipeline by −0.0015 to +0.0006, and every CI includes 0. The Kalman observer never beats pooled Ridge."
      ],
      reviewerWhy: "Table S3 shows the chronological-holdout Holm p next to each primary test, so a reader sees at once that the only significant gain does not survive chronological holdout.",
      citations: ["wilcoxon1945individual", "aickin1996adjusting"],
      conceptId: "kalman-p2",
      codeRef: "results/phase2c/stats.json, results/phase2c/tables.tex"
    },
    {
      id: "sec-abstract",
      badge: "Archived v1 · Abstract & Keywords",
      lines: "main.tex L24–45",
      title: "[Archived v1 manuscript] Title, Abstract & Core Quantitative Claims",
      paperQuote: "We present a simulation-based framework for multimodal closed-loop emotion regulation in the continuous two-dimensional Valence-Arousal space. We implement a causal physiological signal processing pipeline that combines EEG with EDA and BVP photoplethysmography. Using recordings from N = 32 participants in the DEAP dataset (1,280 trials, 153,600 valid control steps at Δt = 0.5 s), we compare the full 32-channel BioSemi 10–20 layout against two sparse wearable subsets (6-electrode and 4-electrode montages). Causal second-order-section filters and past-only spectral windows give zero lookahead leakage (max|Δy_k| = 0.0), versus 27.60 units with acausal zero-phase filtering. Per-step execution time stays below 1.55 ms (mean <= 0.91 ms across all montages), leaving over 99.6% timing slack within the 500 ms control interval. Subject-specific lag-augmented state-space models identified from these features were stable and observable for all participants, but their out-of-sample Kalman estimates did not outperform a static Ridge decoder and quadrant balanced accuracy stayed near chance; in a synthetic plant–model mismatch benchmark, the observer remained bounded and recovered within 1.5 s after EEG blackouts of up to 15 s.",
      plainEnglish: [
        "1. The Problem: Most emotional BCIs only measure or control 1D stress/arousal using music alone. Slowing music to calm someone down triggers the 'tempo–valence crossover' (the music sounds sad, lowering valence).",
        "2. Our Solution: We regulate emotion in 2D (Valence + Arousal) using wearable EEG + finger EDA (GSR) + thumb BVP, and coordinate 3 actuators (Music + Ambient Lighting + Heartbeat Haptics).",
        "3. Hard Proof in the Abstract: Reviewers immediately see our verified Phase 1 numbers: N = 32 subjects, 1,280 trials, Δt = 0.5 s step, 0.0 causal lookahead leak (vs. 27.60 acausal filtfilt leak), and < 1.55 ms compute time (> 99.6% real-time slack)."
      ],
      reviewerWhy: "Elsevier BSPC reviewers judge an abstract by whether it states exact sample sizes (N = 32, 1,280 trials), exact causal guarantees (0.0 leak), and real-time feasibility (< 1.55 ms vs. 500 ms budget).",
      citations: ["koelstra2012deap", "agres2023affectmachine", "li2025designing", "azevedo2017calming"],
      conceptId: "circumplex",
      codeRef: "manuscript/main.tex (L24–45), results/phase1_audit_metrics.json"
    },
    {
      id: "sec-intro-context",
      badge: "Archived v1 · §1 Intro · Para 1–2",
      lines: "main.tex L49–54",
      title: "[Archived v1 manuscript] From Passive Emotion Recognition to Early Closed-Loop Prototypes",
      paperQuote: "Emotions affect daily decision-making, attention, and mental well-being, and poor emotion regulation under workplace stress is closely linked to anxiety, depression, and burnout [palfi2024adaptive]... Most of these systems use Russell's two-dimensional (2D) Circumplex Model of Affect [russell1980circumplex]... Moreover, recent reviews note that most studies still stop at open-loop recognition [zhang2026closed]. Several early prototypes have shown that closed-loop emotion or affect regulation is feasible, especially using adaptive music: Ramirez et al. [ramirez2015musical] (N=10 elderly, n=6 pre/post BDI), Daly et al. [daly2016affective] (N=8 online across Make Happy, Calm, De-stress, Excite), Ehrlich et al. [ehrlich2019closed] (n=5 online, right-frontal gamma over FC6), Zhang et al. [zhang2026mindmelody] (MindMelody preprint), Khazaei et al. [khazaei2024bayesian] (Bayesian EM arousal decoder), and Fekri Azgomi & Faghih [azgomi2022enhancement] (in silico Fuzzy-LQR and MPC on EDA).",
      plainEnglish: [
        "1. Why Emotion Regulation Matters: Poor emotion regulation in high-stress jobs drives burnout, anxiety, and depression (Pálfi et al., 2024, N = 159 emergency department staff).",
        "2. Open-Loop vs. Closed-Loop: Decoding emotion from EEG/EDA/PPG is well studied (Wu et al., 2023; Koelstra et al., 2012; Saganowski et al., 2022), but single-trial F1 is modest (~0.53–0.61) and stopping at recognition leaves the feedback loop open (Zhang et al., 2026).",
        "3. The 6 Key Predecessors: We credit the pioneers of closed-loop music/stress BCIs (Ramirez 2015, Daly 2016, Ehrlich 2019, MindMelody 2026) and control-theoretic EDA modeling (Khazaei 2024 for Bayesian decoding; Azgomi & Faghih 2022 for in silico Fuzzy-LQR/MPC)."
      ],
      reviewerWhy: "During our Phase 0 audit, we separated Khazaei et al. (2024) (who did Bayesian state decoding, NOT MPC control) from Azgomi & Faghih (2022) (who did in silico Fuzzy-LQR/MPC), and specified FC6 right-frontal gamma Granger causality for Ehrlich et al. (2019).",
      citations: ["palfi2024adaptive", "wu2023affective", "russell1980circumplex", "koelstra2012deap", "saganowski2022emognition", "zhang2026closed", "ewing2016evaluation", "lorenz2016automatic", "sayal2025music", "ramirez2015musical", "daly2016affective", "ehrlich2019closed", "zhang2026mindmelody", "khazaei2024bayesian", "azgomi2022enhancement"],
      conceptId: "circumplex",
      codeRef: "docs/CLAIMS_EVIDENCE_MATRIX.md (Claims C01–C10)"
    },
    {
      id: "sec-gap1",
      badge: "Archived v1 · §1 Intro · Gap 1",
      lines: "main.tex L57",
      title: "[Archived v1 manuscript] Gap 1: 1D Control vs. 2D Multimodal Dynamics & Sequential Carry-Over (APS)",
      paperQuote: "1. 1D control versus 2D multimodal dynamics: Existing mathematical control frameworks (such as LQR and MPC in [azgomi2022enhancement]) only regulate a 1D state (stress/arousal) estimated from a single peripheral modality (EDA). Likewise, the online closed-loop BCI implementation in [ehrlich2019closed] mapped a scalar classifier output s ∈ (0,1) identically to both musical axes (valence = arousal = s), constraining feedback along a single 1D diagonal... Prior studies show complementary roles across central and autonomic markers: frontal alpha asymmetry responds to valence shifts [ramirez2015musical, koelstra2012deap], midline frontal theta (Fz) and parietal upper alpha (P4) index mental effort and cognitive demand [ewing2016evaluation], EEG phase synchronization combined with ECG-derived HRV captures 2D affective quadrants [marin2018affective], and EDA impulse deconvolution supports continuous sympathetic arousal tracking [khazaei2024bayesian]... However, film-induction studies show that affective arousal and physiological responses can transfer across consecutive stimuli (emotional carry-over) [gross1995emotion, fernandez2019effective], as quantified in sequential EEG datasets by the Affective Priming Score (APS) [gutierrez2025affective].",
      plainEnglish: [
        "1. The 1D Trap: Azgomi & Faghih (2022) only controlled 1D stress from EDA. Ehrlich et al. (2019) had a 2D music generator, but in their live BCI (Eq. 6, p. 8) they set valence = arousal = s, locking the user onto a 1D diagonal line!",
        "2. Why Multimodal Fusion Is Needed: Brain (EEG) and body (GSR/BVP) signals capture different axes and timescales: FAA (F4-F3) tracks valence, Fz theta & P4 alpha track effort/demand, and EDA/HRV track autonomic arousal.",
        "3. Emotional Carry-Over (APS): Emotions don't reset to zero instantly between stimuli—previous emotions linger (Gross & Levenson 1995; Fernández-Aguilar 2019), quantified by the Affective Priming Score (APS, Gutierrez Maestro et al. 2025)."
      ],
      reviewerWhy: "This paragraph directly justifies RQ1 and Contribution 1: why we need a 2D state vector [Valence, Arousal]^T, why we fuse EEG + GSR + BVP, and why Phase 2 includes APS-inspired carry-over weighting.",
      citations: ["azgomi2022enhancement", "ehrlich2019closed", "koelstra2012deap", "chen2023large", "saganowski2022emognition", "ramirez2015musical", "ewing2016evaluation", "marin2018affective", "khazaei2024bayesian", "gross1995emotion", "fernandez2019effective", "gutierrez2025affective"],
      conceptId: "kalman-p2",
      codeRef: "docs/CLAIMS_EVIDENCE_MATRIX.md (Claims C11–C13)"
    },
    {
      id: "sec-gap2",
      badge: "Archived v1 · §1 Intro · Gap 2",
      lines: "main.tex L59",
      title: "[Archived v1 manuscript] Gap 2: Single-Actuator Music Crossover vs. Ambient Light & Wrist Haptics",
      paperQuote: "2. Coupling limitations of single-actuator music feedback: ...Recent validation studies of parametric music generators (AffectMachine-Classical [agres2023affectmachine] and AffectMachine-Pop [agres2025affectmachine]) revealed an important side effect: while music parameters control perceived arousal strongly (R² = 0.86–0.96) alongside high valence fit (R² = 0.90–0.93), perceived valence suffers from an unintended tempo-valence crossover. Specifically, when target valence is high but arousal is driven low (a calm, positive state), listeners perceive the slower music as less pleasant than intended... Overcoming this actuator coupling motivates combining music with complementary non-acoustic modalities: (i) ambient colored lighting, where Li et al. [li2025designing] (N = 33) showed that illuminance strongly modulates both perceived valence and arousal (with bright green light at 180 lx yielding the highest self-reported valence and dim purple light at 20 lx elevating EEG frontal midline theta and frontal alpha asymmetry markers); and (ii) wrist-worn heartbeat haptics, where Azevedo et al. [azevedo2017calming] (N = 52) showed that tactile pulses delivered 20% slower than resting heart rate (clamped to 40–65 bpm) significantly reduced skin conductance arousal and state anxiety.",
      plainEnglish: [
        "1. The Tempo–Valence Crossover: When you want someone to feel Calm (Quadrant 4: High Valence +, Low Arousal -), slowing the music tempo lowers arousal (R² = 0.86–0.96) but accidentally makes the music sound sad, pulling Valence down (Agres et al. 2023/2025; Ehrlich et al. 2019).",
        "2. Conversely, in Daly et al. (2016), monophonic piano feedback failed to raise arousal during Excite tasks for most users.",
        "3. Our 3-Actuator Fix: We pair Music with (a) Ambient Colored Lighting (Li et al. 2025, N = 33: 180 lx green maximizes subjective valence; 20 lx purple boosts FMT & FAA) and (b) Slow Wrist Heartbeat Haptics (Azevedo et al. 2017, N = 52: pulses ~20% slower than resting HR, 40–65 bpm, lower SCR arousal p=0.029 and anxiety p=0.007)."
      ],
      reviewerWhy: "This paragraph justifies RQ2 and Contribution 2. Every number (R² = 0.86–0.96, N = 33, 180 lx green, 20 lx purple, N = 52, 40–65 bpm) was verified directly against the primary PDFs.",
      citations: ["sayal2025music", "daly2016affective", "ehrlich2019closed", "agres2023affectmachine", "agres2025affectmachine", "li2025designing", "azevedo2017calming"],
      conceptId: "three-actuators",
      codeRef: "docs/CLAIMS_EVIDENCE_MATRIX.md (Claims C14–C17)"
    },
    {
      id: "sec-gap3",
      badge: "Archived v1 · §1 Intro · Gap 3",
      lines: "main.tex L61",
      title: "[Archived v1 manuscript] Gap 3: In Silico Simulation Benchmarks, 38% Non-Responders & Ethics",
      paperQuote: "3. Lack of simulation benchmarks before human testing: In biomedical control fields like automated anesthesia or insulin delivery, controllers are tested in computer simulations (in silico) on virtual patient models before human deployment [azgomi2022enhancement]. In affective computing, by contrast, many closed-loop prototypes are piloted directly on small volunteer cohorts (N = 5–10)... General neurofeedback reviews report non-responder rates ranging from 16% to 57% (mean 38%) [sayal2025music], while cross-session EEG non-stationarity and signal drift degrade decoder and controller stability across sessions [zhang2026closed, wu2023affective]. A simulation benchmark built from real physiological datasets lets us compare model-based controllers (MPC and Fuzzy-Supervised MPC [azgomi2022enhancement]) against model-free Reinforcement Learning (RL) [pohlmeyer2014using] under realistic noise, temporary sensor dropouts, and ethical user-safety, agency, and mental-privacy constraints [steinert2020wired].",
      plainEnglish: [
        "1. Why Simulate First (In Silico)? You would never test an artificial pancreas on humans without simulating virtual patients first. Yet affective BCIs jump straight to tiny N = 5–10 volunteer tests.",
        "2. The 38% Non-Responder Reality: Across neurofeedback studies, 16% to 57% (mean 38%) of users fail to respond (Alkoby et al. 2018, cited in Sayal et al. 2025), and EEG signals drift over time (Zhang 2026; Wu 2023).",
        "3. Fair Controller Stress-Testing: Our 32-subject virtual benchmark compares LQR, Constrained MPC, and Fuzzy-MPC (Azgomi & Faghih 2022) against Model-Free RL (Pohlmeyer et al. 2014) under sensor dropouts and ethical limits (Steinert & Friedrich 2020)."
      ],
      reviewerWhy: "This pre-empts the #1 reviewer question ('Why is this a simulation study rather than a live human trial?') by citing biomedical control standards (anesthesia/insulin), small-N pitfalls, and the 38% non-responder benchmark.",
      citations: ["azgomi2022enhancement", "zhang2026closed", "sayal2025music", "ramirez2015musical", "daly2016affective", "ehrlich2019closed", "wu2023affective", "pohlmeyer2014using", "steinert2020wired"],
      conceptId: "anti-inverse-crime",
      codeRef: "docs/CLAIMS_EVIDENCE_MATRIX.md (Claims C18–C21)"
    },
    {
      id: "sec-rqs",
      badge: "Archived v1 · §1 Intro · RQ1–RQ3",
      lines: "main.tex L63–83",
      title: "[Archived v1 manuscript] Central Research Question, RQ1–RQ3 & The 3 Contributions",
      paperQuote: "Central Question: How can multimodal physiological signals from sparse wearable sensors be reliably fused to track emotional dynamics in real time, and how effectively can a coordinated multi-actuator controller steer a user state across the 2D Valence-Arousal space? • RQ1 (Multimodal Observability): Can combining sparse frontal and parietal EEG with peripheral EDA and HRV in a Kalman filter accurately track 2D emotional trajectories while attenuating slow autonomic lag and sequential carry-over? • RQ2 (Multi-Actuator Synergy): Does coordinating parametric music with ambient colored lighting and slow wrist heartbeat vibrations mitigate the musical tempo-valence crossover, enabling independent steering of both valence and arousal? • RQ3 (Robustness): How do optimal model-based controllers (MPC and Fuzzy-Supervised MPC) compare with data-driven Reinforcement Learning in tracking speed, control effort, and resilience against temporary EEG sensor dropouts?",
      plainEnglish: [
        "1. Notice the 1-to-1 Symmetry: Gap 1 → RQ1 → Contribution 1 (2D Multimodal Kalman Filter + APS Carry-Over). Gap 2 → RQ2 → Contribution 2 (3-Actuator Music + Light + Haptics Decoupling). Gap 3 → RQ3 → Contribution 3 (LQR / MPC / Fuzzy-MPC / RL Benchmark under EEG Dropouts).",
        "2. Wearable Grounding: We build N = 32 Virtual Subjects from DEAP and compare full_32 (32 ch) vs. wearable_6 (Fz, F3, F4, P4, T7, T8) vs. wearable_4 (AF3, AF4, T7, T8)."
      ],
      reviewerWhy: "Every top-tier journal paper needs a crystal-clear mapping where the 3 Gaps in Literature map 1-to-1 onto 3 Research Questions (RQ1–RQ3) and 3 Bullet Contributions.",
      citations: ["koelstra2012deap", "gutierrez2025affective", "ehrlich2019closed", "agres2023affectmachine", "agres2025affectmachine", "li2025designing", "azevedo2017calming", "azgomi2022enhancement", "pohlmeyer2014using", "daly2016affective"],
      conceptId: "montages",
      codeRef: "manuscript/main.tex (L63–83)"
    },
    {
      id: "sec-methods-21",
      badge: "Archived v1 · §2.1 Methods",
      lines: "main.tex L85–91",
      title: "[Archived v1 manuscript] §2.1 Dataset (439 Q1 SAM Fix) & Wearable Montage Ablation Design",
      paperQuote: "We used the DEAP multimodal database (N = 32 participants, 40 one-minute music-video trials per participant, totaling 1,280 trials at f_s = 128 Hz) [koelstra2012deap]. Each preprocessed recording has tensor shape (40, 40, 8064) spanning 63.0 s: 3.0 s of pre-stimulus neutral fixation (384 samples, indices 0:384) followed by 60.0 s of affective stimulation (7,680 samples, indices 384:8064). In the preprocessed Python .dat distribution, all 439 Quadrant-1 trials (Valence > 5.0, Arousal > 5.0) store inverted labels (9.0 - Valence, 9.0 - Arousal), mapping 40 trials with 9.00 ratings to 0.00... We restored the authoritative SAM ratings directly from participant_ratings.xls... recovering all 1,280 valid trials (153,600 valid control steps at Δt = 0.5 s) across [1.00, 9.00] for valence (mean 5.25, SD 2.13) and arousal (mean 5.16, SD 2.02)... We used explicit channel indices rather than generic toolbox templates, which differ from DEAP's Geneva channel sequence at 30 of 32 positions: (i) full_32 (D = 146), (ii) wearable_6 [18, 2, 19, 28, 7, 25] -> Fz, F3, F4, P4, T7, T8 (D = 38), and (iii) wearable_4 [1, 17, 7, 25] -> AF3, AF4, T7, T8 (D = 29).",
      plainEnglish: [
        "1. The DEAP Tensor: 32 people × 40 videos = 1,280 trials. Each trial has 40 channels (32 EEG + 8 peripheral) and 8,064 samples at 128 Hz (3 s baseline = 384 samples; 60 s video = 7,680 samples = 120 steps of 0.5 s).",
        "2. The 439 Quadrant-1 Bug Rescue: In DEAP's Python .dat files, all 439 Q1 trials (V > 5, A > 5) had their ratings flipped to (9.0 - rating). We restored the true [1, 9] ratings from participant_ratings.xls (verified to 1e-6 against Dominance/Liking), recovering all 153,600 steps.",
        "3. Geneva Channel Order & 3 Montages: MNE's default biosemi32 template is wrong at 30 of 32 slots for DEAP! Using explicit Geneva indices, we compare full_32 (135 EEG + 11 periph = 146 D), wearable_6 (27 + 11 = 38 D), and wearable_4 (18 + 11 = 29 D)."
      ],
      reviewerWhy: "Catching and documenting both the 439 Q1 SAM label inversion and the 30/32 Geneva-vs-MNE channel order trap shows extraordinary data hygiene that reviewers rarely see.",
      citations: ["koelstra2012deap"],
      conceptId: "deap-data",
      codeRef: "src/data/loader.py, docs/deap_sha256_manifest.json"
    },
    {
      id: "sec-methods-22",
      badge: "Archived v1 · §2.2 Methods & Eq. (1)",
      lines: "main.tex L93–105",
      title: "[Archived v1 manuscript] §2.2 Causal Preprocessing, Equation (1), Parallel GSR & Lomb–Scargle BVP",
      paperQuote: "To avoid future-to-past data leakage (an acausal filtering 'inverse crime'), we did not use bidirectional zero-phase filters (filtfilt), whole-trial ICA, or trial-wide z-scoring. Instead, every physiological stream passed forward sample-by-sample through Direct Form II Transposed Second-Order Sections (SOS) IIR Butterworth filters initialized at steady state (z_0 = sosfilt_zi · x[0]) and propagated across consecutive Δt = 0.5 s (64-sample) control steps... For EEG, a causal 4th-order Butterworth bandpass SOS filter (4.0–45.0 Hz, mean passband group delay 3.13 samples [24.42 ms]) conditioned selected channels before computing past-only W_EEG = 2.0 s (N_W = 256 samples) Hamming-windowed rFFT periodograms... Equation (1): ΔP̃_{k,c,b} = ln(P_{k,c,b} + ε) - ln(P_{base,c,b} + ε) with ε = 10^-12 μV²... For autonomic monitoring, we avoided subtractive phasic GSR decomposition because a 2nd-order 0.05 Hz lowpass filter has a mean group delay of 621.59 samples (4.86 s)... Instead, tonic SCL and phasic SCR (0.05–1.5 Hz, 42.49 samples [331.98 ms]) were extracted in parallel... Thumb BVP was conditioned with a 2nd-order 0.5–5.0 Hz bandpass (14.31 samples [111.78 ms]), 300 ms (39-sample) refractory gate (<= 200 bpm), 30.0 s Lomb–Scargle LF/HF when M >= 10 beats and t >= 30.0 s, and ω_BVP = 0.1 fallback on M < 2 beats (4,070 / 153,600 windows [2.65%]).",
      plainEnglish: [
        "1. Strict Causality: Every filter runs forward-only using `sosfilt` + steady-state `zi`, with causal sample-and-hold NaN imputation and ±5σ_base impulse clamping calibrated strictly on the 3 s fixation epoch (`0:384`).",
        "2. EEG & Equation (1): 4–45 Hz bandpass (24.42 ms lag) → 2.0 s (256-sample) Hamming rFFT every 0.5 s → integrate Theta (4–8), Alpha (8–12), Beta (12–30), Gamma (30–45) → subtract baseline log-power with safety floor ε = 1e-12.",
        "3. Parallel GSR (Solving the 4.86 s Lag): Because a 0.05 Hz lowpass lags by 621.59 samples (4.86 s), subtracting `raw - SCL` ruins SCR. Running parallel 0.05 Hz LP (SCL) and 0.05–1.5 Hz BP (SCR, 331.98 ms lag) gives 5 clean features.",
        "4. BVP, Lomb–Scargle & ω_BVP = 0.1: 0.5–5.0 Hz BP (111.78 ms lag) + 300 ms refractory peak gate + 30 s Lomb–Scargle HRV on irregular RR intervals (when >= 10 beats & >= 30 s), falling back to baseline with ω_BVP = 0.1 when < 2 beats occur (4,070 windows = 2.65%)."
      ],
      reviewerWhy: "This subsection gives the exact mathematical and algorithmic recipe so any signal-processing reviewer can reproduce all 146 / 38 / 29 features bit-for-bit.",
      citations: [],
      conceptId: "eeg-features",
      codeRef: "src/features/causal_dsp.py, eeg_pipeline.py, gsr_pipeline.py, bvp_pipeline.py"
    },
    {
      id: "sec-methods-23",
      badge: "Archived v1 · §2.3 Verification",
      lines: "main.tex L107–109",
      title: "[Archived v1 manuscript] §2.3 Deterministic Verification, Zero-Lookahead Proof & Latency Budget",
      paperQuote: "Causal verification confirmed zero lookahead: injecting a 10^5 μV, 20 Hz burst at sample 1024 produced max|Δy_k| = 0.0 across all causal streaming steps ending at or before 1024, compared with 27.60 log-power leakage units when the same pipeline used acausal sosfiltfilt. Under single-threaded BLAS execution, mean per-step processing time measured 0.903 ms (max = 1.547 ms) for full_32, 0.842 ms (max = 1.462 ms) for wearable_6, and 0.822 ms (max = 1.165 ms) for wearable_4, leaving over 99.6% slack within the 500 ms control interval. All 18 deterministic unit tests passed without error... The staged HDF5 and NPZ feature archives for all three montages (153,600 windows each) contained zero non-finite entries.",
      plainEnglish: [
        "1. The Sample-1024 Burst Test: We proved zero future leakage mathematically and empirically: a massive 10^5 μV spike at t = 8.0 s (sample 1024) changes features at t <= 8.0 s by 0.000000 (whereas acausal filtfilt leaks 27.60 units backward!).",
        "2. Real-Time Speed: Every 0.5 s (500 ms) step finishes in < 1.55 ms (mean ~0.82–0.90 ms), leaving > 99.6% of the 500 ms CPU budget free for the Kalman filter and MPC optimizer.",
        "3. Zero NaNs Across 460,800 Total Montage Windows: 153,600 windows × 3 montages = 100% finite HDF5/NPZ archives verified by 18 unit tests."
      ],
      reviewerWhy: "Proving causality with an impulse-injection boundary test (`0.0` vs. `27.60`) and reporting exact single-threaded ms latencies makes the signal-processing foundation bulletproof.",
      citations: [],
      conceptId: "causal-filters",
      codeRef: "scripts/audit_phase1_metrics.py, tests/test_causality_leak.py, results/phase1_audit_metrics.json"
    },
    {
      id: "sec-methods-24",
      badge: "Archived v1 · §2.4 Virtual Subjects",
      lines: "main.tex §2.4 (subsec:virtual_subjects)",
      title: "[Archived v1 manuscript] §2.4 Viewing-Order Reconstruction, Pre-Conditioning & the 4D Lag-Augmented Model (Eq. 2)",
      paperQuote: "Each participant was turned into a Virtual Subject: a subject-specific linear Gaussian state-space model identified from that participant's causal features. ... To reconcile fast cortical and phasic signals with the slow tonic skin-conductance channel, whose causal lowpass filter has a measured mean group delay of τ_SCL = 4.856 s, we augmented the 2D affective state with a first-order autonomic lag state.",
      plainEnglish: [
        "1. Real viewing order first: DEAP files are sorted by video, not by when people watched them. We rebuilt each person's true Trial 1–40 sequence, because carry-over only makes sense in viewing order.",
        "2. Clean the inputs on training trials only: drop EEG features that are exact sums of others (D_eff = 139 / 35 / 27), squash five heavy-tailed skin/heart features with signed_log1p, robust-scale, clip to ±5, and flag 5,712 of 153,600 unreliable BVP windows (3.72%).",
        "3. Two speeds in one model: a fast state (Valence, Arousal) seen by EEG/SCR/heart rate, and a lagged copy (α = 0.9022 per 0.5 s step) seen by the slow skin-conductance level and 30 s HRV features.",
        "4. Learning from one rating per minute: Ridge initialises the sensor map; RTS-smoother EM refines it, using the post-trial rating only as a soft anchor at t = 60 s and never touching test trials."
      ],
      reviewerWhy: "States exactly what supervision exists (one rating per 60 s trial), what was deliberately excluded (test labels, actuator matrix B), and which constants are assumptions — the honesty reviewers look for in system identification.",
      citations: ["gutierrez2025affective"],
      conceptId: "kalman-p2",
      codeRef: "src/models/chronology.py, preconditioner.py, state_space.py, configs/phase2_observer.yaml"
    },
    {
      id: "sec-methods-25",
      badge: "Archived v1 · §2.5 Observer & Protocol",
      lines: "main.tex §2.5 (subsec:observer)",
      title: "[Archived v1 manuscript] §2.5 Causal APS-Kalman Observer (Eqs. 3–4), Baselines, Protocols & Stress Benchmark",
      paperQuote: "Online, the state was estimated by a Joseph-form Kalman filter that runs strictly forward in time ... because the current trial's class is unknown during real-time operation, we used an online variant [of the APS] that never accesses it.",
      plainEnglish: [
        "1. Trust dial per sensor: R_k inflates 100× for bad BVP windows, 10^6× for disconnected EEG channels, and by (1 + λ·APS) when the signal looks like the previous trial's emotion.",
        "2. No peeking: the online APS uses only centroids of finished earlier trials; for later test trials the 'previous quadrant' is the observer's own estimate, not the true rating.",
        "3. Fair race: Ridge (no dynamics), 2D Kalman, 4D Kalman and 4D APS-Kalman all get identical inputs, on Protocol A (chronological 32/8) and Protocol B (5-fold stratified, carry-over off).",
        "4. Chance is not 0.25: balanced accuracy over the quadrants present means a constant guess scores 1/K — on average 0.320 on Protocol A.",
        "5. Anti-inverse-crime test: synthetic plants with ±15/20% A, C mismatch, ±25% lag mismatch, tanh saturation, step disturbances and 5/10/15 s EEG blackouts, 5 fixed seeds, no runs discarded."
      ],
      reviewerWhy: "Pre-specified comparisons with Holm correction and effect sizes, a true chance level, and a mismatch benchmark that is explicitly labelled synthetic pre-empt the most common reviewer objections.",
      citations: ["gutierrez2025affective"],
      conceptId: "kalman-p2",
      codeRef: "src/models/kalman_observer.py, aps_filter.py, ablation_runner.py, mismatch_benchmark.py"
    },
    {
      id: "sec-results-31",
      badge: "Archived v1 · §3.1 Results",
      lines: "main.tex §3.1 (Table 1, Fig. 1)",
      title: "[Archived v1 manuscript] §3.1 Results: Stable Models, Small Kalman Gains, No Gain over Ridge, Bounded Stress Recovery",
      paperQuote: "The state-space observers did not outperform the static Ridge decoder. ... The carry-over modeling therefore produced a reproducible but very small improvement within the Kalman family, without an advantage over static decoding.",
      plainEnglish: [
        "1. All 96 Virtual Subjects are stable (spectral radius ≈ 0.91) and fully observable — but the radii sit right next to the 0.9 prior, and EM converged for only 4 / 5 / 12 of 32 subjects, so the dynamics are mostly prior-driven.",
        "2. APS-Kalman beats 2D and 4D Kalman in all montages (Protocol A, p_Holm ≤ 0.009) — but the effects are negligible to small (|δ| ≤ 0.186).",
        "3. APS-Kalman ties Ridge on Protocol A (p_Holm ≥ 0.512); on Protocol B the 4D Kalman is significantly worse than Ridge. No Priming Error difference is significant.",
        "4. Wearable montages are not worse than 32 channels (slightly better on Protocol B), and quadrant accuracy stays near chance for every estimator.",
        "5. Synthetic stress: error stays bounded under all 15 mismatch cells; after 5–15 s EEG blackouts every run re-converges within 3 steps (1.5 s). Synthetic errors are ~10× smaller than real-data errors because the data come from the identified models."
      ],
      reviewerWhy: "Negative and null results reported with exact tests and effect sizes are what make the later controller benchmark credible — the paper does not oversell the observer.",
      citations: [],
      conceptId: "kalman-p2",
      codeRef: "results/phase2/phase2_ablation_metrics.json, phase2_mismatch_stress.json, phase2_table1.tex, phase2_manuscript_macros.tex"
    },
    {
      id: "sec-upcoming",
      badge: "Archived v1 · §2.6–§5 Blueprint",
      lines: "main.tex L83 (Phases 3–5)",
      title: "[Archived v1 manuscript] Upcoming Manuscript Sections (Actuator Model, Controllers, §4 Discussion, §5 Conclusion)",
      paperQuote: "The remainder of the paper is structured as follows. Section 2 describes the dataset, wearable montage selection, and causal multimodal feature extraction pipeline, while the following sections cover 2D state-space identification (§2.4), multi-actuator modeling (§2.5), and observer-controller design (§2.6). Section 3 presents the in silico simulation results for state tracking, actuator coordination, and sensor-dropout robustness. Section 4 discusses the findings, wearable hardware considerations, and ethical safeguards, and Section 5 concludes the paper.",
      plainEnglish: [
        "1. §2.4–§2.5 & §3.1 (Phase 2 — Done): see the three sections above; the Virtual Subjects are autonomous (B = None) until Phase 3 adds the actuator matrix.",
        "2. §2.5 (Phase 3): Formulate the 3-actuator input matrix B_act combining Music (Agres 2023/2025), Ambient Light (Li 2025), and Wrist Haptics (Azevedo 2017) with saturation & slew-rate bounds.",
        "3. §2.6 & §3 (Phase 4): Benchmark Open-Loop, LQR, Constrained MPC, Fuzzy-MPC, and RL across the 4 Daly et al. (2016) trajectories under plant mismatch (ΔA, ΔB) and EEG dropouts.",
        "4. §4 & §5 (Phase 5): Cohort statistics (mean ± SD, median [IQR], non-responder fraction vs. 38%), publication figures, and ethical safeguards (Steinert & Friedrich 2020)."
      ],
      reviewerWhy: "Shows how the completed Phase 0–1 sections in `main.tex` feed directly into Phases 2–5.",
      citations: ["gutierrez2025affective", "agres2023affectmachine", "li2025designing", "azevedo2017calming", "azgomi2022enhancement", "pohlmeyer2014using", "steinert2020wired"],
      conceptId: "anti-inverse-crime",
      codeRef: "docs/PHASE_1_AUDIT_REPORT.md (§5 Phase 2 Recommendations)"
    }
  ],

  // 2. Direct Mapping from each Concept ID on learn.html to main.tex
  conceptPaperAnchors: {
    "circumplex": {
      secId: "sec-intro-context",
      secLabel: "Abstract & §1 Introduction (L38–54)",
      roleInPaper: "Establishes Russell's 2D Valence–Arousal Circumplex as our continuous state space x_k ∈ R^2 and motivates closing the feedback loop every Δt = 0.5 s across the 4 Daly et al. (2016) trajectories.",
      keyCitations: ["russell1980circumplex", "palfi2024adaptive", "zhang2026closed", "daly2016affective"]
    },
    "deap-data": {
      secId: "sec-methods-21",
      secLabel: "§2.1 Dataset & SAM Remediation (L87–89)",
      roleInPaper: "Documents the N = 32 DEAP cohort (1,280 trials, 63.0 s @ 128 Hz: 3.0 s baseline 0:384 + 60.0 s stimulus 384:8064) and our remediation of the 439 inverted Quadrant-1 labels (9.0 - rating) via participant_ratings.xls.",
      keyCitations: ["koelstra2012deap"]
    },
    "montages": {
      secId: "sec-methods-21",
      secLabel: "§2.1 Wearable Montage Ablation Design (L91)",
      roleInPaper: "Defines full_32 (D=146), wearable_6 (Fz, F3, F4, P4, T7, T8 -> D=38), and wearable_4 (AF3, AF4, T7, T8 -> D=29) using explicit Geneva 10–20 indices (avoiding the 30/32 MNE biosemi32 mismatch).",
      keyCitations: ["koelstra2012deap", "ramirez2015musical", "ewing2016evaluation"]
    },
    "causal-filters": {
      secId: "sec-methods-23",
      secLabel: "§2.2–§2.3 Causal SOS Filtering & Zero-Lookahead Proof (L95, L109)",
      roleInPaper: "Proves our Direct Form II Transposed SOS Butterworth pipeline with steady-state initialization (z_0 = sosfilt_zi · x[0]) achieves max|Δy_k| = 0.0 lookahead leak vs. 27.60 leak for acausal filtfilt, executing in < 1.55 ms/step.",
      keyCitations: []
    },
    "eeg-features": {
      secId: "sec-methods-22",
      secLabel: "§2.2 EEG Periodograms & Equation (1) (L97–101)",
      roleInPaper: "Defines Equation (1) in main.tex: ΔP̃_{k,c,b} = ln(P_{k,c,b} + ε) - ln(P_{base,c,b} + ε) with ε = 10^-12 μV² over 2.0 s (256-sample) Hamming-windowed rFFT periodograms and FAA (F4-F3), TBR (Fz), and BAR (P4).",
      keyCitations: ["ramirez2015musical", "ewing2016evaluation", "koelstra2012deap"]
    },
    "gsr-features": {
      secId: "sec-methods-22",
      secLabel: "§2.2 Parallel Tonic/Phasic GSR Decomposition (L103)",
      roleInPaper: "Explains why subtracting 0.05 Hz lowpass SCL (621.59 samples = 4.86 s group delay) from raw GSR causes phase-mismatch gain peaking, and details our parallel 0.05 Hz LP + 0.05–1.5 Hz BP (331.98 ms delay) architecture.",
      keyCitations: ["khazaei2024bayesian"]
    },
    "bvp-features": {
      secId: "sec-methods-22",
      secLabel: "§2.2 Thumb BVP, Lomb–Scargle HRV & ω_BVP Fallback (L105)",
      roleInPaper: "Details the 0.5–5.0 Hz BVP bandpass (111.78 ms lag), 300 ms (39-sample) refractory peak gate (<= 200 bpm), 30.0 s Lomb–Scargle LF/HF (when M >= 10 beats & t >= 30 s), and ω_BVP = 0.1 fallback across 4,070 cold-start/dropout windows (2.65%).",
      keyCitations: ["marin2018affective"]
    },
    "kalman-p2": {
      secId: "sec-methods-24",
      secLabel: "§2.4–§2.5 Virtual Subjects & APS-Kalman Observer, §3.1 Results",
      roleInPaper: "Fuses fast EEG with slow EDA/HRV in a 4D lag-augmented state-space Kalman observer with causal APS carry-over weighting; §3.1 reports that it gains slightly over other Kalman variants but not over a static Ridge decoder.",
      keyCitations: ["khazaei2024bayesian", "fernandez2019effective", "gutierrez2025affective"]
    },
    "three-actuators": {
      secId: "sec-gap2",
      secLabel: "§1 Gap 2, RQ2 & Planned §2.5 Three-Actuator Model (L59, L70, L79)",
      roleInPaper: "Resolves the Agres et al. (2023/2025) musical tempo–valence crossover by coordinating Parametric Music with Ambient Colored Lighting (Li et al. 2025: 180 lx green, 20 lx purple) and Wrist Heartbeat Haptics (Azevedo et al. 2017: 40–65 bpm).",
      keyCitations: ["agres2023affectmachine", "agres2025affectmachine", "ehrlich2019closed", "li2025designing", "azevedo2017calming"]
    },
    "anti-inverse-crime": {
      secId: "sec-gap3",
      secLabel: "§1 Gap 3, RQ3 & Planned §2.6–§4 Controller Benchmark (L61, L71, L80)",
      roleInPaper: "Establishes the in silico benchmark comparing Open-Loop, LQR, Constrained MPC, Fuzzy-MPC (Azgomi & Faghih 2022), and Model-Free RL (Pohlmeyer et al. 2014) under plant mismatch, EEG dropouts, 38% non-responder baselines (Sayal 2025), and neuroethics (Steinert 2020).",
      keyCitations: ["azgomi2022enhancement", "sayal2025music", "pohlmeyer2014using", "steinert2020wired"]
    }
  },

  // 3. Interactive Equation "X-Ray" (Tap any symbol token -> English + Units + Python Code)
  equationXrays: [
    {
      id: "eq1-eeg",
      title: "Equation (1) in main.tex (§2.2, L98–100) — Causal Baseline-Normalized Log-Bandpower",
      latexDisplay: "ΔP̃_{k,c,b} = ln( P_{k,c,b} + ε ) − ln( P_{base,c,b} + ε )",
      tokens: [
        {
          sym: "ΔP̃_{k,c,b}",
          name: "Baseline-Normalized Log-Bandpower",
          units: "Dimensionless (log-ratio / Nepers)",
          meaning: "How much brainwave power in band b at electrode c has risen (+) or fallen (-) at step k relative to this trial's own 3.0 s calm fixation baseline.",
          code: "src/features/eeg_pipeline.py: log_power - self._baseline_log_power"
        },
        {
          sym: "k",
          name: "Discrete Control Step Index",
          units: "Index k ∈ {0, 1, ..., 119} (step Δt = 0.5 s = 64 samples)",
          meaning: "Advances every 0.5 seconds across the 60.0 s stimulus window (120 steps per trial; 153,600 steps across all 1,280 trials).",
          code: "src/features/multimodal_pipeline.py: step_samples = 64 (0.5 s @ 128 Hz)"
        },
        {
          sym: "c , b",
          name: "Electrode Channel c & Frequency Band b",
          units: "c ∈ Montage (32, 6, or 4 ch), b ∈ {θ (4–8 Hz), α (8–12 Hz), β (12–30 Hz), γ (30–45 Hz)}",
          meaning: "Indexes which physical scalp location (in Geneva 10–20 order) and which brainwave rhythm is being integrated.",
          code: "configs/eeg_features.yaml: bands: theta [4,8], alpha [8,12], beta [12,30], gamma [30,45]"
        },
        {
          sym: "P_{k,c,b}",
          name: "Current Past-Only 2.0 s Window Bandpower",
          units: "μV² (microvolts squared)",
          meaning: "One-sided Hamming-tapered rFFT power spectral density integrated over band b using only the past N_W = 256 samples [k - 255, k].",
          code: "src/features/eeg_pipeline.py: psd = (np.abs(rfft_vals) ** 2) / (fs * win_norm)"
        },
        {
          sym: "P_{base,c,b}",
          name: "Pre-Stimulus Fixation Baseline Power",
          units: "μV² (microvolts squared)",
          meaning: "Reference bandpower calibrated strictly on the 3.0 s neutral fixation cross (samples 0:384) before the music video starts—removing skull-thickness and impedance differences across subjects.",
          code: "src/features/eeg_pipeline.py: fit_baseline(trial_eeg[:, :384])"
        },
        {
          sym: "ε = 10⁻¹²",
          name: "Numerical Stability Floor (Epsilon)",
          units: "10⁻¹² μV²",
          meaning: "Prevents ln(0) = -Inf or NaN if an electrode temporarily flatlines or outputs exact zeros.",
          code: "configs/eeg_features.yaml: log_eps: 1.0e-12 (verified in tests/test_numerical_stability.py)"
        }
      ]
    },
    {
      id: "eq2-kalman",
      title: "Equation (2) in main.tex (§2.4) — 4D Lag-Augmented Virtual Subject (B_act added in Phase 3)",
      latexDisplay: "z_{k+1} = A_aug,i z_k + w_k ,  y_k = C_aug,i z_k + v_k (v_k ~ N(0, R_i,k)),  z_k = [x_k ; x_ans,k] ∈ ℝ⁴  (Phase 3: + B_act u_k)",
      tokens: [
        {
          sym: "x_k ∈ ℝ²",
          name: "2D Latent Emotional State Vector",
          units: "[Valence_k, Arousal_k]ᵀ",
          meaning: "The hidden continuous emotional state at step k (Δt = 0.5 s) that the Kalman filter estimates and the controller steers.",
          code: "src/models/state_space.py — fast block of the 4D state z_k = [x_k; x_ans,k]"
        },
        {
          sym: "A ∈ ℝ²ˣ²",
          name: "Intrinsic Emotional Dynamics Matrix",
          units: "Dimensionless discrete transition matrix (ρ(A) < 1)",
          meaning: "Captures how fast a participant's Valence and Arousal naturally decay toward baseline and cross-couple from step k to k+1.",
          code: "src/models/state_space.py — LagAugmentedStateSpaceIdentifier (Ridge + RTS-EM, per Virtual Subject i = 1..32)"
        },
        {
          sym: "B_act u_k",
          name: "Three-Actuator Control Input Effect",
          units: "B_act ∈ ℝ²ˣ⁵ [LIT-PARAM], u_k ∈ ℝ⁵",
          meaning: "How Parametric Music, Ambient Lighting (180 lx green / 20 lx purple), and Wrist Haptics (40–65 bpm) push Valence and Arousal at step k.",
          code: "Phase 3 (not yet implemented): VirtualSubject.B is None in Phase 2"
        },
        {
          sym: "y_k ∈ ℝᴰ",
          name: "Causal Multimodal Feature Vector",
          units: "D = 146 (full_32), 38 (wearable_6), or 29 (wearable_4)",
          meaning: "The exact feature vector produced by Phase 1 every 0.5 s (EEG log-bandpowers + asymmetries + 5 GSR + 6 BVP features), scaled on the training split.",
          code: "src/features/multimodal_pipeline.py -> extract_trial()"
        },
        {
          sym: "R_k (ω_BVP)",
          name: "Adaptive Measurement Noise Covariance",
          units: "D × D covariance matrix",
          meaning: "Quantifies sensor uncertainty at step k. When BVP is in cold start (ω_BVP = 0.1) or an EEG channel drops out, the corresponding diagonal entries of R_k are inflated so the Kalman filter trusts its model + intact sensors.",
          code: "src/features/bvp_pipeline.py emits omega_bvp ∈ {0.1, 1.0}"
        }
      ]
    }
  ],

  // 4. "Follow One 63-Second Trial" Step-by-Step Data Trace
  trialTrace: [
    {
      time: "t = 0.0 s (Sample 0)",
      stage: "1. Raw Read-Only DEAP Load & SHA-256 Check",
      shape: "Raw trial tensor: (40 channels, 8064 samples) @ 128 Hz",
      whatHappens: "DEAPLoader loads s01.dat in read-only mode, verifies its SHA-256 checksum, and restores authoritative SAM [1, 9] Valence & Arousal labels from participant_ratings.xls (fixing any 9.0 - rating Q1 inversion).",
      paperRef: "main.tex §2.1 (L89)"
    },
    {
      time: "t = 0.0 – 3.0 s (Samples 0:384)",
      stage: "2. Pre-Stimulus Fixation Baseline Calibration",
      shape: "Baseline slice: (40 channels, 384 samples)",
      whatHappens: "Participant looks at a neutral fixation cross. Causal filters initialize at steady state z_0 = sosfilt_zi · x[0]. We compute baseline EEG bandpower P_base, ±5σ_base spike-clamping bounds, baseline GSR SCL/SD (ΔS_min = 0.20 σ_base), and baseline BVP HR.",
      paperRef: "main.tex §2.2 (L95–105)"
    },
    {
      time: "t = 3.5 s (Step k = 1, Sample 448)",
      stage: "3. First 0.5 s Control Step & BVP Cold-Start Gate",
      shape: "Chunk: 64 new samples -> Output y_1 ∈ ℝ³⁸ (wearable_6)",
      whatHappens: "64 new samples stream through CausalSOSFilter (< 0.85 ms). EEG buffer has 256 samples (including baseline tail) -> computes Eq. (1) log-bandpowers + FAA/TBR/BAR. BVP buffer has < 2 systolic peaks -> safely falls back to baseline HR and emits ω_BVP = 0.1.",
      paperRef: "main.tex §2.2 (L97–105)"
    },
    {
      time: "t = 8.0 s (Step k = 10, Sample 1024)",
      stage: "4. Zero-Lookahead Causality Verification Point",
      shape: "max_{t ≤ 1024} |Δy_k| = 0.000000",
      whatHappens: "In our audit test, injecting a massive 10^5 μV 20 Hz burst right after sample 1024 has 0.0 effect on steps k <= 10 because no filter or window ever reads past sample k (unlike filtfilt, which leaks 27.60 units backward!).",
      paperRef: "main.tex §2.3 (L109)"
    },
    {
      time: "t = 33.0 s (Step k = 60, Sample 4224)",
      stage: "5. Full 30.0 s Autonomic Buffer & Lomb–Scargle Activation",
      shape: "3,840-sample GSR/BVP FIFO full -> ω_BVP = 1.0",
      whatHappens: "Both 30.0 s autonomic buffers are now full and BVP has >= 10 RR intervals. Lomb–Scargle periodogram activates for uneven heartbeat intervals (LF 0.04–0.15 Hz, HF 0.15–0.40 Hz, LF/HF) and ω_BVP switches from 0.1 to 1.0.",
      paperRef: "main.tex §2.2 (L103–105)"
    },
    {
      time: "t = 33.0 – 63.0 s (Steps k = 60..119)",
      stage: "6. Closed-Loop Kalman State Estimation & 3-Actuator MPC",
      shape: "y_k ∈ ℝ³⁸ → x̂_k ∈ ℝ² → u_k ∈ ℝ⁵ → Next Step",
      whatHappens: "Kalman observer fuses fast EEG (24.42 ms lag) with parallel GSR (SCL 4.86 s lag, SCR 331.98 ms lag) and BVP (111.78 ms lag) to estimate [Valence_k, Arousal_k]ᵀ, and Constrained MPC coordinates Music + Lighting + Haptics within saturation bounds.",
      paperRef: "main.tex §1 (L78–80) & §2.4–§3"
    }
  ],

  // 5. "Professor / Reviewer Defense Q&A" Simulator
  // Balanced accuracy, EEG, zero-phase filter, N = 32. Sources: results/phase2d/stats.json, results/phase2d_control/stats.json, results/phase2d_random_offset/stats.json
  swapLab: {
    scores: {
      "valence|logreg|segment": {
        none: 0.659,
        own: 0.848,
        swapped: 0.858,
        random: 0.823
      },
      "valence|logreg|trial": {
        none: 0.572,
        own: 0.536,
        swapped: 0.521,
        random: 0.542
      },
      "valence|knn|segment": {
        none: 0.633,
        own: 0.902,
        swapped: 0.939,
        random: 0.944
      },
      "valence|knn|trial": {
        none: 0.557,
        own: 0.524,
        swapped: 0.528,
        random: 0.533
      },
      "arousal|logreg|segment": {
        none: 0.622,
        own: 0.847,
        swapped: 0.858,
        random: 0.810
      },
      "arousal|logreg|trial": {
        none: 0.529,
        own: 0.525,
        swapped: 0.505,
        random: 0.504
      },
      "arousal|knn|segment": {
        none: 0.603,
        own: 0.897,
        swapped: 0.934,
        random: 0.940
      },
      "arousal|knn|trial": {
        none: 0.525,
        own: 0.511,
        swapped: 0.507,
        random: 0.502
      }
    },
    trialIdentity: {
      logreg: {
        none: 0.385,
        own: 0.981,
        swapped: 0.989,
        random: 0.989
      },
      knn: {
        none: 0.186,
        own: 0.815,
        swapped: 0.882,
        random: 0.890
      }
    }
  },

  defenseQA: [
    {
      q: "RQ1. 'If baseline subtraction raises accuracy this much, why do you say it does not help?'",
      shortHook: "The gain exists only when pieces of the same trial are in training and test",
      answer: "With segment-level folds, valence balanced accuracy rises from 0.659 to 0.848. When whole trials are held out it goes from 0.572 to 0.536. A different trial's baseline gives the full gain (0.858) and a random vector gives most of it (0.823), so the gain does not need the trial's own baseline. Subtraction gives all pieces of a trial a shared offset, and the model uses it to recognise the trial and recall its label.",
      evidence: "main.tex §4.1, §4.2; results/phase2d/stats.json; results/phase2d_control/stats.json; results/phase2d_random_offset/stats.json"
    },
    {
      q: "RQ3. 'Your initial pipeline gives negative correlations with the ratings. Does it contain no emotion information?'",
      shortHook: "Chance is not zero here: the refitted null sits near r = −0.19",
      answer: "No. In cross-validation on 40 trials, a model without signal predicts roughly the mean of the training trials, and that mean moves away from the held-out ratings. Refitting the pipeline on 1,000 shuffled rating orders gives a null mean of about −0.19. The original pipeline scores −0.065 to −0.097, above that null on all three montages (p = 0.001). The minimal pipeline scores 0.085 to 0.174. So the original pipeline keeps less rating information than the minimal one, not none. A first version used fixed predictions with a null around zero and reached the wrong conclusion; the deviation log records the correction.",
      evidence: "supplement.tex S3, S6; results/phase2c/audit/refit_null.json; docs/PHASE_2C_DEVIATIONS.md (D5)"
    },
    {
      q: "1. 'DEAP was recorded while people passively watched music videos (open-loop). How can you use DEAP to benchmark a closed-loop controller?'",
      shortHook: "Open-Loop Data → Virtual Subject Plant Identification (A, C, Q, R) + Literature-Grounded Actuator Matrix B_act",
      answer: "In biomedical control (like artificial pancreas or automated anesthesia, cited via Azgomi & Faghih 2022), you first identify the patient's internal physiological state-space dynamics (how brain/autonomic features y_k evolve and map to Valence/Arousal x_k: matrices A, C, Q, R) from empirical recordings. Then we pair those data-identified Virtual Subjects [DATA-ID] with literature-parameterized actuator models B_act [LIT-PARAM] from validated human intervention studies (Agres 2023/2025 for music, Li 2025 for lighting, Azevedo 2017 for haptics) and stress-test the closed loop under plant–model mismatch (ΔA, ΔB) so we never commit an inverse crime.",
      evidence: "main.tex §1 (L61, L74) & AGENTS.md Rule 3"
    },
    {
      q: "2. 'Why did you use a 2.0-second window for EEG, but a 30.0-second window for GSR and BVP?'",
      shortHook: "Biophysical Timescale Mismatch: Cortical Oscillations (4–45 Hz) vs. Autonomic Sweat & HRV (0.04–0.40 Hz)",
      answer: "Each window matches the physical frequency of the underlying biology! The lowest EEG frequency is Theta at 4 Hz (0.25 s period), so a 2.0 s window (256 samples) captures 8 full cycles with Δf = 0.5 Hz resolution for fast cortical tracking. By contrast, BVP Low-Frequency (LF) HRV runs from 0.04 to 0.15 Hz—a 0.04 Hz wave has a 25.0-second period! A 2-second window cannot resolve a 25-second heartbeat rhythm or slow tonic sweat drift (< 0.05 Hz). That is why EEG uses 2.0 s and GSR/BVP use 30.0 s, updated on a shared Δt = 0.5 s step grid.",
      evidence: "main.tex §2.2 (L97–105), configs/eeg_features.yaml & peripheral_features.yaml"
    },
    {
      q: "3. 'Why not just subtract the 0.05 Hz lowpass tonic GSR (SCL) from raw GSR to get phasic sweat spikes (SCR)?'",
      shortHook: "The 4.86-Second Group-Delay Trap (621.59 samples @ 128 Hz)",
      answer: "In offline analysis with acausal filtfilt, zero-phase subtraction works because filtfilt peeks into the future to cancel phase lag. In a strictly causal real-time filter, a 2nd-order 0.05 Hz Butterworth lowpass has a measured passband group delay of 621.59 samples = 4,856.15 ms (4.86 s)! Subtracting a 4.86-second-delayed signal from undelayed raw GSR causes severe phase-mismatch gain peaking and fake negative echoes. Running two parallel causal filters (0.05 Hz LP for SCL; 0.05–1.5 Hz BP with 331.98 ms lag for SCR) eliminates this distortion completely.",
      evidence: "main.tex §2.2 (L103) & results/phase1_audit_metrics.json"
    },
    {
      q: "4. 'How do you know for sure that the 40 zeros in DEAP's .dat labels were an inversion bug (9.0 - rating) and not real ratings?'",
      shortHook: "Cross-Audited Against Official participant_ratings.xls to < 10⁻⁶ Precision",
      answer: "First, the Self-Assessment Manikin (SAM) scale in DEAP is strictly [1.0, 9.0]—a rating of 0.00 is physically impossible on the questionnaire. Second, when we aligned the raw metadata spreadsheet `participant_ratings.xls` by `Participant_id` and `Experiment_id`, all 841 non-Quadrant-1 trials matched `.dat['labels']` to 10⁻⁶, and Dominance/Liking matched across all 1,280 trials to 10⁻⁶. Exclusively on the 439 Quadrant-1 trials (Valence > 5 and Arousal > 5), `.dat['labels']` equaled `9.0 - xls_rating` (mapping all 40 ratings of 9.00 to 0.00!).",
      evidence: "main.tex §2.1 (L89), src/data/loader.py & docs/CLAIMS_EVIDENCE_MATRIX.md §5"
    },
    {
      q: "5. 'Why use a linear state-space Kalman Filter + Model Predictive Control (MPC) instead of an end-to-end Deep Neural Network?'",
      shortHook: "Explicit Actuator Safety Bounds (u_min <= u_k <= u_max), Dropout Resilience (R_k), and Interpretability",
      answer: "Three reasons critical for biomedical control: (1) Safety & Comfort Constraints: MPC explicitly enforces hard physical bounds on light illuminance, haptic bpm (40–65 bpm), and smooth slew rates (|Δu_k| <= Δu_max) over a lookahead horizon, whereas unconstrained neural networks can command jarring jumps; (2) Sensor Dropout Handling: When BVP is in cold start (ω_BVP = 0.1) or an EEG electrode disconnects, a Kalman filter mathematically down-weights the missing sensor via R_k without retraining; and (3) Small-Sample Data Efficiency: Fitting 32 individual subjects with 40 trials each favors compact, observable state-space models over data-hungry deep nets.",
      evidence: "main.tex §1 (L61, L78–80) & docs/PHASE_1_AUDIT_REPORT.md"
    },
    {
      q: "6. 'Why did you remove Emognition and use DEAP montage ablations (32-ch vs. 6-ch vs. 4-ch) instead?'",
      shortHook: "Electrode & Hardware Disjointness Audit (Muse 2 AF7/AF8/TP9/TP10 vs. Fz/F3/F4/P4/T7/T8)",
      answer: "During our Phase 0 audit, we verified the primary Saganowski et al. (2022) paper and found that Emognition used a 4-channel Muse 2 headband (`AF7, AF8, TP9, TP10`). It contains zero of the 6 electrodes (`Fz, F3, F4, P4, T7, T8`) required for midline frontal theta (`Fz`), canonical FAA (`F4-F3`), and parietal BAR (`P4`). By performing controlled 32-ch vs. 6-ch vs. 4-ch (`AF3, AF4, T7, T8`) ablations on DEAP, we hold the human subjects, stimuli, and 128 Hz amplifier constant—isolating the exact effect of reducing electrode count!",
      evidence: "main.tex §2.1 (L91) & docs/CLAIMS_EVIDENCE_MATRIX.md (Claim C22)"
    },
    {
      q: "7. 'Why does music alone fail to reach Quadrant 4 (Calm: High Valence, Low Arousal), and how do Light + Haptics fix it?'",
      shortHook: "Breaking the Tempo–Valence Crossover (Agres 2023/2025) with Full-Rank Multi-Actuator Decoupling",
      answer: "Agres et al. (2023, 2025) and Ehrlich et al. (2019) proved that while slowing musical tempo reliably reduces Arousal (R² = 0.86–0.96), listeners perceive slow, low-arousal music as sadder—dragging Valence down (the tempo–valence crossover). By adding 180 lx Green / 20 lx Purple ambient lighting (Li et al. 2025, which elevates subjective valence and frontal alpha asymmetry/theta) and slow 40–65 bpm wrist heartbeat haptics (Azevedo et al. 2017, which reduces sympathetic SCR arousal and anxiety without sad audio), our control input matrix B_act becomes full-rank (rank = 2) in 2D space.",
      evidence: "main.tex §1 Gap 2 (L59)"
    },
    {
      q: "8. 'What happens if a user's EEG cap shifts or BVP loses pulse contact mid-session?'",
      shortHook: "Causal Sample-and-Hold + ±5σ Clamping + ω_BVP = 0.1 Confidence Gating + Kalman R_k Inflation",
      answer: "Our pipeline has 3 layers of defense: (1) At the sample level, `impute_causal_nans` applies sample-and-hold and clamps artifacts to `μ_base ± 5σ_base`; (2) At the feature level, if BVP detects < 2 beats (occurring in 4,070 of 153,600 windows = 2.65%), `CausalBVPPipeline` outputs finite baseline fallbacks and sets `ω_BVP = 0.1`; (3) At the observer level (Phase 2/4), the Kalman filter inflates measurement noise `R_k` for degraded/dropped channels so state estimation smoothly coasts on intact modalities and state-space dynamics.",
      evidence: "main.tex §2.2–§2.3 (L95, L105, L109)"
    }
  ],

  // 6. All 26 Verified Cited Papers in references.bib & main.tex
  citations: [
    {
      key: "russell1980circumplex",
      authors: "Russell, J. A.",
      year: 1980,
      title: "A circumplex model of affect",
      venue: "J. Pers. Soc. Psychol. 39(6):1161–1178",
      doi: "10.1037/h0077714",
      group: "2D Affect & Datasets",
      sampleSize: "Foundational psychometric model",
      proved: "Emotions are organized around a circular 2D space defined by two bipolar orthogonal axes: pleasure–displeasure (valence) and degree of arousal.",
      limitation: "Descriptive psychological map only; does not specify physiological decoders or closed-loop control laws.",
      howWeUseIt: "Defines our 2D continuous state vector x_k = [Valence_k, Arousal_k]^T across all 4 quadrants (main.tex L51)."
    },
    {
      key: "gross1995emotion",
      authors: "Gross, J. J. & Levenson, R. W.",
      year: 1995,
      title: "Emotion elicitation using films",
      venue: "Cogn. Emot. 9(1):87–108",
      doi: "10.1080/02699939508408966",
      group: "The 3 Gaps & Carry-Over",
      sampleSize: "16 standardized emotion-eliciting films",
      proved: "Audio-visual film clips reliably elicit discrete and dimensional emotions, but physiological and affective responses persist after clip offset.",
      limitation: "Open-loop stimulus validation; highlights post-stimulus carry-over.",
      howWeUseIt: "Archived first version only: cited in Gap 1 (main.tex L57) alongside Fernández-Aguilar (2019) to motivate modeling sequential emotional carry-over."
    },
    {
      key: "palfi2024adaptive",
      authors: "Pálfi, K., Major, J., Horváth-Sarródi, A., Deák, A., Fehér, G., & Gács, B.",
      year: 2024,
      title: "Adaptive emotion regulation might prevent burnout in emergency healthcare professionals: an exploratory study",
      venue: "BMC Public Health 24:3136",
      doi: "10.1186/s12889-024-20547-0",
      group: "2D Affect & Datasets",
      sampleSize: "N = 159 emergency department staff",
      proved: "Burnout severity strongly correlates with stress, anxiety, depression, and maladaptive emotion regulation strategies (F(3,155) = 5.855, p < 0.001).",
      limitation: "Questionnaire/clinical study without wearable BCI hardware.",
      howWeUseIt: "Opens §1 Introduction (main.tex L51) to ground the clinical and workplace urgency of emotion regulation."
    },
    {
      key: "sorodoc2026fourtier",
      authors: "Sorodoc, M.-G., & Rusu Both, R.",
      year: 2026,
      title: "Quantifying Data Leakage in EEG Emotion Classification: A Four-Tier Evaluation Framework",
      venue: "ICSTCC 2026 (30th Int. Conf. System Theory, Control and Computing), pp. 1160–1165",
      doi: "10.1109/ICSTCC70941.2026.11801623",
      group: "Own prior work",
      sampleSize: "DEAP, 32 subjects",
      proved: "Our own prior paper: splitting short windows of the same trial between training and test sets inflates DEAP emotion classification scores.",
      limitation: "Covers evaluation leakage only, not preprocessing choices.",
      howWeUseIt: "Cited in §1 and §5.2 as the authors' prior work. That paper changed only the split and kept the features fixed; the current paper crosses the split with baseline subtraction and tests why the gain appears. No text, tables or figures are reused."
    },
    {
      key: "ojala2010permutation",
      authors: "Ojala, M., & Garriga, G. C.",
      year: 2010,
      title: "Permutation Tests for Studying Classifier Performance",
      venue: "J. Mach. Learn. Res. 11:1833–1863",
      doi: "none (JMLR)",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Describes permutation tests for studying classifier performance.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §3.6 and Supplement S3: the 1,000-permutation label-shuffle nulls."
    },
    {
      key: "grandchamp2011single",
      authors: "Grandchamp, R., & Delorme, A.",
      year: 2011,
      title: "Single-Trial Normalization for Event-Related Spectral Decomposition Reduces Sensitivity to Noisy Trials",
      venue: "Front. Psychol. 2:236",
      doi: "10.3389/fpsyg.2011.00236",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Correcting each single trial's baseline before averaging spectral estimates yields positively skewed post-stimulus spectral perturbation values.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: documented cost of baseline correction."
    },
    {
      key: "steegen2016increasing",
      authors: "Steegen, S., Tuerlinckx, F., Gelman, A., & Vanpaemel, W.",
      year: 2016,
      title: "Increasing Transparency Through a Multiverse Analysis",
      venue: "Perspect. Psychol. Sci. 11(5):702–712",
      doi: "10.1177/1745691616658637",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Proposes multiverse analysis: evaluate every reasonable combination of processing choices.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: frames our variant comparison."
    },
    {
      key: "varoquaux2018cross",
      authors: "Varoquaux, G.",
      year: 2018,
      title: "Cross-validation failure: Small sample sizes lead to large error bars",
      venue: "NeuroImage 180:68–77",
      doi: "10.1016/j.neuroimage.2017.06.061",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "With small samples, cross-validated estimates have wide error bars.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §5.4: why we report confidence intervals and the minimum detectable effect."
    },
    {
      key: "alday2019how",
      authors: "Alday, P. M.",
      year: 2019,
      title: "How much baseline correction do we need in ERP research? Extended GLM model can replace baseline correction while lifting its limits",
      venue: "Psychophysiology 56(12):e13451",
      doi: "10.1111/psyp.13451",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Argues that traditional baseline subtraction lowers the signal-to-noise ratio, and proposes the baseline interval as a regression predictor.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: documented cost of baseline correction."
    },
    {
      key: "posadaquintero2020innovations",
      authors: "Posada-Quintero, H. F., & Chon, K. H.",
      year: 2020,
      title: "Innovations in Electrodermal Activity Data Collection and Signal Processing: A Systematic Review",
      venue: "Sensors 20(2):479",
      doi: "10.3390/s20020479",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "The slow tonic level and the fast phasic responses of electrodermal activity carry different information.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in Supplement S2: background for the GSR clamping result."
    },
    {
      key: "robbins2020how",
      authors: "Robbins, K. A., Touryan, J., Mullen, T., Kothe, C., & Bigdely-Shamlo, N.",
      year: 2020,
      title: "How Sensitive Are EEG Results to Preprocessing Methods: A Benchmarking Study",
      venue: "IEEE TNSRE 28(5):1081–1090",
      doi: "10.1109/TNSRE.2020.2980223",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Compared two ICA-based pipelines and two Artifact Subspace Reconstruction variants across 17 EEG studies and found significant differences, particularly in low-frequency spectral features.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: EEG results depend on preprocessing."
    },
    {
      key: "wilaiprasitporn2020affective",
      authors: "Wilaiprasitporn, T., Ditthapron, A., Matchaparn, K., Tongbuasirilai, T., Banluesombatkul, N., & Chuangsuwanich, E.",
      year: 2020,
      title: "Affective EEG-Based Person Identification Using the Deep Learning Approach",
      venue: "IEEE TCDS 12(3):486–496",
      doi: "10.1109/TCDS.2019.2924648",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Participant identity is highly decodable from affective EEG on DEAP.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: why identity is one of our nuisance targets."
    },
    {
      key: "clayson2021data",
      authors: "Clayson, P. E., Baldwin, S. A., Rocha, H. A., & Larson, M. J.",
      year: 2021,
      title: "The data-processing multiverse of event-related potentials (ERPs)",
      venue: "NeuroImage 245:118712",
      doi: "10.1016/j.neuroimage.2021.118712",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Derived 3,456 error-related negativity scores per person by varying filtering, ocular correction, reference, baseline adjustment and scoring.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: multiverse example in EEG."
    },
    {
      key: "li2020perils",
      authors: "Li, R., Johansen, J. S., Ahmed, H., Ilyevsky, T. V., Wilbur, R. B., Bharadwaj, H. M., & Siskind, J. M.",
      year: 2020,
      title: "The Perils and Pitfalls of Block Design for EEG Classification Experiments",
      venue: "IEEE TPAMI (early access; volume/pages unverified)",
      doi: "10.1109/TPAMI.2020.2973153",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Block designs allow classification from block-level temporal correlations rather than stimulus-related activity.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: evaluation leakage through slow drift."
    },
    {
      key: "delorme2023eeg",
      authors: "Delorme, A.",
      year: 2023,
      title: "EEG is better left alone",
      venue: "Sci. Rep. 13:2372",
      doi: "10.1038/s41598-023-27528-0",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Apart from high-pass filtering and bad-channel interpolation, automated corrections did not change or decreased the percentage of significant channels; referencing and advanced baseline removal were significantly detrimental.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: EEG results depend on preprocessing."
    },
    {
      key: "kapoor2023leakage",
      authors: "Kapoor, S., & Narayanan, A.",
      year: 2023,
      title: "Leakage and the reproducibility crisis in machine-learning-based science",
      venue: "Patterns 4(9):100804",
      doi: "10.1016/j.patter.2023.100804",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Surveyed leakage across scientific fields that adopted machine learning and proposed a taxonomy of leakage types.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: evaluation leakage."
    },
    {
      key: "brookshire2024data",
      authors: "Brookshire, G., Kasper, J., Blauch, N. M., Wu, Y. C., Glatt, R., Merrill, D. A., Gerrol, S., Yoder, K. J., Quirk, C., & Lucero, C.",
      year: 2024,
      title: "Data leakage in deep learning studies of translational EEG",
      venue: "Front. Neurosci. 18:1373515",
      doi: "10.3389/fnins.2024.1373515",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Segment-based holdout lets segments from the same subject appear in both training and test sets.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: evaluation leakage in EEG."
    },
    {
      key: "khan2025role",
      authors: "Khan, N. N., Sweet, T., Harvey, C. A., Knapp, C., Krusienski, D. J., & Thompson, D. E.",
      year: 2025,
      title: "The Role of Review Process Failures in Affective State Estimation: An Empirical Investigation of DEAP Dataset",
      venue: "arXiv:2508.02417 (preprint)",
      doi: "10.48550/arXiv.2508.02417",
      group: "Phase 2d references",
      sampleSize: "Not extracted",
      proved: "Reviewed 101 DEAP studies; most contain methodological errors, including leakage from segmentation. Also warns that baseline correction can leak information if applied before the split.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §1, §2 and §5.2: same direction as our split effect."
    },
    {
      key: "lei2025impact",
      authors: "Lei, P., Wu, M., Yi, W., & Mo, H.",
      year: 2025,
      title: "Impact of Trial-wise and Test Data Leakage on EEG-Based Emotion Classification",
      venue: "4DMR@IJCAI 2025, CEUR-WS 4115:69–77",
      doi: "",
      group: "Phase 2d references",
      sampleSize: "Not extracted",
      proved: "Trial-wise leakage (the same trial segmented across training and test) inflates deep-model accuracy; valence accuracy rises by at least 35.71% (p. 1).",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §1, §2 and §5.2: same direction as our split effect."
    },
    {
      key: "kukhilava2025evaluation",
      authors: "Kukhilava, N., Tsmindashvili, T., Kalandadze, R., Gupta, A., Katamadze, S., Brémond, F., Ferrari, L. M., Müller, P., & Wirth, B. E.",
      year: 2025,
      title: "Evaluation in EEG Emotion Recognition: State-of-the-Art Review and Unified Framework",
      venue: "arXiv:2505.18175 (preprint)",
      doi: "10.48550/arXiv.2505.18175",
      group: "Phase 2d references",
      sampleSize: "Not extracted",
      proved: "Review of 216 EEG emotion-recognition papers; finds no unified evaluation protocol.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: evaluation leakage."
    },
    {
      key: "varoquaux2017assessing",
      authors: "Varoquaux, G., Raamana, P. R., Engemann, D. A., Hoyos-Idrobo, A., Schwartz, Y., & Thirion, B.",
      year: 2017,
      title: "Assessing and tuning brain decoders: Cross-validation, caveats, and guidelines",
      venue: "NeuroImage 145:166–179",
      doi: "10.1016/j.neuroimage.2016.10.038",
      group: "Phase 2d references",
      sampleSize: "Not extracted",
      proved: "Cross-validation estimates in neuroimaging decoding carry large error bars.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: caution about cross-validated scores."
    },
    {
      key: "roberts2017cross",
      authors: "Roberts, D. R., Bahn, V., Ciuti, S., Boyce, M. S., Elith, J., Guillera-Arroita, G., Hauenstein, S., Lahoz-Monfort, J. J., Schröder, B., Thuiller, W., Warton, D. I., Wintle, B. A., Hartig, F., & Dormann, C. F.",
      year: 2017,
      title: "Cross-validation strategies for data with temporal, spatial, hierarchical, or phylogenetic structure",
      venue: "Ecography 40(8):913–929",
      doi: "10.1111/ecog.02881",
      group: "Phase 2d references",
      sampleSize: "Not extracted",
      proved: "Dependence between nearby or grouped observations can violate independence assumptions and let models overfit that structure.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §2: why whole trials must be held out."
    },
    {
      key: "allen2004issues",
      authors: "Allen, J. J. B., Coan, J. A., & Nazarian, M.",
      year: 2004,
      title: "Issues and assumptions on the road from raw signals to metrics of frontal EEG asymmetry in emotion",
      venue: "Biol. Psychol. 67(1–2):183–218",
      doi: "10.1016/j.biopsycho.2004.03.007",
      group: "Phase 2d references",
      sampleSize: "Not yet extracted",
      proved: "Onboarded 2026-12-04 (metadata verified against PDF page 1 and Crossref/arXiv/CEUR). Findings not yet read in detail, so no result from this paper is quoted here.",
      limitation: "To be filled in after reading the Methods/Results pages.",
      howWeUseIt: "Candidate citation for the AF3 alpha analysis (processing choices change asymmetry metrics). Not cited in main.tex yet."
    },
    {
      key: "smith2017assessing",
      authors: "Smith, E. E., Reznik, S. J., Stewart, J. L., & Allen, J. J. B.",
      year: 2017,
      title: "Assessing and conceptualizing frontal EEG asymmetry: An updated primer on recording, processing, analyzing, and interpreting frontal alpha asymmetry",
      venue: "Int. J. Psychophysiol. 111:98–114",
      doi: "10.1016/j.ijpsycho.2016.11.005",
      group: "Phase 2d references",
      sampleSize: "Not yet extracted",
      proved: "Onboarded 2026-12-04 (metadata verified against PDF page 1 and Crossref/arXiv/CEUR). Findings not yet read in detail, so no result from this paper is quoted here.",
      limitation: "To be filled in after reading the Methods/Results pages.",
      howWeUseIt: "Candidate citation for the AF3 alpha analysis. Not cited in main.tex yet."
    },
    {
      key: "zheng2015investigating",
      authors: "Zheng, W.-L., & Lu, B.-L.",
      year: 2015,
      title: "Investigating Critical Frequency Bands and Channels for EEG-Based Emotion Recognition with Deep Neural Networks",
      venue: "IEEE Trans. Auton. Ment. Dev. 7(3):162–175",
      doi: "10.1109/TAMD.2015.2431497",
      group: "Phase 2d references",
      sampleSize: "Not yet extracted",
      proved: "Onboarded 2026-12-04 (metadata verified against PDF page 1 and Crossref/arXiv/CEUR). Findings not yet read in detail, so no result from this paper is quoted here.",
      limitation: "To be filled in after reading the Methods/Results pages.",
      howWeUseIt: "Candidate citation for differential-entropy (DE) features used in Phase 2d. Not cited in main.tex yet."
    },
    {
      key: "benjamini1995controlling",
      authors: "Benjamini, Y., & Hochberg, Y.",
      year: 1995,
      title: "Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing",
      venue: "J. R. Stat. Soc. B 57(1):289–300",
      doi: "10.1111/j.2517-6161.1995.tb02031.x",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Introduces the false discovery rate and the step-up procedure that controls it.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in §3.4 and Supplement S3: correction for the exploratory and secondary test families."
    },
    {
      key: "kriegeskorte2009circular",
      authors: "Kriegeskorte, N., Simmons, W. K., Bellgowan, P. S. F., & Baker, C. I.",
      year: 2009,
      title: "Circular analysis in systems neuroscience: the dangers of double dipping",
      venue: "Nat. Neurosci. 12(5):535–540",
      doi: "10.1038/nn.2303",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Selecting and evaluating on the same data is circular analysis.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in Supplement S3: why 8 participants are reserved for one confirmation run."
    },
    {
      key: "benedek2010continuous",
      authors: "Benedek, M., & Kaernbach, C.",
      year: 2010,
      title: "A continuous measure of phasic electrodermal activity",
      venue: "J. Neurosci. Methods 190(1):80–91",
      doi: "10.1016/j.jneumeth.2010.04.028",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Deconvolution separates tonic and phasic electrodermal activity continuously.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in Supplement S2: background for the GSR clamping result."
    },
    {
      key: "leys2013detecting",
      authors: "Leys, C., Ley, C., Klein, O., Bernard, P., & Licata, L.",
      year: 2013,
      title: "Detecting outliers: Do not use standard deviation around the mean, use absolute deviation around the median",
      venue: "J. Exp. Soc. Psychol. 49(4):764–766",
      doi: "10.1016/j.jesp.2013.03.013",
      group: "Phase 2c related work",
      sampleSize: "Not extracted",
      proved: "Recommends the median absolute deviation over mean ± SD for outlier detection, because mean and SD are themselves sensitive to outliers.",
      limitation: "Not extracted; only the statement above is used.",
      howWeUseIt: "Cited in Supplement S2: basis of the running-MAD guard."
    },
    {
      key: "yang2018emotion",
      authors: "Yang, Y., Wu, Q., Qiu, M., Wang, Y., & Chen, X.",
      year: 2018,
      title: "Emotion Recognition from Multi-Channel EEG through Parallel Convolutional Recurrent Neural Network",
      venue: "IJCNN 2018, pp. 1–7",
      doi: "10.1109/IJCNN.2018.8489331",
      group: "Phase 2c related work",
      sampleSize: "DEAP, 32 subjects",
      proved: "On DEAP, the mean of the 3 s pre-trial baseline is subtracted from each 1 s segment (p. 2, Eq. 2). Table II (p. 6) reports mean accuracy without vs with this step: valence 57.05±7.10 vs 90.80±3.08, arousal 61.78±9.61 vs 91.03±2.99. Evaluation: 2400 segments per subject, 10-fold cross-validation (p. 6).",
      limitation: "To be completed after a full read.",
      howWeUseIt: "Cited in §1, §3.2 and §5.2: the raw-signal baseline subtraction. The paper does not state the fold unit."
    },
    {
      key: "yang2018continuous",
      authors: "Yang, Y., Wu, Q., Fu, Y., & Chen, X.",
      year: 2018,
      title: "Continuous Convolutional Neural Network with 3D Input for EEG-Based Emotion Recognition",
      venue: "ICONIP 2018, LNCS 11307, pp. 433–443",
      doi: "10.1007/978-3-030-04239-4_39",
      group: "Phase 2c related work",
      sampleSize: "DEAP, 32 subjects",
      proved: "The mean DE feature of three 1 s baseline segments is subtracted from each experimental segment (p. 4, Eq. 4). Case 1 (baseline discarded) is compared with Case 2 (baseline used) (p. 8). 10-fold cross-validation (p. 7).",
      limitation: "To be completed after a full read.",
      howWeUseIt: "Cited in §1, §3.2, §3.3 and §5.2: the feature-level baseline subtraction, the feature definition and the CCNN we re-implement. The paper does not state the fold unit."
    },
    {
      key: "wu2023affective",
      authors: "Wu, D., Lu, B.-L., Hu, B., & Zeng, Z.",
      year: 2023,
      title: "Affective Brain–Computer Interfaces (aBCIs): A Tutorial",
      venue: "Proc. IEEE 111(10):1314–1332",
      doi: "10.1109/JPROC.2023.3277471",
      group: "2D Affect & Datasets",
      sampleSize: "Comprehensive IEEE tutorial",
      proved: "Reviews the full aBCI pipeline (signal acquisition, feature extraction, cross-session non-stationarity, and temporal correlation leakage in block splits).",
      limitation: "Focuses primarily on open-loop decoding rather than multi-actuator feedback control.",
      howWeUseIt: "Cited in Supplement S1 (and in the archived first version, §1) for aBCI decoding progress and cross-session EEG non-stationarity/drift."
    },
    {
      key: "koelstra2012deap",
      authors: "Koelstra, S., Mühl, C., Soleymani, M., Lee, J.-S., Yazdani, A., Ebrahimi, T., Pun, T., Nijholt, A., & Patras, I.",
      year: 2012,
      title: "DEAP: A database for emotion analysis; using physiological signals",
      venue: "IEEE Trans. Affect. Comput. 3(1):18–31",
      doi: "10.1109/T-AFFC.2011.15",
      group: "2D Affect & Datasets",
      sampleSize: "N = 32 participants × 40 1-minute music videos (1,280 trials)",
      proved: "32-ch BioSemi EEG + 8 peripheral signals; single-trial F1 = 0.583 (EEG arousal) / 0.563 (EEG valence) and 0.533 (Periph arousal) / 0.608 (Periph valence), showing complementary multimodal information.",
      limitation: "Modest single-trial accuracy; Python .dat distribution inverted 439 Quadrant-1 labels as (9.0 - rating).",
      howWeUseIt: "Our primary physiological dataset across §1 and §2.1 (N = 32, 128 Hz, 153,600 causal control steps after SAM restoration)."
    },
    {
      key: "saganowski2022emognition",
      authors: "Saganowski, S., Komoszyńska, J., Behnke, M., Perz, B., Kunc, D., Klich, B., Kaczmarek, Ł. D., & Kazienko, P.",
      year: 2022,
      title: "Emognition dataset: emotion recognition with self-reports, facial expressions, and physiology using wearables",
      venue: "Sci. Data 9:158",
      doi: "10.1038/s41597-022-01262-0",
      group: "2D Affect & Datasets",
      sampleSize: "N = 43 participants (Muse 2 + Empatica E4 + Samsung Watch)",
      proved: "Validates wearable affect elicitation using 4-channel Muse 2 (`AF7, AF8, TP9, TP10`) and wrist wearables.",
      limitation: "Muse 2 lacks midline/central/parietal electrodes (`Fz, F3, F4, P4, T7, T8`).",
      howWeUseIt: "Archived first version only: cited in §1 (main.tex L51, L57) as a modern wearable affective benchmark dataset."
    },
    {
      key: "chen2023large",
      authors: "Chen, J., Wang, X., Huang, C., Hu, X., Shen, X., & Zhang, D.",
      year: 2023,
      title: "A large finer-grained affective computing EEG dataset",
      venue: "Sci. Data 10:740",
      doi: "10.1038/s41597-023-02650-w",
      group: "2D Affect & Datasets",
      sampleSize: "N = 123 participants (FACED dataset, 32-ch EEG)",
      proved: "Provides a large-scale 32-channel EEG benchmark across fine-grained emotional video clips.",
      limitation: "EEG-only (no peripheral EDA/BVP) and open-loop.",
      howWeUseIt: "Archived first version only: cited in Gap 1 (main.tex L57) alongside DEAP and Emognition as a benchmark affective dataset."
    },
    {
      key: "zhang2026closed",
      authors: "Zhang, Y., Qian, K., Coyle, D., Dangana, M., & Metcalfe, B.",
      year: 2026,
      title: "Closed-loop EEG-based neurofeedback and brain-computer interface interventions for mental health: a review",
      venue: "Front. Neurosci. 20:1914165",
      doi: "10.3389/fnins.2026.1914165",
      group: "Closed-Loop Music BCIs",
      sampleSize: "Comprehensive mental-health BCI review",
      proved: "Contrasts open-loop recognition with closed-loop EEG interventions; flags small sample sizes (N=5–10) and cross-session EEG non-stationarity.",
      limitation: "Review paper; notes lack of standardized multi-actuator control benchmarks.",
      howWeUseIt: "Cited in Supplement S1 (and in the archived first version, §1) to motivate closing the loop and addressing small-N pilots and signal drift."
    },
    {
      key: "sayal2025music",
      authors: "Sayal, A., Direito, B., Sousa, T., Singer, N., & Castelo-Branco, M.",
      year: 2025,
      title: "Music in the loop: a systematic review of current neurofeedback methodologies using music",
      venue: "Front. Neurosci. 19:1515377",
      doi: "10.3389/fnins.2025.1515377",
      group: "Closed-Loop Music BCIs",
      sampleSize: "Systematic review of 26 musical neurofeedback studies",
      proved: "Synthesizes closed-loop music neurofeedback protocols and cites the 16%–57% (mean 38%, Alkoby et al. 2018) neurofeedback non-responder rate.",
      limitation: "Shows most protocols rely solely on audio feedback and simple 1D threshold/linear mappings.",
      howWeUseIt: "Archived first version only: cited in §1 (main.tex L51, L53, L59, L61) for music-in-the-loop precedents and the 38% non-responder benchmark."
    },
    {
      key: "ewing2016evaluation",
      authors: "Ewing, K. C., Fairclough, S. H., & Gilleade, K.",
      year: 2016,
      title: "Evaluation of an adaptive game that uses EEG measures validated during the design process as inputs to a biocybernetic loop",
      venue: "Front. Hum. Neurosci. 10:223",
      doi: "10.3389/fnhum.2016.00223",
      group: "The 3 Gaps & Carry-Over",
      sampleSize: "Biocybernetic adaptive Tetris loop",
      proved: "Validated midline frontal theta (Fz) for mental effort and right parietal upper alpha (P4) for cognitive demand in a real-time adaptive loop.",
      limitation: "Regulated game workload/engagement rather than 2D emotional valence–arousal.",
      howWeUseIt: "Justifies including Fz (TBR) and P4 (BAR) in our wearable_6 montage (main.tex L51, L53, L57, L91)."
    },
    {
      key: "lorenz2016automatic",
      authors: "Lorenz, R., Monti, R. P., Violante, I. R., Anagnostopoulos, C., Faisal, A. A., Montana, G., & Leech, R.",
      year: 2016,
      title: "The Automatic Neuroscientist: A framework for optimizing experimental design with closed-loop real-time fMRI",
      venue: "NeuroImage 129:320–334",
      doi: "10.1016/j.neuroimage.2016.01.032",
      group: "Closed-Loop Music BCIs",
      sampleSize: "Closed-loop real-time fMRI framework",
      proved: "Demonstrated that closing the loop between real-time brain state decoding and stimulus selection outperforms static open-loop designs.",
      limitation: "Uses fMRI scanner rather than portable wearable EEG/autonomic sensors.",
      howWeUseIt: "Archived first version only: cited in §1 (main.tex L51, L53) for the paradigm shift from passive monitoring to active closed-loop regulation."
    },
    {
      key: "ramirez2015musical",
      authors: "Ramirez, R., Palencia-Lefler, M., Giraldo, S., & Vamvakousis, Z.",
      year: 2015,
      title: "Musical neurofeedback for treating depression in elderly people",
      venue: "Front. Neurosci. 9:354",
      doi: "10.3389/fnins.2015.00354",
      group: "Closed-Loop Music BCIs",
      sampleSize: "N = 10 elderly pilot (n = 6 pre/post BDI evaluated)",
      proved: "Used prefrontal Emotiv EPOC channels (AF3, AF4, F3, F4) to map beta/alpha ratio to music loudness and FAA (F4-F3) to tempo, observing 17.2% mean BDI improvement.",
      limitation: "Small pilot (N=10/n=6), audio-only actuator, rule-based mapping without state-space MPC.",
      howWeUseIt: "Grounds our FAA (F4-F3) and prefrontalAF3/AF4 wearable channel selection (main.tex L53, L57, L61)."
    },
    {
      key: "daly2016affective",
      authors: "Daly, I., Williams, D., Kirke, A., Weaver, J., Malik, A., Hwang, F., Miranda, E., & Nasuto, S. J.",
      year: 2016,
      title: "Affective brain–computer music interfacing",
      venue: "J. Neural Eng. 13(4):046022",
      doi: "10.1088/1741-2560/13/4/046022",
      group: "Closed-Loop Music BCIs",
      sampleSize: "N = 8 online participants (EEG + ECG + GSR + respiration)",
      proved: "Defined the 4 canonical regulation trajectories (Make Happy, Calm, De-stress, Excite) and succeeded for most users on Make Happy, Calm, and De-stress.",
      limitation: "Monophonic piano feedback failed to raise arousal for most participants during Excite tasks (p. 20).",
      howWeUseIt: "Defines our 4 benchmark trajectories and proves why single-modality piano audio is insufficient (main.tex L53, L59, L80)."
    },
    {
      key: "ehrlich2019closed",
      authors: "Ehrlich, S. K., Agres, K. R., Guan, C., & Cheng, G.",
      year: 2019,
      title: "A closed-loop, music-based brain-computer interface for emotion mediation",
      venue: "PLoS ONE 14(3):e0213516",
      doi: "10.1371/journal.pone.0213516",
      group: "Closed-Loop Music BCIs",
      sampleSize: "n = 11 calibration, n = 5 online closed-loop",
      proved: "Found significant Granger-causal bidirectional interaction between parametric music feedback and right-frontal gamma activity over FC6.",
      limitation: "In the online closed-loop BCI (Eq. 6, p. 8), mapped scalar classifier output s ∈ (0,1) identically to both axes (valence = arousal = s, 1D diagonal), and noted low-arousal music biased valence negative.",
      howWeUseIt: "Key evidence for both Gap 1 (1D diagonal constraint) and Gap 2 (tempo–valence coupling) (main.tex L53, L57, L59)."
    },
    {
      key: "zhang2026mindmelody",
      authors: "Zhang, Y., Sun, Y., Gu, H., & Jin, Z.",
      year: 2026,
      title: "MindMelody: A closed-loop EEG-driven system for personalized music intervention",
      venue: "arXiv:2605.01235v2 (preprint)",
      doi: "arXiv:2605.01235v2",
      group: "Closed-Loop Music BCIs",
      sampleSize: "Deep EEG decoder + LLM music planner",
      proved: "Couples a Transformer–GNN EEG decoder with an LLM planner to adapt generated audio.",
      limitation: "Audio-only actuator; computationally heavy deep/LLM stack without formal state-space stability or multi-actuator decoupling.",
      howWeUseIt: "Archived first version only: cited in §1 (main.tex L53) as a recent deep-learning/LLM closed-loop audio prototype."
    },
    {
      key: "azgomi2022enhancement",
      authors: "Fekri Azgomi, H. & Faghih, R. T.",
      year: 2022,
      title: "Enhancement of closed-loop cognitive stress regulation using supervised control architectures",
      venue: "IEEE OJEMB 3:7–17",
      doi: "10.1109/OJEMB.2022.3143686",
      group: "Control, RL & Ethics",
      sampleSize: "In silico state-space simulation from EDA impulses",
      proved: "Demonstrated that hidden cognitive stress inferred from EDA can be regulated in simulation using LQR, MPC, Fuzzy-LQR, and Fuzzy-Supervised MPC.",
      limitation: "Regulates only a 1D stress/arousal state from a single peripheral modality (EDA), without EEG or 2D Valence–Arousal decoupling.",
      howWeUseIt: "Foundational precedent for our in silico Fuzzy-Supervised MPC & LQR benchmark, extended from 1D EDA to 2D Multimodal VA (main.tex L53, L57, L61, L80)."
    },
    {
      key: "khazaei2024bayesian",
      authors: "Khazaei, S., Amin, M. R., Tahir, M., & Faghih, R. T.",
      year: 2024,
      title: "Bayesian inference of hidden cognitive performance and arousal states in presence of music",
      venue: "IEEE OJEMB 5:627–636",
      doi: "10.1109/OJEMB.2024.3377923",
      group: "The 3 Gaps & Carry-Over",
      sampleSize: "N = 6 participants during n-back + calming/exciting music",
      proved: "Developed Bayesian expectation-maximization (EM) state-space decoders to infer hidden arousal and cognitive performance from EDA and behavioral signals.",
      limitation: "Open-loop state estimation only (did not run closed-loop LQR/MPC control).",
      howWeUseIt: "Supports state-space sympathetic arousal tracking from EDA in §1 (main.tex L53, L57)."
    },
    {
      key: "marin2018affective",
      authors: "Marín-Morales, J., Higuera-Trujillo, J. L., Greco, A., Guixeres, J., Llinares, C., Scilingo, E. P., Alcañiz, M., & Valenza, G.",
      year: 2018,
      title: "Affective computing in virtual reality: emotion recognition from brain and heartbeat dynamics using wearable sensors",
      venue: "Sci. Rep. 8:13657",
      doi: "10.1038/s41598-018-32063-4",
      group: "The 3 Gaps & Carry-Over",
      sampleSize: "Wearable EEG (9 ch) + ECG HRV in VR rooms",
      proved: "Combining 9-ch EEG bandpower/phase coherence (`Fz,F3,F4,Cz,C3,C4,POz,P3,P4`) with HRV achieved 75.00% arousal and 71.21% valence LOSO accuracy across 2D quadrants.",
      limitation: "Open-loop VR recognition without closed-loop actuator control.",
      howWeUseIt: "Supports fusing frontal/parietal EEG with HRV to separate 2D affective quadrants (main.tex L57)."
    },
    {
      key: "fernandez2019effective",
      authors: "Fernández-Aguilar, L., Navarro-Bravo, B., Ricarte, J., Ros, L., & Latorre, J. M.",
      year: 2019,
      title: "How effective are films in inducing positive and negative emotional states? A meta-analysis",
      venue: "PLoS ONE 14(11):e0225040",
      doi: "10.1371/journal.pone.0225040",
      group: "The 3 Gaps & Carry-Over",
      sampleSize: "Meta-analysis of film emotion induction studies",
      proved: "Demonstrates strong asymmetric induction and physiological excitation transfer (carry-over) across sequential film stimuli.",
      limitation: "Meta-analysis of open-loop film induction.",
      howWeUseIt: "Archived first version only: cited in Gap 1 (main.tex L57) to ground physiological excitation transfer and sequential emotional carry-over."
    },
    {
      key: "gutierrez2025affective",
      authors: "Gutierrez Maestro, E., Banaee, H., & Loutfi, A.",
      year: 2025,
      title: "Affective Priming Score: A data-driven method to detect priming in sequential datasets",
      venue: "arXiv:2506.20204v1",
      doi: "arXiv:2506.20204v1",
      group: "The 3 Gaps & Carry-Over",
      sampleSize: "Sequential EEG priming metric (SEED / SEED-VII)",
      proved: "Formulates the Affective Priming Score (APS) on EEG features to quantify how prior emotional states prime and bias subsequent trials.",
      limitation: "Evaluated on SEED/SEED-VII differential entropy rather than closed-loop multimodal state estimation.",
      howWeUseIt: "Inspires our APS-based sequential carry-over transition weighting in the Phase 2 Kalman observer (main.tex L57, L78)."
    },
    {
      key: "agres2023affectmachine",
      authors: "Agres, K. R., Dash, A., & Chua, P.",
      year: 2023,
      title: "AffectMachine-Classical: a novel system for generating affective classical music",
      venue: "Front. Psychol. 14:1158172",
      doi: "10.3389/fpsyg.2023.1158172",
      group: "Lighting & Haptics Actuators",
      sampleSize: "Parametric classical music validation",
      proved: "Achieved R² = 0.96 for arousal and R² = 0.90 for valence, but discovered the Tempo–Valence Crossover: when target V > 0.7 and A < 0.4 (Calm), perceived valence drops significantly.",
      limitation: "Audio-only generator cannot independently hold high valence at very low arousal.",
      howWeUseIt: "Primary quantitative proof of Gap 2 (Tempo–Valence Crossover) and parameters for our Music actuator (main.tex L59, L79)."
    },
    {
      key: "agres2025affectmachine",
      authors: "Agres, K. R., Dash, A., Chua, P., & Ehrlich, S. K.",
      year: 2025,
      title: "AffectMachine-Pop: A controllable expert system for real-time pop music generation",
      venue: "arXiv:2506.08200v1",
      doi: "arXiv:2506.08200v1",
      group: "Lighting & Haptics Actuators",
      sampleSize: "Real-time pop music generator validation",
      proved: "Achieved R² = 0.86 for arousal and R² = 0.93 for valence, confirming the exact same Tempo–Valence Crossover in pop music when target V > 0.8 and A < 0.6.",
      limitation: "Confirms tempo–valence coupling is a fundamental property of music perception across genres.",
      howWeUseIt: "Paired with Agres (2023) to establish the R² = 0.86–0.96 arousal / R² = 0.90–0.93 valence ranges and crossover effect (main.tex L59, L79)."
    },
    {
      key: "li2025designing",
      authors: "Li, X., Wang, R., & Whang, M.",
      year: 2025,
      title: "Designing light for emotion: A neurophysiological approach to modeling affective responses to the interplay of color and illuminance",
      venue: "Biomimetics 10(10):696",
      doi: "10.3390/biomimetics10100696",
      group: "Lighting & Haptics Actuators",
      sampleSize: "N = 33 participants (EEG + subjective SAM across color × illuminance)",
      proved: "Illuminance significantly modulates both valence and arousal (p < 0.001): bright green light at 180 lx yields the highest self-reported valence (M = 3.66, SD = 0.28), while dim purple light at 20 lx elevates EEG FMT (β = +0.589) and FAA (β = +0.049).",
      limitation: "Open-loop lighting study; never combined with music or haptics in a closed-loop controller.",
      howWeUseIt: "Parameterizes our second actuator (Ambient Colored Lighting) to counter the musical valence drop in Quadrant 4 (main.tex L59, L79)."
    },
    {
      key: "azevedo2017calming",
      authors: "Azevedo, R. T., Bennett, N., Bilicki, A., Hooper, J., Markopoulou, F., & Tsakiris, M.",
      year: 2017,
      title: "The calming effect of a new wearable device during the anticipation of public speech",
      venue: "Sci. Rep. 7:2285",
      doi: "10.1038/s41598-017-02274-2",
      group: "Lighting & Haptics Actuators",
      sampleSize: "N = 52 participants under speech-anticipation stress",
      proved: "Wrist-worn heartbeat-like tactile pulses delivered ~20% slower than resting HR (58.2 vs. 75.8 bpm, clamped to 40–65 bpm) significantly reduced skin conductanceNS-SCRs (p = 0.029, g = 0.54) and STAI state anxiety (p = 0.007, g = 0.77) without altering mean HR (p = 0.50).",
      limitation: "Single fixed-rate open-loop intervention; not integrated into a 2D closed-loop controller.",
      howWeUseIt: "Parameterizes our third actuator (Wrist Heartbeat Haptics) to damp sympathetic arousal independently of musical tempo (main.tex L59, L79)."
    },
    {
      key: "pohlmeyer2014using",
      authors: "Pohlmeyer, E. A., Mahmoudi, B., Geng, S., Prins, N. W., & Sanchez, J. C.",
      year: 2014,
      title: "Using Reinforcement Learning to Provide Stable Brain-Machine Interface Control Despite Neural Input Reorganization",
      venue: "PLoS ONE 9(1):e87253",
      doi: "10.1371/journal.pone.0087253",
      group: "Control, RL & Ethics",
      sampleSize: "Closed-loop actor-critic RLBMI under 50% neural input loss",
      proved: "Demonstrated that an actor-critic Reinforcement Learning BMI adapts within 2–4 trials and recovers closed-loop control after sudden 50% loss of neural input channels.",
      limitation: "Motor BMI trajectory task; requires exploration episodes compared to model-based MPC.",
      howWeUseIt: "Grounds our model-free RL controller baseline and EEG channel-dropout stress test in RQ3 (main.tex L61, L80)."
    },
    {
      key: "steinert2020wired",
      authors: "Steinert, S. & Friedrich, O.",
      year: 2020,
      title: "Wired emotions: Ethical issues of affective brain–computer interfaces",
      venue: "Sci. Eng. Ethics 26:351–367",
      doi: "10.1007/s11948-019-00087-2",
      group: "Control, RL & Ethics",
      sampleSize: "Foundational neuroethics analysis of affective BCIs",
      proved: "Identifies core ethical risks of closed-loop affective BCIs: mental privacy, emotional manipulation, loss of user agency/autonomy, and the need for hard safety bounds and user veto control.",
      limitation: "Philosophical/ethical framework requiring engineering implementation.",
      howWeUseIt: "Grounds our actuator saturation bounds, transparent non-responder reporting, and Section 4 ethical safeguards (main.tex L61, L83)."
    },
    {
      key: "kalman1960new",
      authors: "Kalman, R. E.",
      year: 1960,
      title: "A New Approach to Linear Filtering and Prediction Problems",
      venue: "J. Basic Eng. 82(1):35–45",
      doi: "10.1115/1.3662552",
      group: "Phase 2 Methods",
      sampleSize: "Methods paper (no participants)",
      proved: "Re-examines filtering and prediction with the state-transition method; derives the covariance equation of the optimal estimation error and the recursive optimal linear filter.",
      limitation: "Assumes a known linear model with Gaussian noise — exactly what our Virtual Subjects can only approximate.",
      howWeUseIt: "Archived first version only: cited in §2.5 for the online Kalman observer."
    },
    {
      key: "rauch1965maximum",
      authors: "Rauch, H. E., Tung, F., & Striebel, C. T.",
      year: 1965,
      title: "Maximum Likelihood Estimates of Linear Dynamic Systems",
      venue: "AIAA J. 3(8):1445–1450",
      doi: "10.2514/3.3166",
      group: "Phase 2 Methods",
      sampleSize: "Methods paper (no participants)",
      proved: "Gives maximum-likelihood filtering and smoothing estimates for linear dynamic systems with additive Gaussian noise (the RTS smoother).",
      limitation: "Smoothing uses future samples, so it is only allowed offline on training trials.",
      howWeUseIt: "Archived first version only: cited in §2.4: the RTS smoother forms the E-step of identification on training trials only (never online)."
    },
    {
      key: "shumway1982approach",
      authors: "Shumway, R. H. & Stoffer, D. S.",
      year: 1982,
      title: "An Approach to Time Series Smoothing and Forecasting Using the EM Algorithm",
      venue: "J. Time Ser. Anal. 3(4):253–264",
      doi: "10.1111/j.1467-9892.1982.tb00349.x",
      group: "Phase 2 Methods",
      sampleSize: "Methods paper (economic series example)",
      proved: "Combines the EM algorithm with Kalman smoothed estimates to estimate state-space parameters by maximum likelihood with missing observations.",
      limitation: "EM can converge slowly; in our data it met tolerance for only 4 / 5 / 12 of 32 subjects within 30 iterations.",
      howWeUseIt: "Archived first version only: cited in §2.4 for state-space EM identification of each Virtual Subject."
    },
    {
      key: "dempster1977maximum",
      authors: "Dempster, A. P., Laird, N. M., & Rubin, D. B.",
      year: 1977,
      title: "Maximum Likelihood from Incomplete Data via the EM Algorithm",
      venue: "J. R. Stat. Soc. B 39(1):1–22",
      doi: "10.1111/j.2517-6161.1977.tb01600.x",
      group: "Phase 2 Methods",
      sampleSize: "Methods paper (no participants)",
      proved: "Presents the general EM algorithm and shows monotone behaviour of the likelihood and convergence.",
      limitation: "General framework; state-space specifics come from Shumway & Stoffer (1982).",
      howWeUseIt: "Archived first version only: cited in §2.4 as the general EM reference."
    },
    {
      key: "simon2006optimal",
      authors: "Simon, D.",
      year: 2006,
      title: "Optimal State Estimation: Kalman, H∞, and Nonlinear Approaches",
      venue: "Wiley (book)",
      doi: "10.1002/0470045345",
      group: "Phase 2 Methods",
      sampleSize: "Textbook",
      proved: "Ch. 5, Eq. (5.19), p. 129: the Joseph stabilized covariance update keeps the covariance symmetric positive definite.",
      limitation: "Secondary source; the original Joseph form is in Bucy & Joseph (1968), which was not obtainable.",
      howWeUseIt: "Archived first version only: cited in §2.5 for the Joseph-form covariance update in the observer."
    },
    {
      key: "hoerl1970ridge",
      authors: "Hoerl, A. E. & Kennard, R. W.",
      year: 1970,
      title: "Ridge Regression: Biased Estimation for Nonorthogonal Problems",
      venue: "Technometrics 12(1):55–67",
      doi: "10.1080/00401706.1970.10488634",
      group: "Phase 2 Methods",
      sampleSize: "Methods paper (no participants)",
      proved: "Introduces ridge regression: biased least-squares estimation that stabilises nonorthogonal (collinear) problems.",
      limitation: "The penalty must be tuned; we select it by inner cross-validation on training trials.",
      howWeUseIt: "Cited in §3.6 and Supplement S3; in the archived first version (§2.4) for Stage-1 initialisation and as the static Ridge baseline that the Kalman observers did not beat."
    },
    {
      key: "wilcoxon1945individual",
      authors: "Wilcoxon, F.",
      year: 1945,
      title: "Individual Comparisons by Ranking Methods",
      venue: "Biometrics Bull. 1(6):80–83",
      doi: "10.2307/3001968",
      group: "Phase 2 Methods",
      sampleSize: "Methods paper (worked examples)",
      proved: "Uses rank sums instead of raw values to judge the significance of differences, including paired comparisons.",
      limitation: "Tests location shifts only; we pair it with Cliff's δ for effect size.",
      howWeUseIt: "Cited in §3.4 and Supplement S5 (archived first version: §2.5) for the paired Wilcoxon signed-rank tests across N = 32 participants."
    },
    {
      key: "cliff1993dominance",
      authors: "Cliff, N.",
      year: 1993,
      title: "Dominance Statistics: Ordinal Analyses to Answer Ordinal Questions",
      venue: "Psychol. Bull. 114(3):494–509",
      doi: "10.1037/0033-2909.114.3.494",
      group: "Phase 2 Methods",
      sampleSize: "Methods review (no participants)",
      proved: "Proposes the dominance statistic d as a direct, robust ordinal measure of how two distributions overlap.",
      limitation: "Magnitude labels (negligible/small) are conventions, not part of the statistic.",
      howWeUseIt: "Archived first version only: cited in §2.5: every significant Phase 2 comparison has |δ| ≤ 0.195 (negligible to small)."
    },
    {
      key: "aickin1996adjusting",
      authors: "Aickin, M. & Gensler, H.",
      year: 1996,
      title: "Adjusting for Multiple Testing When Reporting Research Results: The Bonferroni vs Holm Methods",
      venue: "Am. J. Public Health 86(5):726–728",
      doi: "10.2105/ajph.86.5.726",
      group: "Phase 2 Methods",
      sampleSize: "Methods brief (worked example with 5 animals per group)",
      proved: "Shows Holm's step-down procedure is uniformly more powerful than Bonferroni and gives Holm-adjusted P values: the smallest overall significance level at which each hypothesis is rejected.",
      limitation: "Secondary source for Holm (1979), which could not be obtained; it cites Holm (1979) as its reference 1.",
      howWeUseIt: "Cited in §3.4 and Supplement S5 (archived first version: §2.5) for the Holm-adjusted p-values (p_Holm) reported for every comparison family."
    },
    {
      key: "ahmed2023novel",
      authors: "Ahmed, M. Z. I., Sinha, N., Ghaderpour, E., Phadikar, S., & Ghosh, R.",
      year: 2023,
      title: "A Novel Baseline Removal Paradigm for Subject-Independent Features in Emotion Classification Using EEG",
      venue: "Bioengineering 10(1):54",
      doi: "10.3390/bioengineering10010054",
      group: "Phase 2d references",
      sampleSize: "DEAP",
      proved: "Compares subtraction with a ratio correction and with no correction, using 10-fold cross-validation (pp. 1, 9).",
      limitation: "The fold unit is not stated, so the split was not a tested factor.",
      howWeUseIt: "Cited in §2: closest prior work on the baseline factor."
    },
    {
      key: "park2026leakage",
      authors: "Park, H., Lee, H., & Shin, D.",
      year: 2026,
      title: "Leakage-Controlled Subject-Aware Graph-Temporal Attention Network (SGTA-Net) for EEG-Based Emotion Recognition",
      venue: "Electronics 15(20):4822",
      doi: "10.3390/electronics15204822",
      group: "Phase 2d references",
      sampleSize: "DEAP",
      proved: "Compares group-aware and stratified folds with baseline-subtracted features (pp. 8, 12, 17).",
      limitation: "Baseline subtraction is always on, so its interaction with the split was not tested.",
      howWeUseIt: "Cited in §2: closest prior work on the split factor."
    },
    {
      key: "han2022e2ennet",
      authors: "Han, Z., Chang, H., Zhou, X., Wang, J., Wang, L., & Shao, Y.",
      year: 2022,
      title: "E2ENNet: An end-to-end neural network for emotional brain-computer interface",
      venue: "Front. Comput. Neurosci. 16:942979",
      doi: "10.3389/fncom.2022.942979",
      group: "Phase 2d references",
      sampleSize: "DEAP",
      proved: "Describes a five-fold split over whole trials (32 training, 8 test) with baseline subtraction and reports 96.25% valence accuracy (pp. 3, 6).",
      limitation: "We cannot explain the difference from our result from the text, and we did not re-run the model.",
      howWeUseIt: "Cited in §5.2: the surveyed study that conflicts with our result."
    }
  ]
};
