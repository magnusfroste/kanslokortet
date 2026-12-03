#!/usr/bin/env node
/* verify.cjs – kontrollerar Känslokortet utan webbläsare.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.KK;
let fel = 0, n = 0;
function ok(v, msg) { n += 1; if (!v) { fel += 1; console.log('FEL:', msg); } }

ok(D.nivaer.length === 3, 'tre nivåer');
const alla = D.nivaer.flatMap(nv => nv.uppgifter);
ok(alla.length === 15, '15 uppgifter, fick ' + alla.length);
D.nivaer.forEach((nv, i) => ok(nv.uppgifter.length === 5, 'nivå ' + (i + 1) + ' har fem uppgifter'));
ok(D.ANTAL === 15, 'ANTAL = 15');

const fragor = new Set();
alla.forEach((u, i) => {
  ok(typeof u.fraga === 'string' && u.fraga.endsWith('?'), 'uppgift ' + (i + 1) + ' fråga slutar med ?');
  ok(!fragor.has(u.fraga), 'uppgift ' + (i + 1) + ' fråga är unik');
  fragor.add(u.fraga);
  ok(u.alt.length === 3, 'uppgift ' + (i + 1) + ' har tre kort');
  ok(Number.isInteger(u.ratt) && u.ratt >= 0 && u.ratt < 3, 'uppgift ' + (i + 1) + ' rätt index');
  ok(u.svar.length === 3, 'uppgift ' + (i + 1) + ' har tre svar');
  const texter = new Set();
  u.alt.forEach((a, k) => {
    ok(a.t && a.t.trim().length > 1, 'uppgift ' + (i + 1) + ' kort ' + (k + 1) + ' har text');
    ok(a.ikon, 'uppgift ' + (i + 1) + ' kort ' + (k + 1) + ' har ikon');
    ok(!texter.has(a.t), 'uppgift ' + (i + 1) + ' korten är olika');
    texter.add(a.t);
    ok(u.svar[k] && u.svar[k].length > 10, 'uppgift ' + (i + 1) + ' svar ' + (k + 1) + ' är en mening');
  });
  ok(u.hint && u.hint.length > 10, 'uppgift ' + (i + 1) + ' har ledtråd');
  ok(u.scen && u.scen.namn && u.scen.kansla && u.scen.prop, 'uppgift ' + (i + 1) + ' har scen');
  ok(['ledsen', 'arg', 'radd', 'glad', 'utanfor'].includes(u.scen.kansla), 'uppgift ' + (i + 1) + ' känsla');
  /* frågan får inte avslöja vilket kort som är rätt */
  ok(!u.fraga.toLowerCase().includes(u.alt[u.ratt].t.toLowerCase()), 'uppgift ' + (i + 1) + ' frågan avslöjar inte svaret');
});

/* röst: varje mening appen säger har en fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sagt = new Set(Object.values(D.FRASER));
D.nivaer.forEach(nv => {
  sagt.add(nv.intro);
  nv.uppgifter.forEach(u => { sagt.add(u.fraga); u.svar.forEach(s => sagt.add(s)); sagt.add(u.hint); });
});
sagt.forEach(t => {
  ok(ROST[t], 'röst saknas: ' + t.slice(0, 50));
  if (ROST[t]) ok(fs.existsSync(path.join(__dirname, 'public/ljud', ROST[t] + '.mp3')), 'mp3 saknas: ' + t.slice(0, 40));
});
ok(Object.keys(ROST).length === sagt.size, 'lines.js har exakt appens meningar (' + Object.keys(ROST).length + '/' + sagt.size + ')');
ok(stemmer.length === sagt.size, 'stemmer.json täcker alla meningar');

/* kodkrav */
const app = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
ok(!/speechSynthesis/.test(app + index), 'ingen talsyntes i koden');
ok(index.indexOf('ljud/lines.js') < index.indexOf('ljud/rosten.js'), 'lines.js laddas före rosten.js');
ok(index.includes('https://www.skolappar.org/kotten.js'), 'kodsnutten finns');
ok(index.includes('SH.1-3.1.3'), 'Lgr22-punkt finns');
const citat = 'Samtal om och reflektion över moraliska frågor och livsfrågor med betydelse för eleven, till exempel kamratskap, könsroller och döden.';
ok(index.includes(citat), 'Lgr22-citatet är ordagrant');

console.log(n + ' kontroller, ' + fel + ' fel');
process.exit(fel ? 1 : 0);
