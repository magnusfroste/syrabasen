/* app.js – Syrabasen. pH-skalan, indikatorer och neutralisation, kemi åk 7–9
   (Lgr22 KE.7-9.1.2). Allt ritas i kod, ingen bildfil och ingen talsyntes –
   bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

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

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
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

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'phskala') ritaSkala(w, h);
  else if (typ === 'indikator') ritaIndikator(w, h);
  else ritaNeutralisation(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Nivå 1: pH-skalan 0–14 som ett färgband med siffror och tre exempel. */
function ritaSkala(w, h) {
  const v = Math.min(w * 0.86, 780);
  const x0 = (w - v) / 2;
  const bandH = Math.min(h * 0.16, 78);
  const y0 = h * 0.22;
  const steg = v / 15;
  const farger = ['#C0392B', '#CB4335', '#D35400', '#DC7633', '#E67E22', '#E59866', '#E8C39E',
    '#7FB069', '#A9C48B', '#9CC0A5', '#7FA8C9', '#4E8FB0', '#3A7CA5', '#2B6E8C', '#1F5B75'];
  for (let k = 0; k <= 14; k += 1) {
    ctx.fillStyle = farger[k];
    ctx.fillRect(x0 + k * steg, y0, steg + 1, bandH);
  }
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2;
  ctx.strokeRect(x0, y0, v, bandH);
  for (let k = 0; k <= 14; k += 1) {
    text(String(k), x0 + (k + 0.5) * steg, y0 + bandH + 20, Math.min(steg * 0.62, 20), '#2C2A26');
  }
  text('surt', x0 + v * 0.17, y0 - 22, Math.min(w * 0.030, 22), '#C0392B');
  text('neutralt', x0 + v * 0.47, y0 - 22, Math.min(w * 0.030, 22), '#5C7A4A');
  text('basiskt', x0 + v * 0.83, y0 - 22, Math.min(w * 0.030, 22), '#2B6E8C');

  /* tre exempel under skalan, placerade vid sitt pH */
  const ex = [
    { namn: 'Citron', ph: 2, farg: '#F2C14E' },
    { namn: 'Rent vatten', ph: 7, farg: '#7FB6CF' },
    { namn: 'Tvål', ph: 10, farg: '#B39DDB' }
  ];
  const ey = y0 + bandH + Math.min(h * 0.20, 100);
  ex.forEach(function (e) {
    const cx = x0 + (e.ph + 0.5) * steg;
    ctx.strokeStyle = '#8A8377'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, y0 + bandH + 30); ctx.lineTo(cx, ey - 26); ctx.stroke();
    ctx.fillStyle = e.farg;
    ctx.beginPath(); ctx.arc(cx, ey, Math.min(w * 0.026, 22), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 1.5; ctx.stroke();
    text(e.namn, cx, ey + 34, Math.min(w * 0.024, 19), '#2C2A26');
    text('pH ' + e.ph, cx, ey + 56, Math.min(w * 0.021, 17), '#6B6558');
  });
}

/* Nivå 2: tre bägare med lackmuspapper i ättika, vatten och tvålvatten. */
function ritaIndikator(w, h) {
  const bw = Math.min(w * 0.20, 150), bh = Math.min(h * 0.34, 150);
  const bas = h * 0.74;
  const glas = [
    { namn: 'Ättika', farg: '#D9534F', papper: '#D9534F', text: 'surt' },
    { namn: 'Vatten', farg: '#BFE0EE', papper: '#8E7CC3', text: 'neutralt' },
    { namn: 'Tvålvatten', farg: '#9FC5E8', papper: '#3A7CA5', text: 'basiskt' }
  ];
  const mellan = w * 0.28;
  const x0 = (w - (glas.length - 1) * mellan) / 2;
  glas.forEach(function (g, k) {
    const x = x0 + k * mellan;
    const y = bas - bh;
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.beginPath();
    ctx.moveTo(x - bw / 2, y);
    ctx.lineTo(x + bw / 2, y);
    ctx.lineTo(x + bw * 0.40, bas);
    ctx.lineTo(x - bw * 0.40, bas);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = g.farg;
    ctx.beginPath();
    ctx.moveTo(x - bw * 0.47, y + bh * 0.34);
    ctx.lineTo(x + bw * 0.47, y + bh * 0.34);
    ctx.lineTo(x + bw * 0.40, bas - 4);
    ctx.lineTo(x - bw * 0.40, bas - 4);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - bw / 2, y); ctx.lineTo(x - bw * 0.40, bas);
    ctx.lineTo(x + bw * 0.40, bas); ctx.lineTo(x + bw / 2, y);
    ctx.stroke();
    ctx.fillStyle = g.papper;
    ctx.fillRect(x - 9, y - bh * 0.30, 18, bh * 0.78);
    ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 9, y - bh * 0.30, 18, bh * 0.78);
    text(g.namn, x, bas + 26, Math.min(w * 0.024, 20), '#2C2A26');
    text(g.text, x, bas + 50, Math.min(w * 0.021, 17), '#6B6558');
  });
  text('Lackmuspapper i tre vätskor', w / 2, h * 0.12, Math.min(w * 0.028, 21), '#2C2A26');
}

/* Nivå 3: syra + bas → salt + vatten, med H⁺ och OH⁻ som möts. */
function ritaNeutralisation(w, h) {
  const cy = h * 0.50;
  const fx = w * 0.13, fy = cy - 46;
  ctx.fillStyle = '#F4EBD8';
  ctx.beginPath(); ctx.roundRect(fx - 30, fy, 60, 92, 10); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#D9534F';
  ctx.fillRect(fx - 24, fy + 40, 48, 46);
  ctx.fillStyle = '#8A8377';
  ctx.fillRect(fx - 10, fy - 18, 20, 20);
  text('syra', fx, fy + 118, Math.min(w * 0.026, 20), '#C0392B');
  text('H⁺', fx, fy + 66, Math.min(w * 0.030, 24), '#fff');

  const bx = w * 0.87, by = cy - 46;
  ctx.fillStyle = '#F4EBD8';
  ctx.beginPath(); ctx.roundRect(bx - 30, by, 60, 92, 10); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#3A7CA5';
  ctx.fillRect(bx - 24, by + 40, 48, 46);
  ctx.fillStyle = '#8A8377';
  ctx.fillRect(bx - 10, by - 18, 20, 20);
  text('bas', bx, by + 118, Math.min(w * 0.026, 20), '#2B6E8C');
  text('OH⁻', bx, by + 66, Math.min(w * 0.027, 22), '#fff');

  function pil(x1, y1, x2, y2, farg) {
    ctx.strokeStyle = farg; ctx.fillStyle = farg; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const a = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - Math.cos(a - 0.4) * 14, y2 - Math.sin(a - 0.4) * 14);
    ctx.lineTo(x2 - Math.cos(a + 0.4) * 14, y2 - Math.sin(a + 0.4) * 14);
    ctx.closePath(); ctx.fill();
  }
  pil(fx + 38, cy - 20, w * 0.42, cy - 20, '#C0392B');
  pil(bx - 38, cy + 6, w * 0.58, cy + 6, '#2B6E8C');

  const mx = w / 2, mw = Math.min(w * 0.22, 170), mh = Math.min(h * 0.30, 130);
  const mbas = cy + mh * 0.55;
  ctx.fillStyle = 'rgba(255,255,255,.6)';
  ctx.beginPath();
  ctx.moveTo(mx - mw / 2, mbas - mh);
  ctx.lineTo(mx + mw / 2, mbas - mh);
  ctx.lineTo(mx + mw * 0.42, mbas);
  ctx.lineTo(mx - mw * 0.42, mbas);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2C2A26'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = S.ratt ? '#EAF3E4' : '#EFE7D6';
  ctx.beginPath();
  ctx.moveTo(mx - mw * 0.47, mbas - mh * 0.48);
  ctx.lineTo(mx + mw * 0.47, mbas - mh * 0.48);
  ctx.lineTo(mx + mw * 0.42, mbas - 4);
  ctx.lineTo(mx - mw * 0.42, mbas - 4);
  ctx.closePath(); ctx.fill();
  text('salt + vatten', mx, mbas + 26, Math.min(w * 0.024, 20), '#2C2A26');

  ctx.fillStyle = '#FFFFFF';
  [[-26, -18], [-10, -26], [6, -16], [22, -24]].forEach(function (p) {
    ctx.beginPath();
    ctx.roundRect(mx + p[0] - 7, mbas - mh - 34 + p[1], 14, 14, 3);
    ctx.fill();
    ctx.strokeStyle = '#8A8377'; ctx.lineWidth = 1.5; ctx.stroke();
  });
  ctx.fillStyle = '#7FB6CF';
  ctx.beginPath();
  ctx.moveTo(mx + 48, mbas - mh - 46);
  ctx.quadraticCurveTo(mx + 62, mbas - mh - 22, mx + 48, mbas - mh - 18);
  ctx.quadraticCurveTo(mx + 34, mbas - mh - 22, mx + 48, mbas - mh - 46);
  ctx.fill();

  text('syra + bas', w / 2, h * 0.12, Math.min(w * 0.030, 24), '#2C2A26');
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
