/* Checks of the estuary model against known analytical solutions and independent calculations.
   Run from this folder:  node analytical.js
   Like acceptance.js, this reads the model straight out of ../index.html. */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const a0 = html.indexOf('/* MODEL-START */'), b0 = html.indexOf('/* MODEL-END */');
if (a0 < 0 || b0 < 0) throw new Error('model markers not found in index.html');
const SRC = html.slice(a0, b0);
function load(patch) { const sb = {}; new Function('globalThis', 'window', 'module', patch ? patch(SRC) : SRC)(sb, undefined, undefined); return sb.EstuaryModel; }
const M = load(), C = M.CONST;

let failed = 0;
const f = (x, d = 2) => Number.isFinite(x) ? x.toFixed(d) : String(x);
function check(name, ok, detail) { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (detail ? '   [' + detail + ']' : '')); if (!ok) failed++; }
function run(m, days) { const n = Math.round(days * 86400 / m.dt); for (let k = 0; k < n; k++) m.step(); }

/* complex numbers, just enough for the tidal solution */
const cx = (re, im) => ({ re, im }), add = (a, b) => cx(a.re + b.re, a.im + b.im), mul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const csqrt = (a) => { const r = Math.hypot(a.re, a.im), t = Math.atan2(a.im, a.re) / 2; return cx(Math.sqrt(r) * Math.cos(t), Math.sqrt(r) * Math.sin(t)); };
const ccos = (a) => cx(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im)), csin = (a) => cx(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im));
const cabs = (a) => Math.hypot(a.re, a.im), carg = (a) => Math.atan2(a.im, a.re);

/* 1. The tide against the exact solution for a channel with linear friction.
      (The model's friction is quadratic; for this test only it is swapped for a constant rate r.) */
{
  const r = 1e-4, L = 60000, H = 8, A = 1, N = 40;
  const Mlin = load(s => { const k = 'p.CD * Math.abs(u[j]) / Hf[j]'; if (!s.includes(k)) throw new Error('friction term not found'); return s.replace(k, String(r)); });
  const m = new Mlin(N, { length: L, depth: H, tidalRange: 2 * A, river: 0, exchangeOn: false, mixingOn: false, dispersionOn: false, heatOn: false });
  run(m, 12);
  const om = 2 * Math.PI / C.M2, nst = Math.round(C.M2 / m.dt);
  const es = new Float64Array(N), ec = new Float64Array(N), us = new Float64Array(N + 1), uc = new Float64Array(N + 1);
  for (let k = 0; k < nst; k++) { m.step(); const s = Math.sin(om * m.t), c = Math.cos(om * m.t);
    for (let i = 0; i < N; i++) { es[i] += m.eta[i] * s; ec[i] += m.eta[i] * c; } for (let j = 0; j <= N; j++) { us[j] += m.u[j] * s; uc[j] += m.u[j] * c; } }
  const kap = mul(cx(om / Math.sqrt(C.G * H), 0), csqrt(cx(1, -r / om)));
  const exact = (xb) => {   // sea level imposed at x = xb, wall at x = L
    const den = ccos(mul(kap, cx(L - xb, 0)));
    return { eta: (x) => div(mul(cx(A, 0), ccos(mul(kap, cx(L - x, 0)))), den),
      u: (x) => div(mul(mul(cx(-C.G * A, 0), kap), csin(mul(kap, cx(L - x, 0)))), mul(cx(r, om), den)) };   // u = -g d(eta)/dx / (i om + r)
  };
  const err = (xb) => { const ex = exact(xb); let e1 = 0, e2 = 0, ph = 0;
    for (let i = 0; i < N; i++) { const mod = cx(2 * es[i] / nst, 2 * ec[i] / nst), th = ex.eta(m.xc[i]); e1 = Math.max(e1, cabs(add(mod, cx(-th.re, -th.im))) / A); }
    const u0 = ex.u(0), sc = cabs(u0);
    for (let j = 0; j < N; j++) { const mod = cx(2 * us[j] / nst, 2 * uc[j] / nst), th = ex.u(j * m.dx); e2 = Math.max(e2, cabs(add(mod, cx(-th.re, -th.im))) / sc); }
    return { e1, e2, u0: sc, amp: cabs(ex.eta(L)) }; };
  const eA = err(0), eB = err(-m.dx / 2), modU0 = Math.hypot(2 * us[0] / nst, 2 * uc[0] / nst), modHead = Math.hypot(2 * es[N - 1] / nst, 2 * ec[N - 1] / nst);
  check('tide matches the exact linear solution (sea level, all boxes)', eA.e1 < 0.01, 'largest error ' + f(100 * eA.e1, 2) + '% of the forcing amplitude');
  check('tide matches the exact linear solution (current, all faces)', eA.e2 < 0.01, 'largest error ' + f(100 * eA.e2, 2) + '% of the current at the mouth');
  console.log('      model: current at mouth ' + f(modU0, 3) + ' m/s, sea level at head ' + f(modHead, 3) + ' m;  exact: ' + f(eA.u0, 3) + ' m/s, ' + f(eA.amp, 3) + ' m');
}

/* 2. Advection: a salinity bump carried by a steady current should arrive undistorted. */
{
  const res = [];
  for (const N of [40, 80, 160]) {
    const Q = 640, L = 60000, m = new M(N, { river: Q, riverS: 10, oceanS: 10, tidalRange: 0, exchangeOn: false, mixingOn: false, dispersionOn: false, heatOn: false, riverT: 20, oceanT: 20 });
    run(m, 3);                                              // let the current settle
    const bump = (x) => 10 + 10 * Math.exp(-Math.pow((x - 42000) / 5000, 2));
    for (let i = 0; i < N; i++) m.Su[i] = m.Sl[i] = bump(m.xc[i]);
    const days = 2; let shift = 0; const nst = Math.round(days * 86400 / m.dt);
    for (let k = 0; k < nst; k++) { m.step(); shift += m.u[Math.floor(N / 2)] * m.dt; }
    let e = 0, peak = 0; for (let i = 0; i < N; i++) { e += Math.abs(m.Su[i] - bump(m.xc[i] - shift)) / N; peak = Math.max(peak, m.Su[i]); }
    res.push({ N, e, peak, shift });
  }
  const order = Math.log(res[0].e / res[2].e) / Math.log(4);
  check('advection converges at close to second order', order > 1.5, 'mean error ' + res.map(r => r.e.toExponential(1)).join(', ') + ' for 40, 80, 160 boxes; order ' + f(order));
  check('a narrow bump (3 boxes wide) carried 12 boxes loses under 10% of its height, and none is gained', res[0].peak > 18.0 && res.every(r => r.peak < 20.0001), 'peak ' + res.map(r => f(r.peak, 2)).join(', ') + ' of 20 for 40, 80, 160 boxes, after moving ' + f(-res[0].shift / 1000, 1) + ' km');
}

/* 3. River flow against stirring: the steady salinity must decay as exp(-x/l), l = K A / Q. */
{
  const K = 200, Q = 100, p = { river: Q, tidalRange: 0, exchangeOn: false, heatOn: false, cKh: 0, KhBg: K };
  const m = new M(40, p); run(m, 400);
  const A = m.p.width * m.p.depth, l = K * A / Q; let sx = 0, sy = 0, sxx = 0, sxy = 0, n = 0;
  for (let i = 0; i < 40; i++) { const s = 0.42 * m.Su[i] + 0.58 * m.Sl[i]; if (s > 0.05 && s < 34) { const y = Math.log(s); sx += m.xc[i]; sy += y; sxx += m.xc[i] * m.xc[i]; sxy += m.xc[i] * y; n++; } }
  const lfit = -1 / ((n * sxy - sx * sy) / (n * sxx - sx * sx));
  check('river against stirring gives the exponential profile', Math.abs(lfit / l - 1) < 0.02, 'decay distance ' + f(lfit / 1000, 2) + ' km, exact ' + f(l / 1000, 2) + ' km');
}

/* 4. Hansen and Rattray's profile: where it reverses, and how much flows above that depth. */
{
  const P = (z) => 1 - 9 * z * z - 8 * z * z * z; let lo = -0.9, hi = -0.1;
  for (let k = 0; k < 60; k++) { const mid = 0.5 * (lo + hi); if (P(mid) > 0) hi = mid; else lo = mid; }
  const z0 = 0.5 * (lo + hi); let tr = 0; const n = 20000; for (let k = 0; k < n; k++) tr += P(z0 * (k + 0.5) / n) * (-z0 / n);
  check('layer interface sits where the exchange profile reverses', Math.abs(-z0 - M.DEFAULTS.fu) < 0.005, 'reversal at ' + f(-z0, 4) + ' of the depth, model uses ' + M.DEFAULTS.fu);
  check('layer transport coefficient matches the profile', Math.abs(tr - 0.26) < 0.002, 'integral ' + f(tr, 4) + ', model uses 0.26');
}

/* 5. Exchange flow against river flow: the steady salinity should follow Chatwin's (1976) solution,
      mean salinity^(2/3) falling linearly with distance, with the slope set by the model's own coefficients. */
{
  const Q = 20, UT = 0.6, p = { length: 150000, river: Q, tidalRange: 0, uMin: UT, dispersionOn: false, heatOn: false, riverT: 20, oceanT: 20, shelfTau: 1800 };
  const m = new M(75, p); run(m, 600);
  const q = m.p, KM = q.a0 * q.CD * UT * q.depth, c = 0.26 * q.width * q.depth * C.G * C.BETA * Math.pow(q.depth, 3) / (48 * KM), wm = 2 * q.a0 * q.CD * UT / q.Sc;
  const gamma = Math.cbrt(Q * wm * q.width / (c * c));          // d(S^(2/3))/dx = -(2/3) gamma
  let sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0, n = 0, ratioMin = Infinity;
  for (let i = 0; i < 75; i++) { const s = q.fu * m.Su[i] + (1 - q.fu) * m.Sl[i]; if (s > 8 && s < 32) { const y = Math.pow(s, 2 / 3), x = m.xc[i]; sx += x; sy += y; sxx += x * x; sxy += x * y; syy += y * y; n++; ratioMin = Math.min(ratioMin, m.Qex[i] / Q); } }
  const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx), r2 = Math.pow(n * sxy - sx * sy, 2) / ((n * sxx - sx * sx) * (n * syy - sy * sy));
  check('exchange-dominated estuary follows Chatwin\'s solution (shape)', r2 > 0.995, 'salinity^(2/3) against distance: r² = ' + f(r2, 4));
  check('exchange-dominated estuary follows Chatwin\'s solution (slope)', Math.abs(slope / (-(2 / 3) * gamma) - 1) < 0.15, 'slope ' + (slope * 1e6).toFixed(2) + ', theory ' + (-(2 / 3) * gamma * 1e6).toFixed(2) + ' (×10⁻⁶ per m); exchange is at least ' + f(ratioMin, 0) + '× the river flow there');
}

/* 6. Surface heating: one isolated water column against a separate integration of the same equations. */
{
  const p = { river: 0, tidalRange: 0, exchangeOn: false, mixingOn: false, dispersionOn: false, oceanT: 22, airT: 18, solar: 220 };
  const m = new M(40, p); const i = 30, q = m.p, hU = q.fu * q.depth, hL = (1 - q.fu) * q.depth;
  let Tu = m.Tu[i], Tl = m.Tl[i], t = 0; const dt = 5, days = 6;
  const sun = (tt) => { const s = Math.sin(2 * Math.PI * (tt / 86400 - 0.25)); return s > 0 ? q.solar * Math.PI * s : 0; };
  run(m, days);
  while (t < m.t - 1e-6) { const h = Math.min(dt, m.t - t), k1 = (sun(t) - q.lambda * (Tu - q.airT)) / (C.RHO * C.CP * hU), Tm = Tu + 0.5 * h * k1, k2 = (sun(t + 0.5 * h) - q.lambda * (Tm - q.airT)) / (C.RHO * C.CP * hU);
    Tu += h * k2; t += h; if (Tu < Tl) Tu = Tl = (hU * Tu + hL * Tl) / (hU + hL); }
  check('heating and night-time convection match an independent integration', Math.abs(m.Tu[i] - Tu) < 0.02 && Math.abs(m.Tl[i] - Tl) < 0.02, 'surface ' + f(m.Tu[i], 3) + ' vs ' + f(Tu, 3) + ' °C, deep ' + f(m.Tl[i], 3) + ' vs ' + f(Tl, 3) + ' °C after ' + days + ' days');
  let s = 0; const n = 86400; for (let k = 0; k < n; k++) s += m.solarFlux(k + 0.5) / n;
  check('sunshine averages to the set value over a day', Math.abs(s / q.solar - 1) < 1e-4, f(s, 2) + ' against ' + q.solar + ' W/m²');
}

/* 7. Tidal averaging: with springs and neaps running, the averaged flow should be the river flow everywhere. */
{
  const m = new M(40, { springNeap: 0.4 }); run(m, 20); let worst = 0;
  for (let k = 0; k < 400; k++) { run(m, 0.02); for (let j = 0; j <= 40; j++) worst = Math.max(worst, Math.abs(m.mean.Qbt[j] + m.p.river)); }
  let peak = 0; for (let j = 0; j <= 40; j++) peak = Math.max(peak, Math.abs(m.Qbt[j]));
  check('tidal averaging removes the tide, springs and neaps included', worst < 0.02 * 6000, 'averaged flow is within ' + f(worst, 1) + ' m³/s of the river flow (tidal flow peaks near ' + f(peak, 0) + ' m³/s)');
}

/* 8. Salinity and temperature stay within the range of their sources through a flood and a spring-neap cycle. */
{
  const m = new M(40, { springNeap: 0.4 }); let lo = Infinity, hi = -Infinity, tlo = Infinity, thi = -Infinity;
  const n = Math.round(40 * 86400 / m.dt);
  for (let k = 0; k < n; k++) { const d = m.t / 86400; m.p.river = d > 15 && d < 17 ? 900 : 150; m.step();
    if (k % 20 === 0) for (let i = 0; i < 40; i++) { lo = Math.min(lo, m.Su[i], m.Sl[i]); hi = Math.max(hi, m.Su[i], m.Sl[i]); tlo = Math.min(tlo, m.Tu[i], m.Tl[i]); thi = Math.max(thi, m.Tu[i], m.Tl[i]); } }
  check('no overshoots: salinity stays between river and ocean values', lo > -1e-9 && hi < 35 + 1e-9, f(lo, 6) + ' to ' + f(hi, 6));
  check('no overshoots: temperature stays between its sources and the equilibrium', tlo > 16 - 1e-6 && thi < 31.5, f(tlo, 2) + ' to ' + f(thi, 2) + ' °C (river 16, ocean 20, equilibrium 25, peak afternoon surface warming above that)');
}

console.log(failed ? '\n' + failed + ' check(s) FAILED' : '\nAll checks passed');
process.exit(failed ? 1 : 0);
