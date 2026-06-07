# Portfolio Autopilot Runner

The runner loops:

1. Read portfolio revenue.
2. Pick unoperated company or best winner.
3. Operate revenue cycle.
4. Record paid invoice.
5. Record commission.
6. Expand company if target not reached.
7. Avoid duplicate city/category clones.
8. Save proof log.

Run:

TARGET_REVENUE=100000 MAX_RUNS=10 OPERATE_REVENUE=7140 bash scripts/run-portfolio-autopilot.sh
