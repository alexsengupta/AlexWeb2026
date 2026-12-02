/* Acceptance tests for the estuary model.
   Run from this folder:  node acceptance.js
   The model code is read straight out of ../index.html (between the MODEL-START and MODEL-END markers),
   so the tests always exercise what the page runs. */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const a = html.indexOf('/* MODEL-START */'), b = html.indexOf('/* MODEL-END */');
if (a < 0 || b < 0) throw new Error('model markers not found in index.html');
const sandbox = {}; new Function('globalThis', 'window', 'module', html.slice(a, b))(sandbox, undefined, undefined);
const M = sandbox.EstuaryModel, C = M.CONST;

let failed = 0;
const f = (x, d = 2) => Number.isFinite(x) ? x.toFixed(d) : String(x);
function check(name, ok, detail) { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (detail ? '   [' + detail + ']' : '')); if (!ok) failed++; }
function run(m, days) { const n = Math.round(days * 86400 / m.dt); for (let k = 0; k < n; k++) m.step(); }
function eq(p, N = 40, days = 90) { const m = new M(N, p); run(m, days); return { m, g: m.diagnostics() }; }

// 1. a uniform tracer stays uniform under tide, river and exchange
{ const m = new M(40, { riverS: 35, riverT: 20, oceanT: 20, heatOn: false, springNeap: 0.4, taper: 0.3, shoal: 0.5 }); run(m, 5);
  const lo = Math.min(...m.Su, ...m.Sl), hi = Math.max(...m.Su, ...m.Sl);
  check('uniform salinity stays uniform', Math.abs(lo - 35) < 1e-9 && Math.abs(hi - 35) < 1e-9, f(lo, 12) + ' to ' + f(hi, 12)); }

// 2. salt and heat budgets close exactly
{ const m = new M(40, { springNeap: 0.3, taper: 0.5, shoal: 0.5 }), t0 = m.totals(); let fs = 0, ft = 0; const nst = Math.round(10 * 86400 / m.dt);
  for (let k = 0; k < nst; k++) {
    const TuOld = Array.from(m.Tu); m.step(); const F = m._F, N = m.N;
    fs += m.dt * (F[0][0] + F[1][0] - F[0][N] - F[1][N]);
    let surf = 0; const qsw = m.solarFlux(m.t - m.dt); for (let i = 0; i < N; i++) surf += (qsw - m.p.lambda * (TuOld[i] - m.p.airT)) * m.Wc[i] * m.dx;
    ft += m.dt * (F[2][0] + F[3][0] - F[2][N] - F[3][N] + surf / (C.RHO * C.CP));
  }
  const t1 = m.totals(), rs = (t1.salt - t0.salt - fs) / t1.salt, rt = (t1.heat - t0.heat - ft) / t1.heat;
  check('salt budget closes', Math.abs(rs) < 1e-10, 'relative residual ' + rs.toExponential(1));
  check('heat budget closes', Math.abs(rt) < 1e-10, 'relative residual ' + rt.toExponential(1)); }

// 3. steady state: volume, Knudsen, budgets
{ const { m, g } = eq({});
  check('tidal-mean outflow at the mouth equals river flow', Math.abs(m.mean.Qbt[0] + m.p.river) < 0.5, f(-m.mean.Qbt[0], 2) + ' vs ' + m.p.river);
  check('Knudsen relation holds to 10% halfway up the salty reach', Math.abs(g.Qin - g.knudsenQin) < 0.10 * g.Qin, 'model ' + f(g.Qin, 0) + ', Knudsen ' + f(g.knudsenQin, 0) + ' m3/s at ' + f(g.xEx / 1000, 0) + ' km');
  check('salt flux through that section is zero in steady state', Math.abs(g.saltNet) < 0.02 * g.Qin * g.Sin, f(g.saltNet, 1) + ' kg/s against ' + f(g.Qin * g.Sin, 0) + ' carried in by the deep layer');
  check('salt intrusion sits inside the default estuary', g.X2 > 0.4 * m.p.length && g.X2 < 0.85 * m.p.length, f(g.X2 / 1000, 1) + ' km');
  check('default estuary is partially mixed', g.type === 'Partially mixed', g.type + ', ratio ' + f(g.ratio));
  const h = g.heat, res = h.storage - h.surface - h.river - h.ocean;
  check('diagnosed heat budget closes to within 3 W/m2', Math.abs(res) < 3, 'residual ' + f(res, 2) + ' W/m2'); }

// 4. river flow: shorter intrusion, stronger layering
{ const Q = [50, 100, 200, 400, 800], r = Q.map(q => eq({ river: q }).g);
  let mono = true, strat = true; for (let i = 1; i < Q.length; i++) { if (!(r[i].X2 < r[i - 1].X2 + 1)) mono = false; if (!(r[i].ratio > r[i - 1].ratio)) strat = false; }
  const slope = Math.log(r[3].X2 / r[1].X2) / Math.log(Q[3] / Q[1]);
  check('more river flow shortens the salt intrusion', mono, r.map(g => f(g.X2 / 1000, 0)).join(', ') + ' km');
  check('intrusion length scales roughly as river flow to the -1/3 to -1/2', slope < -0.25 && slope > -0.6, 'slope ' + f(slope));
  check('more river flow strengthens the layering', strat, r.map(g => f(g.ratio)).join(', ')); }

// 5. tide: bigger tides weaken the layering
{ const A = [0.5, 1, 2, 3, 4], r = A.map(a => eq({ tidalRange: a }).g);
  let ok = true; for (let i = 1; i < A.length; i++) if (!(r[i].ratio < r[i - 1].ratio)) ok = false;
  check('bigger tides weaken the layering', ok, r.map(g => f(g.ratio)).join(', ')); }

// 6. grid independence
{ const r = [20, 40, 80].map(n => eq({}, n, 60).g);
  const dx2 = Math.abs(r[0].X2 - r[2].X2) / r[1].X2, dds = Math.abs(r[0].dS - r[2].dS) / r[1].dS;
  check('results do not depend on the number of boxes', dx2 < 0.05 && dds < 0.05, 'X2 ' + r.map(g => f(g.X2 / 1000, 1)).join('/') + ' km, dS ' + r.map(g => f(g.dS)).join('/')); }

// 7. stays finite and in range at the corners of the control ranges
{ const corners = [{ length: 20000, depth: 16, tidalRange: 4 }, { length: 100000, depth: 4, tidalRange: 4 }, { length: 100000, depth: 16, tidalRange: 4, river: 0 },
    { river: 1000, depth: 4, width: 200, length: 20000 }, { tidalRange: 0, river: 1000 }, { taper: 0.1, tidalRange: 4, depth: 4, length: 100000, river: 600 },
    { evap: 12, river: 0, depth: 4 }, { springNeap: 0.4, tidalRange: 4, depth: 4 }, { airT: 38, solar: 350, depth: 4, river: 5 }, { airT: 0, solar: 40, riverT: 4, oceanT: 10 },
    { riOn: true, tidalRange: 0.5, river: 600 }, { cEx: 3, cMix: 0.25, uMin: 0.02 },
    { depth: 4, shoal: 0.3, tidalRange: 4, springNeap: 0.4, length: 100000, taper: 0.1, river: 1000 }, { depth: 16, shoal: 0.3, tidalRange: 4, springNeap: 0.4, taper: 0.1, length: 20000 }, { shoal: 0.3, taper: 0.1, river: 0, evap: 10 }];
  let ok = true, worst = '';
  for (const p of corners) { const m = new M(40, p); run(m, 20); const all = [...m.Su, ...m.Sl, ...m.Tu, ...m.Tl, ...m.eta];
    const lo = Math.min(...m.Su, ...m.Sl), fin = all.every(Number.isFinite) && lo > -1e-6 && m.eta.every((e, i) => m.Hc[i] + e > 0.5);
    if (!fin) { ok = false; worst = JSON.stringify(p); } }
  check('finite, physical and never dry at the corners of the control ranges', ok, worst || corners.length + ' cases'); }

// 7b. a shoaling, funnel-shaped channel: volume conserved, salt intrusion shorter than in a flat channel
{ const flat = eq({}, 40, 60), sh = eq({ shoal: 0.5, taper: 0.3 }, 40, 60);
  check('river volume is conserved in a shoaling funnel', Math.abs(sh.m.mean.Qbt[0] + 150) < 0.5 && Math.abs(sh.m.mean.Qbt[20] + 150) < 0.5, f(-sh.m.mean.Qbt[0], 2) + ' m3/s out at the mouth');
  check('a shoaling bed shortens the salt intrusion', sh.g.X2 < flat.g.X2 - 5000, f(sh.g.X2 / 1000, 1) + ' km against ' + f(flat.g.X2 / 1000, 1) + ' km'); }

// 8. heat: left alone, the water settles at the equilibrium temperature
{ const m = new M(40, { river: 0, tidalRange: 0.2, oceanT: 25, shelfTau: 1e9 }); run(m, 60); const g = m.diagnostics();
  check('with no river and little tide the water sits near its equilibrium temperature', Math.abs(g.Tu - g.Teq) < 1.0, 'surface ' + f(g.Tu) + ', equilibrium ' + f(g.Teq)); }

console.log(failed ? '\n' + failed + ' test(s) FAILED' : '\nAll tests passed');
process.exit(failed ? 1 : 0);
