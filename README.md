# Antikythera Gear-Ratio Precision

**Question:** How accurate was the 2,100-year-old Antikythera bronze gear train against modern astronomical periods?

> Exact gear-ratio arithmetic (254/19 sidereal lunar, 235/19 Metonic, 223/19 Saros) comparing integer bronze teeth to true NASA/JPL cycles.

Part of the open-calculation Tier 3 series (`#371`, `Ancient tech, sky & deep time`). Parent scaffold: `SamratYantraAudit`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/antikythera-gear-tooth-prime-error/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Theoretical tooth math omits backlash, wear, and uneven triangular tooth spacing.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
