/* app.js – Känslokortet. Perspektivtagande och socialt samspel, åk 1–3
   (Lgr22 SH.1-3.1.3). Allt ritas i kod, ingen bildfil, ingen talsyntes –
   bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.KK;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], ljud: true, fel: 0, hintad: false,
  klar: false, svarat: false, samling: 0, tur: 0
};

let duk, ctx, scen;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- små ikoner till korten ---------- */
function ikon(k) {
  const s = 'fill="none" stroke="#2E7D6E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const inre = {
    hjalpa: '<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z" ' + s + '/>',
    skratta: '<circle cx="12" cy="12" r="8.5" ' + s + '/><path d="M8.5 14.5q3.5 3.5 7 0" ' + s + '/><circle cx="9" cy="10" r=".9" fill="#2E7D6E"/><circle cx="15" cy="10" r=".9" fill="#2E7D6E"/>',
    ga: '<path d="M4 12h13M13 7l5 5-5 5" ' + s + '/>',
    prata: '<path d="M4 6h16v10H9l-5 4z" ' + s + '/>',
    retas: '<path d="M4 6h16v9H9l-5 4z" ' + s + '/><path d="M9 10l3 3M12 10l-3 3" ' + s + '/>',
    vuxen: '<circle cx="12" cy="7" r="3" ' + s + '/><path d="M6 21v-4a6 6 0 0 1 12 0v4" ' + s + '/>',
    bjuda: '<path d="M4 12h9a2.5 2.5 0 0 1 0 5H8" ' + s + '/><path d="M13 12l4-4 4 4" ' + s + '/>',
    ta: '<path d="M7 13V6a1.7 1.7 0 0 1 3.4 0v5M10.4 11V4.5a1.7 1.7 0 0 1 3.4 0V11M13.8 11V6a1.7 1.7 0 0 1 3.4 0v8a6 6 0 0 1-6 6H9a5 5 0 0 1-4-2l-2-3" ' + s + '/>',
    turas: '<path d="M4 9a7 7 0 0 1 12-3l3 3M20 15a7 7 0 0 1-12 3l-3-3" ' + s + '/><path d="M19 3v6h-6M5 21v-6h6" ' + s + '/>',
    elakt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z" ' + s + '/>',
    arg: '<circle cx="12" cy="12" r="8.5" ' + s + '/><path d="M8 9l3 1.5M16 9l-3 1.5M8.5 16q3.5-3 7 0" ' + s + '/>',
    kasta: '<circle cx="8" cy="16" r="3" ' + s + '/><path d="M11 13L19 5M14 4h6v6" ' + s + '/>',
    lyssna: '<path d="M7 10a5 5 0 0 1 10 0c0 3-3 3.5-3 6a3 3 0 0 1-6 0" ' + s + '/><path d="M10 10a2 2 0 0 1 4 0" ' + s + '/>',
    titta: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" ' + s + '/><circle cx="12" cy="12" r="2.6" ' + s + '/>',
    filma: '<rect x="3" y="7" width="12" height="10" rx="2" ' + s + '/><path d="M15 10l5-3v10l-5-3z" ' + s + '/>',
    stanna: '<path d="M7 11V6a1.8 1.8 0 0 1 3.6 0v4M10.6 10V4.6a1.8 1.8 0 0 1 3.6 0V10M14.2 10V6.4a1.8 1.8 0 0 1 3.6 0V15a6 6 0 0 1-6 6H10a5 5 0 0 1-4-2l-3-4" ' + s + '/>',
    krama: '<circle cx="8" cy="7" r="2.6" ' + s + '/><circle cx="16" cy="7" r="2.6" ' + s + '/><path d="M4 20c0-4 2-7 4-7s4 3 4 7M12 20c0-4 2-7 4-7s4 3 4 7" ' + s + '/>',
    sitta: '<path d="M6 4v9h9M6 13v7M15 9h4v8" ' + s + '/>',
    visa: '<path d="M12 21V4M12 5h7l-2 3 2 3h-7" ' + s + '/><path d="M5 21h14" ' + s + '/>'
  }[k] || '<circle cx="12" cy="12" r="8" ' + s + '/>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + inre + '</svg>';
}

/* ---------- scenen ---------- */
function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function uppgift() { return D.nivaer[S.niva].uppgifter[S.i]; }
function niva() { return D.nivaer[S.niva]; }

function ritaBarn(x, mark, s, f) {
  const hud = f.hud || '#F2C9A0';
  const troja = f.troja || '#2E7D6E';
  const byxa = '#4A5A6A';
  ctx.save();
  ctx.translate(x, mark);
  /* ben */
  ctx.strokeStyle = byxa; ctx.lineWidth = s * 0.11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * 0.13, -s * 0.30); ctx.lineTo(-s * 0.17, 0);
  ctx.moveTo(s * 0.13, -s * 0.30); ctx.lineTo(s * 0.17, 0); ctx.stroke();
  /* kropp */
  ctx.fillStyle = troja;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-s * 0.22, -s * 0.72, s * 0.44, s * 0.46, s * 0.14);
  else ctx.rect(-s * 0.22, -s * 0.72, s * 0.44, s * 0.46);
  ctx.fill();
  /* armar */
  ctx.strokeStyle = troja; ctx.lineWidth = s * 0.1;
  ctx.beginPath(); ctx.moveTo(-s * 0.2, -s * 0.66); ctx.lineTo(-s * 0.33, -s * 0.44);
  ctx.moveTo(s * 0.2, -s * 0.66); ctx.lineTo(s * 0.33, -s * 0.44); ctx.stroke();
  /* huvud */
  ctx.fillStyle = hud;
  ctx.beginPath(); ctx.arc(0, -s * 0.9, s * 0.21, 0, Math.PI * 2); ctx.fill();
  /* hår: olika silhuetter så barnen går att skilja */
  ctx.fillStyle = f.har || '#4A3527';
  if (f.frisyr === 'knut') {
    ctx.beginPath(); ctx.arc(0, -s * 0.98, s * 0.215, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -s * 1.13, s * 0.09, 0, Math.PI * 2); ctx.fill();
  } else if (f.frisyr === 'lugg') {
    ctx.beginPath(); ctx.arc(0, -s * 0.95, s * 0.215, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-s * 0.18, -s * 0.86, s * 0.08, s * 0.16, 0, 0, Math.PI * 2); ctx.fill();
  } else if (f.frisyr === 'spret') {
    for (let k = -2; k <= 2; k += 1) {
      ctx.beginPath();
      ctx.moveTo(k * s * 0.07, -s * 1.02);
      ctx.lineTo(k * s * 0.09, -s * 1.16);
      ctx.lineTo(k * s * 0.07 + s * 0.05, -s * 1.0);
      ctx.fill();
    }
  } else {
    ctx.beginPath(); ctx.arc(0, -s * 0.96, s * 0.215, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
  }
  /* ansikte */
  const k = f.kansla || 'glad';
  ctx.fillStyle = '#2C2A26';
  const ex = s * 0.075, ey = -s * 0.91;
  if (k === 'radd') {
    ctx.beginPath(); ctx.arc(-ex, ey, s * 0.035, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, s * 0.035, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -s * 0.815, s * 0.045, s * 0.055, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7A3B33'; ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(-ex, ey, s * 0.022, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, s * 0.022, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7A3B33'; ctx.lineWidth = s * 0.022; ctx.lineCap = 'round';
    ctx.beginPath();
    if (k === 'ledsen' || k === 'utanfor') ctx.arc(0, -s * 0.79, s * 0.06, Math.PI * 1.15, Math.PI * 1.85);
    else if (k === 'arg') ctx.arc(0, -s * 0.80, s * 0.05, Math.PI * 1.85, Math.PI * 1.15, true);
    else ctx.arc(0, -s * 0.85, s * 0.06, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  if (k === 'arg') {
    ctx.strokeStyle = '#5A3A28'; ctx.lineWidth = s * 0.025;
    ctx.beginPath(); ctx.moveTo(-ex - s * 0.05, ey - s * 0.06); ctx.lineTo(-ex + s * 0.04, ey - s * 0.03);
    ctx.moveTo(ex + s * 0.05, ey - s * 0.06); ctx.lineTo(ex - s * 0.04, ey - s * 0.03); ctx.stroke();
  }
  if (k === 'ledsen') {
    ctx.fillStyle = '#7FB7D8';
    ctx.beginPath(); ctx.ellipse(-ex - s * 0.01, ey + s * 0.05, s * 0.018, s * 0.03, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function ritaProp(key, cx, cy, s) {
  ctx.save();
  ctx.lineWidth = Math.max(2, s * 0.02);
  ctx.strokeStyle = '#8A7A62';
  if (key === 'glass') {
    ctx.fillStyle = '#F6E3C4';
    ctx.beginPath(); ctx.moveTo(cx - s * 0.05, cy - s * 0.12); ctx.lineTo(cx + s * 0.05, cy - s * 0.12);
    ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E7A9BF';
    ctx.beginPath(); ctx.arc(cx, cy - s * 0.15, s * 0.055, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E7A9BF';
    ctx.beginPath(); ctx.ellipse(cx + s * 0.12, cy - s * 0.005, s * 0.03, s * 0.012, 0, 0, Math.PI * 2); ctx.fill();
  } else if (key === 'bank') {
    ctx.fillStyle = '#C9A06A';
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(cx - s * 0.16, cy - s * 0.09, s * 0.32, s * 0.045, 3); ctx.fill(); }
    ctx.fillRect(cx - s * 0.12, cy - s * 0.045, s * 0.02, s * 0.05);
    ctx.fillRect(cx + s * 0.10, cy - s * 0.045, s * 0.02, s * 0.05);
  } else if (key === 'glasogon') {
    ctx.beginPath(); ctx.arc(cx - s * 0.04, cy - s * 0.02, s * 0.03, 0, Math.PI * 2);
    ctx.arc(cx + s * 0.04, cy - s * 0.02, s * 0.03, 0, Math.PI * 2);
    ctx.moveTo(cx - s * 0.01, cy - s * 0.02); ctx.lineTo(cx + s * 0.01, cy - s * 0.02); ctx.stroke();
  } else if (key === 'klossar') {
    ctx.fillStyle = '#E8B94A'; ctx.fillRect(cx - s * 0.09, cy - s * 0.04, s * 0.045, s * 0.04);
    ctx.fillStyle = '#B5446E'; ctx.fillRect(cx - s * 0.03, cy - s * 0.04, s * 0.045, s * 0.04);
    ctx.fillStyle = '#5E8C4A'; ctx.save(); ctx.translate(cx + s * 0.03, cy - s * 0.02); ctx.rotate(0.5);
    ctx.fillRect(0, 0, s * 0.045, s * 0.04); ctx.restore();
  } else if (key === 'boll') {
    ctx.fillStyle = '#E8B94A'; ctx.beginPath(); ctx.arc(cx, cy - s * 0.03, s * 0.045, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (key === 'gunga') {
    ctx.strokeStyle = '#8A7A62';
    ctx.beginPath(); ctx.moveTo(cx - s * 0.1, cy - s * 0.2); ctx.lineTo(cx, cy - s * 0.03);
    ctx.moveTo(cx + s * 0.1, cy - s * 0.2); ctx.lineTo(cx, cy - s * 0.03); ctx.stroke();
    ctx.strokeStyle = '#5A4A38'; ctx.lineWidth = s * 0.03;
    ctx.beginPath(); ctx.moveTo(cx - s * 0.2, cy - s * 0.2); ctx.lineTo(cx + s * 0.2, cy - s * 0.2); ctx.stroke();
  } else if (key === 'penna') {
    ctx.save(); ctx.translate(cx, cy - s * 0.03); ctx.rotate(-0.5);
    ctx.fillStyle = '#E8B94A'; ctx.fillRect(-s * 0.015, -s * 0.09, s * 0.03, s * 0.14);
    ctx.fillStyle = '#2C2A26'; ctx.beginPath(); ctx.moveTo(-s * 0.015, s * 0.05); ctx.lineTo(s * 0.015, s * 0.05);
    ctx.lineTo(0, s * 0.085); ctx.closePath(); ctx.fill(); ctx.restore();
  } else if (key === 'telefon') {
    ctx.fillStyle = '#4A5A6A';
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(cx - s * 0.045, cy - s * 0.09, s * 0.09, s * 0.16, 4); ctx.fill(); }
    ctx.fillStyle = '#8FC7BA'; ctx.fillRect(cx - s * 0.033, cy - s * 0.075, s * 0.066, s * 0.12);
  } else if (key === 'spel') {
    ctx.fillStyle = '#F6E7ED'; ctx.fillRect(cx - s * 0.11, cy - s * 0.07, s * 0.22, s * 0.09);
    ctx.strokeRect(cx - s * 0.11, cy - s * 0.07, s * 0.22, s * 0.09);
    ctx.fillStyle = '#B5446E'; ctx.beginPath(); ctx.arc(cx - s * 0.04, cy - s * 0.025, s * 0.02, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2E7D6E'; ctx.beginPath(); ctx.arc(cx + s * 0.05, cy - s * 0.025, s * 0.02, 0, Math.PI * 2); ctx.fill();
  } else if (key === 'jordglob') {
    ctx.fillStyle = '#8FC7BA'; ctx.beginPath(); ctx.arc(cx, cy - s * 0.04, s * 0.055, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2E7D6E'; ctx.beginPath(); ctx.arc(cx, cy - s * 0.04, s * 0.055, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#8A7A62'; ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.015); ctx.lineTo(cx, cy + s * 0.06); ctx.stroke();
  } else if (key === 'tvabar') {
    ritaBarn(cx - s * 0.08, cy, s * 0.45, { kansla: 'arg', frisyr: 'spret', troja: '#B5446E', hud: '#F2C9A0' });
    ritaBarn(cx + s * 0.08, cy, s * 0.45, { kansla: 'arg', frisyr: 'lugg', troja: '#E8B94A', hud: '#C98A5A' });
  } else if (key === 'hand') {
    ctx.fillStyle = '#F2C9A0'; ctx.strokeStyle = '#C9A06A';
    ctx.beginPath(); ctx.arc(cx, cy - s * 0.03, s * 0.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (key === 'pratbubbla') {
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#8A7A62';
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(cx - s * 0.1, cy - s * 0.12, s * 0.2, s * 0.1, 6); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(cx - s * 0.02, cy - s * 0.02); ctx.lineTo(cx - s * 0.05, cy + s * 0.03);
    ctx.lineTo(cx + s * 0.02, cy - s * 0.02); ctx.fillStyle = '#fff'; ctx.fill();
  } else if (key === 'lykta') {
    ctx.strokeStyle = '#8A7A62'; ctx.beginPath(); ctx.arc(cx, cy - s * 0.14, s * 0.02, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#E8B94A'; ctx.fillRect(cx - s * 0.045, cy - s * 0.12, s * 0.09, s * 0.1);
    ctx.strokeRect(cx - s * 0.045, cy - s * 0.12, s * 0.09, s * 0.1);
  } else if (key === 'bricka') {
    ctx.fillStyle = '#C9A06A'; ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.02, s * 0.11, s * 0.035, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FBF7EF'; ctx.beginPath(); ctx.arc(cx - s * 0.03, cy - s * 0.04, s * 0.03, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5E8C4A'; ctx.beginPath(); ctx.arc(cx + s * 0.03, cy - s * 0.045, s * 0.025, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);
  const u = uppgift();
  const mark = h * 0.82;
  const s = Math.min(h * 0.62, w * 0.30, 240);
  /* golv */
  ctx.strokeStyle = '#E3D9C7'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(w * 0.06, mark + 2); ctx.lineTo(w * 0.94, mark + 2); ctx.stroke();
  const annan = u.scen.namn !== 'du';
  const kx = w * 0.3, dx = w * 0.68;
  const f1 = annan
    ? { kansla: u.scen.kansla, frisyr: 'knut', troja: '#E8B94A', hud: '#F2C9A0' }
    : { kansla: 'glad', frisyr: 'knut', troja: '#E8B94A', hud: '#F2C9A0' };
  const f2 = annan
    ? { kansla: 'glad', frisyr: 'spret', troja: '#2E7D6E', hud: '#C98A5A' }
    : { kansla: u.scen.kansla, frisyr: 'spret', troja: '#2E7D6E', hud: '#C98A5A' };
  ritaBarn(annan ? kx : dx, mark, s, annan ? f1 : f2);
  ritaBarn(annan ? dx : kx, mark, s, annan ? f2 : f1);
  ritaProp(u.scen.prop, w * 0.5, mark, s);
  /* namn under den som är i fokus */
  ctx.fillStyle = '#6E6758';
  ctx.font = '600 ' + Math.max(13, Math.min(18, s * 0.09)) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center';
  const namn = u.scen.namn === 'du' ? 'du' : u.scen.namn;
  ctx.fillText(namn, annan ? kx : dx, mark + 24);
  ctx.textAlign = 'left';
}

/* ---------- uppgiften ---------- */
function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function visaKort() {
  const u = uppgift();
  const box = $('#svar');
  box.innerHTML = '';
  u.alt.forEach(function (a, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kort';
    b.dataset.k = String(k);
    b.innerHTML = ikon(a.ikon) + '<span>' + a.t + '</span>';
    b.addEventListener('click', function () { kolla(k); });
    box.appendChild(b);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0;
  S.hintad = false;
  S.klar = false;
  S.svarat = false;
  S.tur += 1;
  $('#fragText').textContent = u.fraga;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#kotte').innerHTML = kotten('tanker');
  visaKort();
  visaPrickar();
  layout();
  if (!tyst) tala(u.fraga);
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(true);
  if (!tyst) {
    let sagt = false;
    const fragaNu = function () {
      if (sagt) return;
      sagt = true;
      if (S.niva === nr && S.i === 0 && !S.klar) tala(uppgift().fraga);
    };
    tala(niva().intro);
    window.__rostNar(fragaNu); /* frågan när rösten har läst klart introt */
  }
}

function kolla(k) {
  if (S.klar || S.svarat) return;
  const u = uppgift();
  const ratt = k === u.ratt;
  const kort = $('#svar').querySelectorAll('.kort');
  if (ratt) {
    S.klar = true;
    S.svarat = true;
    if (S.fel === 0) S.stjarnor[S.niva] += 1;
    S.samling += 1;
    $('#stjarnText').textContent = S.stjarnor[S.niva];
    kort[k].classList.add('ratt');
    kort.forEach(function (b) { b.disabled = true; });
    $('#svarText').textContent = u.svar[k];
    $('#svarText').className = 'ratt';
    $('#kotte').innerHTML = kotten('firar');
    $('#kotte').className = 'hopp';
    tala(u.svar[k]);
    skicka('round_done', Math.round((S.samling / D.ANTAL) * 100));
    layout();
    /* vidare först när rösten har läst klart – och bara om barnet är kvar på samma bild */
    const tur = S.tur;
    setTimeout(function () {
      if (tur !== S.tur) return;
      $('#kotte').className = '';
      $('#kotte').innerHTML = kotten('glad');
      window.__rostNar(function () {
        if (tur !== S.tur) return;
        if ($('#spel').hidden) return;
        if (!S.klar) return;
        S.i += 1;
        if (S.i >= niva().uppgifter.length) return klartNiva();
        startaBild();
      });
    }, 2200);
  } else {
    S.fel += 1;
    kort[k].classList.add('fel');
    $('#svarText').textContent = u.svar[k];
    $('#svarText').className = 'fel';
    $('#kotte').innerHTML = kotten('tanker');
    tala(u.svar[k]);
    if (S.fel >= 2 && !S.hintad) {
      S.hintad = true;
      kort[u.ratt].classList.add('hint');
      $('#svarText').textContent = u.hint;
      tala(u.hint);
      skicka('hint');
    }
    setTimeout(function () { kort[k].classList.remove('fel'); }, 700);
  }
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    D.ANTAL + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
  if (sista) skicka('round_done', 100);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#kotte').innerHTML = kotten('glad');
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0);
    } else {
      startaNiva(n2);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    const n = parseInt(ev.key, 10);
    if (n >= 1 && n <= 3) { kolla(n - 1); ev.preventDefault(); }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, kolla: kolla, niva: niva,
    uppgift: uppgift, kotten: kotten, rita: function () { layout(); }
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
