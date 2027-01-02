---
title: Football Transfer Fairness Audit
summary: Audits a model that predicts football transfer fees to see whether its errors fall evenly across where players come from, and finds that the joins feeding it are where the bias starts.
tags: [SHAP, LIME, Jupyter, Counterfactual Fairness, Machine Learning, Responsible AI, Conformal Prediction]
order: 9
repo: https://github.com/thompgt/football-transfer-audit
cover: /images/projects/football-transfer-maracana-1950.jpg
coverCredit:
  text: "Card photo: Friaça scores for Brazil against Uruguay in the 1950 World Cup final at the Maracanã, Correio da Manhã archive, public domain"
  url: https://commons.wikimedia.org/wiki/File:Gol_de_Fria%C3%A7a_na_Copa_do_Mundo_de_1950.tif
highlights:
  - Audited a **scikit-learn** Random Forest that predicts transfer fees from 2015–2018 top-250 transfers joined to FIFA ratings, measuring each origin region's error against the rest with **BCa bootstrap** intervals over 1,000 resamples, a minimum-support rule and **Bonferroni**-adjusted gaps.
  - 'Found and closed four data leaks, including FIFA ratings taken after the move and league strength that counted each row''s own fee, on a strict 2018 holdout. R² fell from a leaky 0.71 to 0.54, and features re-selected by rolling-origin cross-validation brought it back to 0.59. The verdict moved from PASS to UNDETERMINED: South American fees are under-predicted by 2.6 M€, but on 32 transfers the interval still includes zero.'
  - 'Showed the clearest bias is in the data joins: ambiguous surname matches affected 43% of South American transfers against 18% of East European ones, and only 18% of players leaving Brazilian clubs matched against 92% from the Bundesliga. Replaced the old join with a **tiered match** on full name, then surname and club, then surnames only one player has, and traced the remaining gap to FIFA''s ratings with drop-column and permutation tests.'
  - 'Added 90% **conformal-style** prediction intervals, calibrated on the forest''s out-of-bag errors and checked by region. They cover 89% of the 2018 transfers overall, but 94% for Western Europe and 78% for South America. Also added interventional **SHAP**, multi-seed **LIME** on named transfers such as Lautaro Martínez and Pogba, nationality counterfactuals, and ten modelling and fairness techniques each scored with and without.'
  - Built a **Dash** + **Mantine** explorer with a scorecard, regional disparity, join bias, per-transfer predictions with intervals and a model card, where every number is read from computed results, backed by known-answer **pytest** tests, one of which refits the model in CI and fails if its published error no longer matches.
screenshots:
  - src: https://raw.githubusercontent.com/thompgt/football-transfer-audit/main/fairness_audit.png
    alt: Bar chart of mean valuation residual by player origin region on the 2018 holdout, with 95% bootstrap confidence intervals; South America and Africa below zero, Western and Eastern Europe above
    caption: Mean prediction error by origin region on the held-out 2018 season. Hatched bars have fewer than 30 transfers and are inconclusive.
  - src: https://raw.githubusercontent.com/thompgt/football-transfer-audit/main/plots/lime_young_south_american_talent.png
    alt: LIME bar chart for Lautaro Martínez's 2018 move from Racing Club to Inter, with high potential and young age pushing the prediction up and a short contract pulling it down
    caption: A LIME explanation for Lautaro Martínez's 2018 move from Racing Club to Inter, predicted at 19.5 M€ against an actual 16 M€.
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: pandas, color: '#150458', logo: pandas }
  - { name: NumPy, color: '#013243', logo: numpy }
  - { name: SciPy, color: '#8CAAE6', logo: scipy, dark: true }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: SHAP, color: '#1E88E5' }
  - { name: LIME, color: '#6A1B9A' }
  - { name: Dash, color: '#3F4F75', logo: plotly }
  - { name: Mantine, color: '#339AF0', logo: mantine }
  - { name: Plotly, color: '#3F4F75', logo: plotly }
  - { name: Matplotlib, color: '#11557C' }
  - { name: Jupyter, color: '#F37626', logo: jupyter }
  - { name: pytest, color: '#0A9EDC', logo: pytest }
  - { name: Ruff, color: '#D7FF64', logo: ruff, dark: true }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Data, tools: 'Top-250 transfer fees per season joined to FIFA 15–19 player ratings, checksummed zipped archives' }
  - { layer: Joins, tools: 'Accent-normalised names, tiered exact matching on full name, surname with club, then unique surname, all within a season; ambiguity and attrition tracked by region and league' }
  - { layer: Features, tools: 'Contract years left, age, FIFA ability and potential, position, home-nation move, as-of league and club strength over the prior three seasons' }
  - { layer: Modelling, tools: 'scikit-learn Random Forest on a season-deflated fee, 2015–17 train / 2018 holdout, rolling-origin model selection with a one-SE rule' }
  - { layer: Fairness, tools: 'Per-region residuals with BCa bootstrap intervals, Bonferroni-adjusted gaps, Simpson''s paradox checks, reweighting, hierarchical and residual-balancing models, proxy-leakage tests' }
  - { layer: Uncertainty & explanation, tools: 'Relative prediction intervals from out-of-bag errors, interventional SHAP, multi-seed LIME, ALE curves, nationality counterfactuals' }
  - { layer: Explorer, tools: 'Dash + Dash Mantine Components with Plotly charts, served by Waitress' }
  - { layer: Reproducibility, tools: 'Every figure generated by scripts/run_audit.py, pinned dependencies, pytest and Ruff in GitHub Actions' }
---

Clubs increasingly lean on models to price players, and a model trained on past fees can quietly learn whatever premiums the market paid by nationality and pass them off as an objective number. This team project audits one such model. It asks not how accurate the model is, but whether it is accurate in the same way for everyone. It breaks the model's errors down by where players come from, puts honest uncertainty on every comparison, and tests whether the gap can be fixed without wrecking accuracy. Along the way the audit found that an earlier version's headline numbers had been typed in by hand and that the model was reading data from after each transfer. Fixing that changed the verdict, and the clearest evidence of bias turned out to be in how transfers were matched to player ratings, not in the model itself.
