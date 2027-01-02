---
title: "Polynomial lifting and re-projected operator inference for parametric reduced-order models of nonlinear well tests in stress-sensitive and real-gas reservoirs"
authors: "Niloy Deb, Mohammed Mahbubur Rahman"
venue: "EarthArXiv"
year: 2027
doi: "10.31223/X5WJ9D"
link: "https://eartharxiv.org/repository/view/17174/"
key: "EarthArXiv '27b"
category: preprints
date: 2027-01-02
keywords: "Operator inference | Polynomial lifting | Parametric model reduction | Pressure transient analysis | Stress-sensitive permeability | Non-Darcy flow | Bayesian inversion"
---

Well tests in stress-sensitive formations and gas reservoirs follow nonlinear diffusion, so superposition and pseudo-pressure are approximate. Nonlinear interpretation needs a simulator in the estimation loop, which is too slow for Bayesian inference. We build non-intrusive reduced-order models by operator inference after one lift per fluid makes the reservoir equations polynomial. For a liquid with exponential permeability loss the lifted model is exactly quadratic. For a real gas the mass per unit pore volume makes the accumulation linear, and a cubic represents the flow potential within 3 × 10⁻⁵ relative error. Non-Darcy flow and storage stay in the exact well term and wellbore equation. Since permeability only scales time and other parameters enter through known scalars, one set of operators covers the parameter box and rate histories within the basis and fitted pressure range. Fitting snapshot differences gave unstable operators because projected trajectories are not Markovian, while re-projected queries at perturbed and scaled states recovered the Galerkin operators. On 24 held-out tests per fluid, the models reproduced the simulator within 0.37% of the drawdown for the liquid and 0.07% for three gases, with median speed-ups of 240 and 66. With 1 psi noise, buildup and multi-rate tests gave permeability within 0.26%, against classical biases up to 12% for the liquid and 7.4% for the gas. A drawdown alone, however, could not separate permeability from its modulus. On a published gas buildup the model matched only the late data, giving 76–80 mD against the reported 78 mD, and did not resolve the modulus.
