// Exhaustive solver for a small fictional break-planning scenario.
(function () {
  function evaluate(scheduled, required, slots) {
    const available = scheduled.slice();
    for (const slot of slots) available[slot]--;
    const gaps = available.map((n, i) => Math.max(0, required[i] - n));
    return { available, gaps, total: gaps.reduce((a,b) => a+b, 0), peak: Math.max(0, ...gaps) };
  }
  function optimize(scheduled, required, breaks) {
    let best = null;
    const slots = [];
    function visit(i, movement) {
      if (i < breaks.length) {
        for (const slot of breaks[i].allowed) {
          slots.push(slot);
          visit(i + 1, movement + Math.abs(slot - breaks[i].original));
          slots.pop();
        }
        return;
      }
      const result = evaluate(scheduled, required, slots);
      if (result.available.some(n => n < 0)) return;
      const score = [result.total, result.peak, movement];
      if (!best || score.some((v,j) => v < best.score[j] && score.slice(0,j).every((x,k) => x === best.score[k]))) {
        best = { ...result, slots: slots.slice(), score };
      }
    }
    visit(0, 0);
    return best;
  }
  const core = { evaluate, optimize };
  if (typeof module !== 'undefined') module.exports = core;
  else globalThis.BreakBalance = core;
})();
