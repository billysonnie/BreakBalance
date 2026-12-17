# BreakBalance

A small workforce-management simulator for scheduling breaks around demand peaks. Try three fictional demand patterns, compare interval coverage against the original plan, and see which breaks move and where shortfalls remain.

Open `index.html` in a browser or serve the directory with any static web server. There is no build step, account, analytics, upload, or external dependency.

## How the plan is scored

An exhaustive search gives each of six fictional agents one five-minute break within their allowed start times. It minimizes total shortfall in agent-minutes, then the largest interval shortfall in agents, then the total minutes breaks moved. Exact ties keep the first plan in the input order. Excess capacity in one interval cannot erase a shortfall in another.

## Tests

Run `node --test test.js` with Node 18 or later. The cases cover coverage math, moving a break, tie-breaking, unavoidable deficits, and an infeasible setup.

## Limits

This is a fictional 30-minute example, not a deployment tool or a check for labor rules. It assumes one queue, equal five-minute intervals and breaks, fixed staffing and known demand. It does not model skills, longer shifts, stagger constraints beyond the allowed starts, or uncertainty. Exhaustive search is small here (729 candidates), but does not scale to large teams. Keep real employee or business records out of a public repository.
