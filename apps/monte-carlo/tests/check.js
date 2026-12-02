// Checks on the statistics. Run: node check.js   (needs core.js beside it, or reads it out of ../index.html)
const fs = require('fs'), path = require('path');
let MC; if (fs.existsSync(path.join(__dirname, 'core.js'))) MC = require('./core.js'); else { const h = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8'); const m = { exports: {} }; new Function('module', h.slice(h.indexOf('/* ===== statistics core'), h.indexOf('/* ===== end core'))).call(null, m); MC = m.exports; }
const f = (x, d = 3) => x.toFixed(d); let fails = 0; const say = (n, ok, d) => { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + n + ' :: ' + d); };
// 1. the sd slider means sd, whatever the memory
{ let w = 0; for (const phi of [0, 0.5, 0.9]) { const s = MC.sdOf(MC.ar1(400000, 1.5, phi, MC.rng(3))); w = Math.max(w, Math.abs(s / 1.5 - 1)); } say('noise has the requested standard deviation', w < 0.03, 'worst error ' + f(100 * w, 1) + '%'); }
{ const e = MC.ar1(400000, 1, 0.7, MC.rng(5)); say('noise has the requested memory', Math.abs(MC.acf(e, 1) - 0.7) < 0.01 && Math.abs(MC.acf(e, 3) - 0.343) < 0.01, 'lag 1: ' + f(MC.acf(e, 1)) + ' (0.7), lag 3: ' + f(MC.acf(e, 3)) + ' (0.343)'); }
// 2. line fit
{ const y = Float64Array.from({ length: 50 }, (_, i) => 3 - 0.2 * i); const q = MC.fit(y); say('line fit exact on a straight line', Math.abs(q.slope + 0.2) < 1e-12 && Math.abs(q.intercept - 3) < 1e-12, f(q.slope, 4) + ', ' + f(q.intercept, 4)); const e = MC.residuals(MC.makeSeries(80, 1, 0.02, 0.4, 9), MC.fit(MC.makeSeries(80, 1, 0.02, 0.4, 9))); say('residuals carry no trend', Math.abs(MC.slopeOf(e)) < 1e-12, MC.slopeOf(e).toExponential(1)); }
// 3. spread of fake trends against theory (white noise): sd of slope = sd / sqrt(n(n^2-1)/12)
{ const n = 100, y = MC.makeSeries(n, 1, 0, 0, 11), t = MC.runTest('points', y, 20000, MC.rng(1)), e = MC.residuals(y, MC.fit(y)); const th = MC.sdOf(e) * Math.sqrt((n - 1) / n) / Math.sqrt(n * (n * n - 1) / 12), got = MC.sdOf(t.slopes); say('resampled-points spread matches theory', Math.abs(got / th - 1) < 0.03, f(got, 5) + ' vs ' + f(th, 5)); }
// 4. simulated noise reproduces the data's sd and memory
{ let rs = 0, rp = 0, K = 400; for (let k = 0; k < K; k++) { const e = MC.ar1(2000, 1, 0.6, MC.rng(100 + k)), m = MC.noiseModel(e), s = MC.simulate(m, 2000, MC.rng(900 + k)).y; rs += MC.sdOf(s) / m.sd; rp += MC.acf(s, 1) - m.phi; } say('simulated noise matches the fitted sd and memory', Math.abs(rs / K - 1) < 0.02 && Math.abs(rp / K) < 0.01, 'sd ratio ' + f(rs / K) + ', memory difference ' + f(rp / K)); }
// 4b. the short-record correction to measured memory moves it toward the truth
{ let raw = 0, cor = 0, K = 3000; for (let k = 0; k < K; k++) { const y = MC.makeSeries(50, 1, 0, 0.6, 1e5 + k), m = MC.noiseModel(MC.residuals(y, MC.fit(y))); raw += m.raw; cor += m.phi; } raw /= K; cor /= K; say('memory correction reduces the bias (50 steps, true 0.6)', raw < 0.53 && Math.abs(cor - 0.6) < Math.abs(raw - 0.6) / 2, 'measured ' + f(raw, 2) + ', corrected ' + f(cor, 2)); }
// 4c. the memory check: finds memory, accepts AR(1) noise as AR(1), rejects cyclic noise
{ let K = 600, m0 = 0, m5 = 0, ok = 0, cyc = 0; for (let k = 0; k < K; k++) { const y0 = MC.makeSeries(100, 1, 0, 0, 3e5 + k), y5 = MC.makeSeries(100, 1, 0, 0.6, 4e5 + k); if (MC.memoryCheck(MC.residuals(y0, MC.fit(y0))).memory) m0++; const d = MC.memoryCheck(MC.residuals(y5, MC.fit(y5))); if (d.memory) m5++; if (d.ar1ok) ok++;
    const r = MC.rng(9e5 + k), z = new Float64Array(150); for (let i = 2; i < 150; i++) z[i] = z[i - 1] - 0.6 * z[i - 2] + MC.randn(r); const yc = z.slice(50); if (MC.memoryCheck(MC.residuals(yc, MC.fit(yc))).ar1ok) cyc++; }
  say('memory check (100 steps)', m0 / K < 0.06 && m5 / K > 0.97 && ok / K > 0.9 && cyc / K < 0.05, `memory reported: ${f(100 * m0 / K, 0)}% of memoryless series, ${f(100 * m5 / K, 0)}% at memory 0.6; AR(1) accepted for ${f(100 * ok / K, 0)}% of AR(1) series and ${f(100 * cyc / K, 0)}% of cyclic series`); }
// 5. block shuffle keeps runs intact
{ const e = Float64Array.from({ length: 60 }, (_, i) => i), b = MC.shuffleBlocks(e, 7, MC.rng(4)); let ok = b.y.length === 60, breaks = 0; for (let i = 1; i < 60; i++) if (b.src[i] !== b.src[i - 1] + 1) breaks++; say('block resampling: blocks stay intact', ok && breaks <= 8 && b.src.every(v => v >= 0 && v < 60), breaks + ' joins in 60 points with blocks of 7'); }
// 6. p-value
{ const s = Float64Array.from([-3, -1, 0, 1, 2]); say('p-value counts both directions', Math.abs(MC.pValue(s, 2) - 3 / 6) < 1e-12 && Math.abs(MC.pValue(s, -5) - 1 / 6) < 1e-12, f(MC.pValue(s, 2)) + ', ' + f(MC.pValue(s, -5))); }
// 7. false alarms: no real trend, how often does each test say "significant" at 5%?
const K = +process.argv[2] || 400, N = 400;
console.log(`\nFalse-alarm rates (no true trend; ${K} series each; ${N} fakes per test; should be near 5%)`);
const table = {};
for (const n of [50, 100, 200]) for (const phi of [0, 0.3, 0.6, 0.8]) { const c = { points: 0, blocks: 0, model: 0 }; for (let k = 0; k < K; k++) { const y = MC.makeSeries(n, 1, 0, phi, 7000 + k * 13 + n); for (const m in c) if (MC.runTest(m, y, N, MC.rng(k * 31 + 5)).p < 0.05) c[m]++; } table[n + '/' + phi] = c; console.log(`  n=${n} memory=${phi}: points ${f(100 * c.points / K, 0)}%  blocks ${f(100 * c.blocks / K, 0)}%  model ${f(100 * c.model / K, 0)}%`); }
say('all three tests behave with no memory (n=100)', ['points', 'blocks', 'model'].every(m => table['100/0'][m] / K < 0.09), JSON.stringify(table['100/0']));
say('resampling points over-claims with memory 0.6 (the teaching point)', table['100/0.6'].points / K > 0.25, f(100 * table['100/0.6'].points / K, 0) + '%');
say('blocks and model do much better there', table['100/0.6'].blocks < 0.6 * table['100/0.6'].points && table['100/0.6'].model < 0.4 * table['100/0.6'].points, f(100 * table['100/0.6'].blocks / K, 0) + '%, ' + f(100 * table['100/0.6'].model / K, 0) + '%');
// 8. power: a real trend is found
{ let c = { points: 0, blocks: 0, model: 0 }, K2 = 200; for (let k = 0; k < K2; k++) { const y = MC.makeSeries(100, 1, 0.03, 0.3, 40000 + k); for (const m in c) if (MC.runTest(m, y, N, MC.rng(k + 77)).p < 0.05) c[m]++; } say('a strong real trend is detected', Object.values(c).every(v => v / K2 > 0.9), JSON.stringify(c) + ' of ' + K2); }
console.log(fails ? `\n${fails} FAILED` : '\nall passed');
