/* ==========================================================================
   edificio-3d.js — l'edificio di F.R. in 3D (prototipo 3 del nuovo sito, 2026-11-28).

   Lo stile è quello di un taccuino di Leonardo: superfici color carta, spigoli a grafite, un
   solo colore, il blu. All'inizio l'edificio è chiuso e in trasparenza sotto il titolo; poi i
   piani si staccano, la camera entra nel primo e scende un piano alla volta, dentro le stanze,
   ad altezza d'occhio. Le voci di ogni piano stanno accanto agli oggetti, coi numeri.

   La scena non decide nulla: legge lo stato della storia (window.frStoria, da sito.js), cioè f
   e le regioni libere dello schermo, e lo disegna. Senza WebGL questo modulo non parte e resta
   il disegno fermo della pagina.
   Three.js 0.187.0, copiato dal progetto portfolio-3d con le stesse impronte SHA-256.
   ========================================================================== */
import * as THREE from '../vendor/three/three.module.js';

const storia = window.frStoria;
const palco = document.querySelector('.palco');
if (storia && palco) avvia();

function avvia() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return;   // niente WebGL: resta il disegno fermo
  }
  renderer.setClearColor(0x000000, 0);
  const tela = renderer.domElement;
  tela.className = 'scena3d';
  tela.setAttribute('aria-hidden', 'true');
  palco.querySelector('.palco-titolo').before(tela);
  document.documentElement.classList.add('webgl');
  tela.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    document.documentElement.classList.remove('webgl');
    tela.remove();
    strato.remove();
    fermo = true;
  });

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const morbido = (t) => t * t * (3 - 2 * t);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // --- I colori del taccuino -----------------------------------------------------------

  const COL = {
    carta: 0xF3ECDF, parete: 0xEEE6D7, pavimento: 0xE6DDCB, oggetto: 0xF6F1E8, scuro: 0xD9CFBD,
    grafite: 0x34363B, argento: 0x8C8F94, blu: 0x2C4A72, bluTenue: 0x9FB3CD, schermo: 0xE3EAF3,
  };
  const FONT = '"Geist", system-ui, sans-serif';
  const MONO = '"Geist Mono", ui-monospace, monospace';

  // --- Le texture dipinte su canvas ----------------------------------------------------

  function dipinto(w, h, disegna) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    disegna(g, w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  const css = (n) => `#${n.toString(16).padStart(6, '0')}`;

  const TEX = {
    ombra: dipinto(128, 128, (g, w, h) => {
      const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      r.addColorStop(0, 'rgba(70, 58, 40, 0.28)'); r.addColorStop(0.6, 'rgba(70, 58, 40, 0.1)'); r.addColorStop(1, 'rgba(70, 58, 40, 0)');
      g.fillStyle = r; g.fillRect(0, 0, w, h);
    }),
    targa: dipinto(1024, 280, (g, w, h) => {
      g.fillStyle = css(COL.blu); g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(243, 236, 223, 0.5)'; g.lineWidth = 3; g.strokeRect(18, 18, w - 36, h - 36);
      g.fillStyle = css(COL.carta); g.font = `600 120px ${FONT}`; g.textBaseline = 'middle';
      g.fillText('F.R.', 70, h / 2 + 4);
      g.font = `400 42px ${MONO}`; g.fillText('di Busato Fausto', 380, h / 2 - 34);
      g.fillText('dal 2000 · Novellara', 380, h / 2 + 40);
    }),
    mappa: dipinto(900, 600, (g, w, h) => {
      g.fillStyle = '#F8F3EA'; g.fillRect(0, 0, w, h);
      g.strokeStyle = css(COL.grafite); g.lineWidth = 2;
      // Il Po, in alto, e il confine fra le due province.
      g.beginPath(); g.moveTo(30, 90);
      for (let x = 30; x <= 870; x += 30) g.lineTo(x, 90 + Math.sin(x / 55) * 16);
      g.stroke();
      g.setLineDash([10, 8]); g.beginPath(); g.moveTo(470, 110); g.bezierCurveTo(430, 260, 520, 380, 470, 560); g.stroke(); g.setLineDash([]);
      g.lineWidth = 1; g.strokeStyle = css(COL.argento);
      for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(60 + i * 95, 140); g.lineTo(40 + i * 95, 560); g.stroke(); }
      const luogo = (x, y, nome, forte) => {
        g.fillStyle = forte ? css(COL.blu) : css(COL.grafite);
        g.beginPath(); g.arc(x, y, forte ? 16 : 10, 0, Math.PI * 2); g.fill();
        g.font = `${forte ? 600 : 400} ${forte ? 40 : 34}px ${FONT}`; g.fillText(nome, x + 26, y + 12);
      };
      luogo(230, 220, 'Novellara', true);
      luogo(170, 410, 'Reggio Emilia', false);
      luogo(600, 400, 'Modena', false);
      g.font = `400 26px ${MONO}`; g.fillStyle = css(COL.argento); g.fillText('fig. 2 · il territorio', 30, 585);
    }),
    lavagna: dipinto(900, 560, (g, w, h) => {
      g.fillStyle = '#FBF9F4'; g.fillRect(0, 0, w, h);
      g.strokeStyle = css(COL.argento); g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
      g.fillStyle = css(COL.blu); g.font = `600 84px ${FONT}`; g.fillText('NIS2 · GDPR', 60, 130);
      g.strokeStyle = css(COL.blu); g.lineWidth = 5;
      const scatola = (x, y, t) => { g.strokeRect(x, y, 200, 90); g.font = `400 34px ${FONT}`; g.fillText(t, x + 22, y + 58); };
      scatola(60, 220, 'rischi'); scatola(350, 220, 'misure'); scatola(640, 220, 'verifica');
      g.beginPath(); g.moveTo(262, 265); g.lineTo(345, 265); g.moveTo(552, 265); g.lineTo(635, 265); g.stroke();
      g.fillStyle = css(COL.grafite);
      for (let i = 0; i < 3; i++) { g.fillRect(60, 380 + i * 50, 520 - i * 90, 10); }
    }),
    codice: dipinto(640, 400, (g, w, h) => {
      g.fillStyle = css(COL.schermo); g.fillRect(0, 0, w, h);
      g.fillStyle = css(COL.blu);
      const righe = [[0, 260], [1, 190], [1, 320], [2, 150], [2, 240], [1, 120], [0, 200], [1, 280], [2, 170], [1, 90]];
      righe.forEach(([r, l], i) => { g.globalAlpha = i % 3 === 0 ? 1 : 0.55; g.fillRect(36 + r * 34, 36 + i * 34, l, 12); });
      g.globalAlpha = 1;
      g.strokeStyle = css(COL.blu); g.lineWidth = 4; g.strokeRect(430, 60, 170, 120);
      g.beginPath(); g.moveTo(445, 160); g.lineTo(490, 120); g.lineTo(530, 140); g.lineTo(585, 80); g.stroke();
    }),
    schermo: dipinto(256, 160, (g, w, h) => {
      g.fillStyle = css(COL.schermo); g.fillRect(0, 0, w, h);
      g.fillStyle = css(COL.bluTenue);
      for (let i = 0; i < 5; i++) g.fillRect(18, 22 + i * 26, 80 + ((i * 47) % 110), 8);
    }),
    attestato: dipinto(280, 360, (g, w, h) => {
      g.fillStyle = '#FBF8F2'; g.fillRect(0, 0, w, h);
      g.strokeStyle = css(COL.argento); g.lineWidth = 3; g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = css(COL.grafite);
      g.fillRect(50, 60, 180, 12); g.fillRect(70, 92, 140, 8); g.fillRect(60, 120, 160, 8);
      g.fillStyle = css(COL.blu); g.beginPath(); g.arc(w / 2, 240, 52, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#FBF8F2'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, 240, 40, 0, Math.PI * 2); g.stroke();
    }),
    griglia: dipinto(512, 512, (g, w, h) => {
      g.fillStyle = css(COL.pavimento); g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(52, 54, 59, 0.12)'; g.lineWidth = 1;
      for (let i = 0; i <= 16; i++) { const p = i * 32 + 0.5; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
      g.strokeStyle = 'rgba(52, 54, 59, 0.22)';
      for (let i = 0; i <= 4; i++) { const p = i * 128 + 0.5; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    }),
  };
  TEX.griglia.wrapS = TEX.griglia.wrapT = THREE.RepeatWrapping;
  TEX.griglia.repeat.set(2.5, 1.75);

  // --- I piani --------------------------------------------------------------------------

  const ALTEZZA = 3.2;                       // da pavimento a pavimento
  const BASE = [-ALTEZZA, 0, ALTEZZA, 2 * ALTEZZA, 3 * ALTEZZA];
  const NOMI = ['fondamenta', 'servizi', 'partner', 'chisiamo', 'tetto'];
  const PASSO_DEL_PIANO = [4, 3, 2, 1, null];
  const scena = new THREE.Scene();
  const piani = NOMI.map((nome, i) => {
    const g = new THREE.Group();
    g.name = nome;
    g.position.y = BASE[i];
    scena.add(g);
    // Ogni piano ha i suoi materiali: così si può sfumare da solo.
    const m = {
      carta: new THREE.MeshLambertMaterial({ color: COL.oggetto }),
      parete: new THREE.MeshLambertMaterial({ color: COL.parete }),
      pavimento: new THREE.MeshLambertMaterial({ color: COL.pavimento }),
      scuro: new THREE.MeshLambertMaterial({ color: COL.scuro }),
      blu: new THREE.MeshLambertMaterial({ color: COL.blu }),
      schermo: new THREE.MeshBasicMaterial({ map: TEX.schermo }),
      ombra: new THREE.MeshBasicMaterial({ map: TEX.ombra, transparent: true, depthWrite: false }),
      linea: new THREE.LineBasicMaterial({ color: COL.grafite, transparent: true }),
      lineaBlu: new THREE.LineDashedMaterial({ color: COL.blu, dashSize: 0.18, gapSize: 0.12, transparent: true }),
      esterno: new THREE.MeshLambertMaterial({ color: COL.parete, transparent: true, depthWrite: false }),
      lineaEsterna: new THREE.LineBasicMaterial({ color: COL.grafite, transparent: true }),
    };
    return { i, nome, g, m, extra: [], esterni: new THREE.Group(), voci: [] };
  });
  piani.forEach((p) => p.g.add(p.esterni));

  // Un solido con i suoi spigoli a grafite. x, z al centro; y alla base.
  function blocco(P, { x, z, y = 0, w, h, d, m = 'carta', ry = 0, spigoli = true, dentro = P.g }) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = Array.isArray(m) ? m.map((k) => (typeof k === 'string' ? P.m[k] : k)) : (typeof m === 'string' ? P.m[m] : m);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y + h / 2, z);
    mesh.rotation.y = ry;
    if (spigoli) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), P.m.linea));
    dentro.add(mesh);
    return mesh;
  }
  function cilindro(P, { x, z, y = 0, r, r2 = r, h, m = 'carta', lati = 20, dentro = P.g }) {
    const geo = new THREE.CylinderGeometry(r, r2, h, lati);
    const mesh = new THREE.Mesh(geo, P.m[m]);
    mesh.position.set(x, y + h / 2, z);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), P.m.linea));
    dentro.add(mesh);
    return mesh;
  }
  function ombra(P, x, z, w, d) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.5, d * 1.5), P.m.ombra);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.012, z);
    P.g.add(mesh);
  }
  // Un quadro appeso: su una parete di fondo (asse z) o di sinistra (asse x).
  function quadro(P, { parete, u, y, w, h, tex }) {
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    P.extra.push(mat);
    const geo = new THREE.PlaneGeometry(w, h);
    const mesh = new THREE.Mesh(geo, mat);
    if (parete === 'fondo') mesh.position.set(u, y, 0.205);
    else if (parete === 'destra') { mesh.position.set(9.795, y, u); mesh.rotation.y = -Math.PI / 2; }
    else { mesh.position.set(0.205, y, u); mesh.rotation.y = Math.PI / 2; }
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), P.m.linea));
    P.g.add(mesh);
    return mesh;
  }
  function linea(P, punti, mat = P.m.linea) {
    const geo = new THREE.BufferGeometry().setFromPoints(punti);
    const l = new THREE.Line(geo, mat);
    if (mat.isLineDashedMaterial) l.computeLineDistances();
    P.g.add(l);
    return l;
  }

  // Il guscio di ogni piano: il pavimento e tre pareti, sinistra, fondo e destra; il fronte resta
  // aperto, per guardarci dentro come in un palcoscenico. Per la vista da fuori c'è anche la
  // parete del fronte, in trasparenza, che sparisce quando si entra.
  function guscio(P, { finestre = true, tratteggio = false, pavimento = 'pavimento' } = {}) {
    blocco(P, { x: 5, z: 3.5, y: -0.3, w: 10, h: 0.3, d: 7, m: pavimento });
    blocco(P, { x: 0.1, z: 3.6, w: 0.2, h: 2.9, d: 6.8, m: 'parete' });
    blocco(P, { x: 5, z: 0.1, w: 10, h: 2.9, d: 0.2, m: 'parete' });
    blocco(P, { x: 9.9, z: 3.6, w: 0.2, h: 2.9, d: 6.8, m: 'parete' });
    const fissi = [], esterni = [];
    const finestra = (lista, punto, u, largo = 1.6) => {
      const [a, b, c, d] = [punto(u - largo / 2, 0.9), punto(u + largo / 2, 0.9), punto(u + largo / 2, 2.2), punto(u - largo / 2, 2.2)];
      lista.push(a, b, b, c, c, d, d, a, punto(u, 0.9), punto(u, 2.2));
    };
    if (finestre) {
      for (const z of [1.9, 5.1]) { finestra(fissi, (u, y) => V(10.01, y, u), z); finestra(fissi, (u, y) => V(9.79, y, u), z); }
      for (const x of [1.6, 5, 8.4]) finestra(esterni, (u, y) => V(u, y, 7.01), x);
    }
    if (tratteggio) {                     // la terra in sezione, come nei disegni
      for (let t = -2.6; t < 10; t += 0.45) esterni.push(V(Math.max(0, t), 2.9 - Math.max(0, -t), 7.01), V(Math.min(10, t + 2.9), Math.max(0, 2.9 - (Math.min(10, t + 2.9) - t)), 7.01));
      for (let t = -2.6; t < 7; t += 0.45) fissi.push(V(10.01, 2.9 - Math.max(0, -t), Math.max(0, t)), V(10.01, Math.max(0, 2.9 - (Math.min(7, t + 2.9) - t)), Math.min(7, t + 2.9)));
    }
    if (fissi.length) P.g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(fissi), P.m.linea));
    const fronte = new THREE.Mesh(new THREE.BoxGeometry(10, 2.9, 0.12), P.m.esterno);
    fronte.position.set(5, 1.45, 6.94);
    fronte.add(new THREE.LineSegments(new THREE.EdgesGeometry(fronte.geometry), P.m.lineaEsterna));
    P.esterni.add(fronte);
    if (esterni.length) P.esterni.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(esterni), P.m.lineaEsterna));
  }

  function sedia(P, x, z, ry = 0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z); g.rotation.y = ry;
    P.g.add(g);
    blocco(P, { x: 0, z: 0, y: 0.44, w: 0.46, h: 0.06, d: 0.46, dentro: g });
    blocco(P, { x: 0, z: -0.21, y: 0.5, w: 0.46, h: 0.48, d: 0.05, dentro: g });
    cilindro(P, { x: 0, z: 0, r: 0.03, h: 0.44, lati: 8, dentro: g });
    cilindro(P, { x: 0, z: 0, r: 0.24, h: 0.03, lati: 16, dentro: g });
  }
  // Un monitor: lo schermo guarda verso +x (scrivanie lungo la parete di sinistra) o +z.
  function monitor(P, { x, z, y, verso = 'x', tex = null }) {
    const largo = 0.62, alto = 0.38;
    const schermo = tex ? new THREE.MeshBasicMaterial({ map: tex }) : P.m.schermo;
    if (tex) P.extra.push(schermo);
    const lato = verso !== 'z';
    const facce = verso === 'x' ? [schermo, 'carta', 'carta', 'carta', 'carta', 'carta']
      : verso === '-x' ? ['carta', schermo, 'carta', 'carta', 'carta', 'carta'] : ['carta', 'carta', 'carta', 'carta', schermo, 'carta'];
    const [w, d] = lato ? [0.04, largo] : [largo, 0.04];
    blocco(P, { x, z, y: y + 0.12, w, h: alto, d, m: facce });
    blocco(P, { x, z, y, w: lato ? 0.16 : 0.04, h: 0.12, d: lato ? 0.04 : 0.16 });
  }
  function scrivania(P, { x, z, verso = 'x', monitor: n = 1, tex = null }) {
    const lato = verso !== 'z', segno = verso === '-x' ? -1 : 1;
    const [w, d] = lato ? [0.8, 1.6] : [1.6, 0.8];
    blocco(P, { x, z, y: 0.72, w, h: 0.05, d });
    for (const s of [-1, 1]) {
      if (lato) blocco(P, { x, z: z + s * 0.76, w: 0.76, h: 0.72, d: 0.05 });
      else blocco(P, { x: x + s * 0.76, z, w: 0.05, h: 0.72, d: 0.76 });
    }
    ombra(P, x, z, w, d);
    for (let k = 0; k < n; k++) {
      const off = n === 1 ? 0 : (k - 0.5) * 0.66;
      if (lato) monitor(P, { x: x - 0.2 * segno, z: z + off, y: 0.77, verso, tex });
      else monitor(P, { x: x + off, z: z - 0.2, y: 0.77, verso, tex });
    }
    if (lato) sedia(P, x + 0.75 * segno, z, -Math.PI / 2 * segno);
    else sedia(P, x, z + 0.75, Math.PI);
  }

  // Fondamenta: le quattro pietre della consulenza, in fila sulla griglia del progetto.
  {
    const P = piani[0];
    const matGriglia = new THREE.MeshLambertMaterial({ map: TEX.griglia });
    P.extra.push(matGriglia);
    guscio(P, { finestre: false, tratteggio: true, pavimento: matGriglia });
    for (const [x, z] of [[3.3, 0.4], [6.6, 0.4], [0.4, 3.6]]) blocco(P, { x, z, w: 0.45, h: 2.9, d: 0.45, m: 'scuro' });
    const pietre = [[1.9, 0.9], [3.5, 2.1], [5.1, 3.3], [6.7, 4.5]];
    pietre.forEach(([x, z], k) => {
      blocco(P, { x, z, w: 1.05, h: 0.36 + k * 0.08, d: 1.05, m: 'scuro' });
      cilindro(P, { x, z, y: 0.36 + k * 0.08, r: 0.26, h: 0.02, m: 'blu', lati: 28 });
      ombra(P, x, z, 1.05, 1.05);
    });
    linea(P, pietre.map(([x, z]) => V(x, 0.02, z)), P.m.lineaBlu);
    P.voci = [
      [V(1.9, 0.62, 0.9), 'Analisi', 'come lavora la tua azienda'],
      [V(3.5, 0.7, 2.1), 'Progetto', 'che cosa faremmo, e quanto costa'],
      [V(5.1, 0.78, 3.3), 'Fornitura o sviluppo', 'sistemi, sicurezza, software'],
      [V(6.7, 0.86, 4.5), 'Assistenza', "chi l'ha fatto lo segue"],
    ];
    P.vista = { pos: V(4.6, 3.6, 7.6), mira: V(4.4, 0.0, 2.4), fovH: 84 };
  }

  // Piano 3: i servizi. Gli armadi dei server coi led, la cassaforte dei backup, la
  // postazione del software, i cavi coi pacchetti che corrono.
  const pacchetti = [];
  const led = [];
  {
    const P = piani[1];
    guscio(P);
    for (const [x, rete] of [[1.1, false], [2.0, true]]) {
      blocco(P, { x, z: 0.65, w: 0.8, h: 2.1, d: 0.9 });
      ombra(P, x, 0.65, 0.8, 0.9);
      const righe = [];
      for (let u = 0.25; u < 2.0; u += 0.17) righe.push(V(x - 0.34, u, 1.105), V(x + 0.34, u, 1.105));
      P.g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(righe), P.m.linea));
      if (rete) blocco(P, { x, z: 1.1, y: 1.22, w: 0.7, h: 0.15, d: 0.04, m: 'blu' });   // il firewall
      for (let u = 0.33; u < 2.0; u += 0.17) {
        const mat = new THREE.MeshBasicMaterial({ color: COL.blu, transparent: true });
        P.extra.push(mat);
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.02), mat);
        l.position.set(x + 0.26, u, 1.115);
        P.g.add(l);
        led.push({ mat, fase: Math.random() * Math.PI * 2, vel: 2 + Math.random() * 5 });
      }
    }
    blocco(P, { x: 3.7, z: 0.6, w: 0.85, h: 0.95, d: 0.75, m: 'scuro' });          // la cassaforte dei backup
    cilindro(P, { x: 3.85, z: 0.99, y: 0.38, r: 0.12, h: 0.03, m: 'blu' }).rotation.x = Math.PI / 2;
    ombra(P, 3.7, 0.6, 0.85, 0.75);
    scrivania(P, { x: 6.4, z: 3.3, verso: 'z', monitor: 2, tex: TEX.codice });
    scrivania(P, { x: 2.6, z: 3.9, verso: 'z' });
    blocco(P, { x: 8.6, z: 0.5, w: 1.4, h: 0.9, d: 0.6 });                          // il mobile con la stampante
    blocco(P, { x: 8.6, z: 0.5, y: 0.9, w: 0.6, h: 0.28, d: 0.45, m: 'scuro' });
    cilindro(P, { x: 5.5, z: 0.28, y: 2.3, r: 0.18, h: 0.05, m: 'carta' }).rotation.x = Math.PI / 2; // l'access point
    const cavo = [V(2.0, 0.02, 1.15), V(2.0, 0.02, 2.4), V(6.4, 0.02, 2.4), V(6.4, 0.02, 2.95)];
    const cavo2 = [V(1.1, 0.02, 1.15), V(1.1, 0.02, 3.55), V(2.6, 0.02, 3.55)];
    for (const c of [cavo, cavo2]) {
      linea(P, c, P.m.lineaBlu);
      // Il percorso del cavo: i tratti e le loro lunghezze cumulate, per andarci a velocità costante.
      const tratti = [];
      let totale = 0;
      for (let k = 1; k < c.length; k++) { const l = c[k].distanceTo(c[k - 1]); tratti.push({ a: c[k - 1], b: c[k], da: totale, l }); totale += l; }
      const curva = { tratti, totale };
      for (let k = 0; k < 3; k++) {
        const mat = new THREE.MeshBasicMaterial({ color: COL.blu, transparent: true });
        P.extra.push(mat);
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), mat);
        P.g.add(s);
        pacchetti.push({ s, curva, t: k / 3, vel: 0.16 + Math.random() * 0.08 });
      }
    }
    P.voci = [
      [V(1.55, 2.0, 1.12), 'Sistemi', 'postazioni · server · rete'],
      [V(6.4, 1.3, 3.07), 'Software', 'gestionale · su misura'],
      [V(3.7, 1.0, 0.98), 'Sicurezza', 'backup · firewall · privacy'],
    ];
    P.vista = { pos: V(5, 1.85, 6.7), mira: V(4.7, 0.95, 1.0), fovH: 84 };
  }

  // Piano 2: partner e certificazioni. Gli scaffali coi prodotti dei produttori, la parete
  // degli attestati, l'angolo della formazione.
  {
    const P = piani[2];
    guscio(P);
    // Lo scaffale coi prodotti dei produttori, in mezzo alla stanza, rivolto verso chi entra.
    blocco(P, { x: 1.9, z: 2.6, w: 2.4, h: 2.0, d: 0.5, m: 'parete' });
    ombra(P, 1.9, 2.6, 2.4, 0.5);
    const ripiani = [];
    for (const y of [0.5, 1.0, 1.5]) ripiani.push(V(0.7, y, 2.86), V(3.1, y, 2.86));
    P.g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ripiani), P.m.linea));
    const scatole = [[0.02, 1.0, 0.36, 0.5], [0.02, 1.65, 0.3, 0.6], [0.02, 2.5, 0.4, 0.7], [0.52, 1.2, 0.38, 0.55], [0.52, 1.95, 0.3, 0.45], [0.52, 2.7, 0.4, 0.5], [1.02, 1.05, 0.42, 0.7], [1.02, 2.2, 0.34, 0.6], [1.52, 1.6, 0.36, 0.9]];
    scatole.forEach(([y, x, h, w], k) => {
      blocco(P, { x, z: 2.95, y: y + 0.03, w, h, d: 0.3 });
      if (k % 3 === 1) blocco(P, { x, z: 3.105, y: y + 0.03 + h * 0.55, w: w * 0.98, h: h * 0.18, d: 0.01, m: 'blu', spigoli: false });
    });
    // La parete degli attestati.
    for (let k = 0; k < 5; k++) quadro(P, { parete: 'fondo', u: 3.2 + k * 0.85, y: 1.75, w: 0.66, h: 0.86, tex: TEX.attestato });
    // Il tavolo coi portatili.
    blocco(P, { x: 5.2, z: 4.3, y: 0.72, w: 2.2, h: 0.06, d: 1.0 });
    for (const s of [-1, 1]) blocco(P, { x: 5.2 + s * 1.0, z: 4.3, w: 0.06, h: 0.72, d: 0.9 });
    ombra(P, 5.2, 4.3, 2.2, 1.0);
    for (const x of [4.6, 5.8]) {
      blocco(P, { x, z: 4.35, y: 0.78, w: 0.5, h: 0.025, d: 0.34 });
      const schermo = blocco(P, { x, z: 4.18, y: 0.8, w: 0.5, h: 0.32, d: 0.02, m: ['carta', 'carta', 'carta', 'carta', 'schermo', 'carta'] });
      schermo.rotation.x = -0.25;
    }
    // L'angolo della formazione: la lavagna e le sedie.
    quadro(P, { parete: 'fondo', u: 7.6, y: 1.55, w: 2.0, h: 1.25, tex: TEX.lavagna });
    for (const [x, z] of [[7.0, 2.0], [8.2, 2.0], [7.6, 2.9]]) sedia(P, x, z, Math.PI);
    P.voci = [
      [V(1.9, 1.75, 3.0), '6 partner di canale', 'Microsoft, Adobe, Acronis e altri tre'],
      [V(4.9, 2.25, 0.22), '5 certificazioni', 'verificabili nei registri degli enti'],
      [V(7.6, 1.7, 0.22), 'La formazione', 'privacy e direttiva NIS2'],
    ];
    P.vista = { pos: V(5, 1.8, 6.7), mira: V(5, 1.05, 1.0), fovH: 84 };
  }

  // Piano 1: chi siamo. La targa, la mappa del territorio, il tavolo delle riunioni, le due
  // scrivanie.
  {
    const P = piani[3];
    guscio(P);
    quadro(P, { parete: 'fondo', u: 5.0, y: 2.0, w: 2.4, h: 0.66, tex: TEX.targa });
    quadro(P, { parete: 'fondo', u: 1.9, y: 1.7, w: 1.8, h: 1.2, tex: TEX.mappa });
    blocco(P, { x: 5.0, z: 4.1, y: 0.72, w: 2.6, h: 0.06, d: 1.2 });
    for (const s of [-1, 1]) blocco(P, { x: 5.0 + s * 1.1, z: 4.1, w: 0.06, h: 0.72, d: 0.9 });
    ombra(P, 5.0, 4.1, 2.6, 1.2);
    for (const x of [4.2, 5.0, 5.8]) sedia(P, x, 3.2, 0);
    scrivania(P, { x: 2.5, z: 2.4, verso: 'z' });
    scrivania(P, { x: 7.5, z: 2.4, verso: 'z', monitor: 2 });
    blocco(P, { x: 8.3, z: 0.42, w: 1.6, h: 2.0, d: 0.42 });                        // la libreria
    const libri = [];
    for (const y of [0.5, 1.0, 1.5]) libri.push(V(7.5, y, 0.64), V(9.1, y, 0.64));
    P.g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(libri), P.m.linea));
    for (let k = 0; k < 9; k++) blocco(P, { x: 7.65 + k * 0.17, z: 0.42, y: 1.02, w: 0.1, h: 0.36 + (k % 3) * 0.05, d: 0.3, m: k % 4 === 2 ? 'blu' : 'scuro' });
    cilindro(P, { x: 0.65, z: 0.65, r: 0.2, r2: 0.16, h: 0.42, m: 'scuro' });       // la pianta
    const chioma = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), P.m.carta);
    chioma.position.set(0.65, 0.85, 0.65);
    chioma.add(new THREE.LineSegments(new THREE.EdgesGeometry(chioma.geometry), P.m.linea));
    P.g.add(chioma);
    P.voci = [
      [V(5.0, 2.05, 0.22), 'Dal 2000 a Novellara (RE)', 'impresa di famiglia'],
      [V(1.9, 1.7, 0.22), 'Reggio Emilia e Modena', 'le aziende del territorio'],
      [V(2.5, 1.3, 2.22), 'Fausto Busato', 'consulenza e sistemi, dal 1996'],
      [V(7.5, 1.3, 2.22), 'Samuele Busato', 'sviluppo del software'],
    ];
    P.vista = { pos: V(5, 1.8, 6.7), mira: V(5, 1.0, 1.0), fovH: 84 };
  }

  // Il tetto: il parapetto, l'antenna, la parabola, le macchine dell'aria.
  {
    const P = piani[4];
    blocco(P, { x: 5, z: 3.5, y: -0.3, w: 10, h: 0.3, d: 7, m: 'parete' });
    for (const [x, z, w, d] of [[5, 0.06, 10, 0.12], [5, 6.94, 10, 0.12], [0.06, 3.5, 0.12, 7], [9.94, 3.5, 0.12, 7]]) blocco(P, { x, z, w, h: 0.45, d, m: 'parete' });
    for (const x of [2.0, 3.5]) { blocco(P, { x, z: 1.4, w: 1.2, h: 0.8, d: 0.8 }); ombra(P, x, 1.4, 1.2, 0.8); }
    cilindro(P, { x: 8.4, z: 1.2, r: 0.05, h: 2.4, lati: 8 });
    const parabola = cilindro(P, { x: 7.4, z: 1.4, y: 0.6, r: 0.55, r2: 0.08, h: 0.28, lati: 24 });
    parabola.rotation.z = 0.9;
    cilindro(P, { x: 7.4, z: 1.4, r: 0.05, h: 0.62, lati: 8 });
  }

  // La terra: una linea di suolo e il suo tratteggio, attorno all'edificio.
  const suolo = new THREE.Group();
  {
    const mat = new THREE.LineBasicMaterial({ color: COL.argento, transparent: true });
    const s = [];
    const [x0, x1, z0, z1] = [-6, 16, -5, 13];
    s.push(V(x0, 0, z0), V(x1, 0, z0), V(x1, 0, z0), V(x1, 0, z1), V(x1, 0, z1), V(x0, 0, z1), V(x0, 0, z1), V(x0, 0, z0));
    for (let x = x0; x < x1; x += 0.8) s.push(V(x, 0, z1), V(x + 0.35, 0, z1 + 0.35));
    suolo.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(s), mat));
    suolo.userData.mat = mat;
    scena.add(suolo);
  }

  scena.add(new THREE.HemisphereLight(0xffffff, 0xcdbfa6, 2.1));
  const sole = new THREE.DirectionalLight(0xffffff, 1.5);
  sole.position.set(12, 18, 6);
  scena.add(sole);

  // --- Le voci accanto ai numeri: HTML sopra la scena ------------------------------------

  const strato = document.createElement('div');
  strato.className = 'voci3d';
  strato.setAttribute('aria-hidden', 'true');   // lo stesso testo è nei fogli, per chi legge con la sintesi
  tela.after(strato);
  for (const P of piani) {
    P.vociEl = P.voci.map(([, titolo, riga], k) => {
      const el = document.createElement('div');
      el.className = 'v3';
      el.innerHTML = `<span class="v3-n">${k + 1}</span><span class="v3-t"><strong></strong><span></span></span>`;
      el.querySelector('strong').textContent = titolo;
      el.querySelector('.v3-t > span').textContent = riga;
      strato.append(el);
      return el;
    });
  }

  // --- La camera e gli stati chiave -------------------------------------------------------

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 400);
  const DISTACCO = 1.3;     // quanto si staccano i piani nella vista esplosa
  const VIA = 16;           // quanto salgono i piani sopra quello in cui si entra
  let chiavi = [], versione = -1, W = 1, H = 1;

  const centroRegione = (r) => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
  // La distanza a cui una sfera di raggio r sta tutta nella regione, con un dato fov verticale.
  function distanzaPer(r, reg, fov) {
    const t = Math.tan(THREE.MathUtils.degToRad(fov) / 2);
    const a = Math.atan(t * (reg[3] - reg[1]) / H), b = Math.atan(t * (reg[2] - reg[0]) / H);
    return r / Math.sin(Math.min(a, b));
  }
  // Il fov verticale che dà, dentro la regione, l'angolo orizzontale voluto.
  function fovPer(fovH, reg) {
    const t = Math.tan(THREE.MathUtils.degToRad(fovH) / 2) * H / Math.max(80, reg[2] - reg[0]);
    return clamp(THREE.MathUtils.radToDeg(2 * Math.atan(t)), 40, 100);
  }

  function calcolaChiavi() {
    W = storia.W; H = storia.H;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const R = storia.regioni, n = piani.length, mobile = storia.mobile;
    const dir = V(1, 0.52, 1.12).normalize();
    chiavi = [];

    // 0 · chiuso, in trasparenza, sotto il titolo.
    {
      const centro = V(5, 3.2, 3.5), fov = 30;
      const d = distanzaPer(9.2, R.chiuso, fov);
      chiavi.push({ f: 0, lift: Array(n).fill(0), op: Array(n).fill(1), facce: 0.24, spigoli: 0.5, esterni: 1, suolo: 1, voci: Array(n).fill(0),
        pos: centro.clone().addScaledVector(dir, d), mira: centro, fov, c: centroRegione(R.chiuso) });
    }
    // 0,5 · la vista esplosa.
    {
      const lift = piani.map((_, i) => i * DISTACCO);
      const centro = V(5, 3.2 + 2.6, 3.5), fov = 34;
      const d = distanzaPer(11.2, R.esploso, fov);
      chiavi.push({ f: 0.5, lift, op: Array(n).fill(1), facce: 1, spigoli: 0.85, esterni: 0.35, suolo: 0.6, voci: Array(n).fill(0),
        pos: centro.clone().addScaledVector(dir, d), mira: centro, fov, c: centroRegione(R.esploso) });
    }
    // 1…4 · dentro un piano.
    for (let k = 1; k <= 4; k++) {
      const a = PASSO_DEL_PIANO.indexOf(k);
      const lift = piani.map((_, i) => (i <= a ? i * DISTACCO : a * DISTACCO + VIA + (i - a) * DISTACCO));
      const op = piani.map((_, i) => (i <= a ? 1 : 0));
      const P = piani[a], y = BASE[a] + lift[a], reg = R.piani[k];
      chiavi.push({ f: k, lift, op, facce: 1, spigoli: 0.85, esterni: 0, suolo: 0, voci: piani.map((_, i) => (i === a && !mobile ? 1 : 0)),
        pos: P.vista.pos.clone().add(V(0, y, 0)), mira: P.vista.mira.clone().add(V(0, y, 0)), fov: fovPer(P.vista.fovH, reg), c: centroRegione(reg) });
    }
    versione = storia.versione;
    for (const P of piani) for (const el of P.vociEl) el._w = 0;
  }

  function stato(f) {
    let j = 0;
    while (j < chiavi.length - 2 && f > chiavi[j + 1].f) j++;
    const a = chiavi[j], b = chiavi[j + 1];
    const t = morbido(clamp((f - a.f) / (b.f - a.f)));
    const tVoci = (va, vb) => (vb > va ? clamp((t - 0.6) / 0.4) : clamp(t / 0.3));
    const num = (k) => lerp(a[k], b[k], t);
    return {
      lift: a.lift.map((v, i) => lerp(v, b.lift[i], t)),
      op: a.op.map((v, i) => lerp(v, b.op[i], b.op[i] < v ? clamp(t * 1.6) : t)),
      voci: a.voci.map((v, i) => lerp(v, b.voci[i], tVoci(v, b.voci[i]))),
      facce: num('facce'), spigoli: num('spigoli'), esterni: num('esterni'), suolo: num('suolo'), fov: num('fov'),
      pos: a.pos.clone().lerp(b.pos, t), mira: a.mira.clone().lerp(b.mira, t),
      c: [lerp(a.c[0], b.c[0], t), lerp(a.c[1], b.c[1], t)],
    };
  }

  // --- Applicare uno stato --------------------------------------------------------------

  const FACCE = ['carta', 'parete', 'pavimento', 'scuro', 'blu', 'schermo'];
  function opacita(mat, o, scriviProfondita = true) {
    mat.opacity = o;
    const trasparente = o < 0.995;
    if (mat.transparent !== trasparente) { mat.transparent = trasparente; mat.needsUpdate = true; }
    mat.depthWrite = scriviProfondita && o > 0.6;
  }

  const proiettato = new THREE.Vector3();
  let sopra = -1;   // il piano sotto il puntatore, nella vista da fuori
  function applica(st) {
    piani.forEach((P, i) => {
      P.g.position.y = BASE[i] + st.lift[i];
      const o = st.op[i];
      P.g.visible = o > 0.01;
      if (!P.g.visible) return;
      const facce = o * st.facce;
      for (const k of FACCE) opacita(P.m[k], facce);
      for (const m of P.extra) opacita(m, facce);
      P.m.ombra.opacity = facce;   // l'ombra è sempre trasparente: è una sfumatura
      const evidenza = i === sopra && storia.fVista < 0.75;
      P.m.linea.color.setHex(evidenza ? COL.blu : COL.grafite);
      P.m.linea.opacity = o * (evidenza ? 1 : st.spigoli);
      P.m.lineaBlu.opacity = o * st.spigoli;
      P.m.esterno.opacity = o * st.esterni * 0.35 * (st.facce < 1 ? 1 : 0.6);
      P.m.lineaEsterna.opacity = o * st.esterni * st.spigoli;
      P.esterni.visible = st.esterni > 0.01;
    });
    suolo.visible = st.suolo > 0.01;
    suolo.userData.mat.opacity = st.suolo * 0.7;

    camera.fov = st.fov;
    camera.position.copy(st.pos);
    camera.lookAt(st.mira);
    // Il centro della prospettiva cade nel centro della regione libera, non dello schermo.
    camera.setViewOffset(W, H, W / 2 - st.c[0], H / 2 - st.c[1], W, H);
    camera.updateProjectionMatrix();
    scena.updateMatrixWorld();

    // Le voci, come le annotazioni di un taccuino: il numero sta sull'oggetto, il testo in alto,
    // sulla carta sopra le pareti, e un filo sottile li unisce. I testi si mettono in fila da
    // sinistra senza toccarsi; se in una riga non c'è posto, vanno nella seguente.
    const reg = storia.mobile ? [0, 0, W, H] : (storia.regioni.piani[clamp(Math.round(storia.fVista), 1, 4)] || [0, 0, W, H]);
    const cima = reg[1] + 22;
    piani.forEach((P, i) => {
      const v = st.voci[i];
      const posti = [];
      P.vociEl.forEach((el, k) => {
        const o = clamp(v * (1 + 0.22 * (P.vociEl.length - 1)) - 0.22 * k);
        if (o < 0.01 || !P.g.visible) { if (el.style.display !== 'none') el.style.display = 'none'; return; }
        proiettato.copy(P.voci[k][0]).applyMatrix4(P.g.matrixWorld).project(camera);
        if (proiettato.z > 1) { el.style.display = 'none'; return; }
        const x = (proiettato.x + 1) / 2 * W, y = (1 - proiettato.y) / 2 * H;
        el.style.display = '';
        // La misura del testo si prende una volta: il contenuto non cambia.
        if (!el._w) { const t = el.querySelector('.v3-t'); el._w = t.offsetWidth; el._h = t.offsetHeight; }
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        posti.push({ el, x, y, w: el._w, h: el._h });
      });
      const altezza = Math.max(0, ...posti.map((p) => p.h));
      const righe = [];   // per ogni riga, dove finisce l'ultimo testo messo
      posti.sort((p, q) => p.x - q.x);
      for (const p of posti) {
        let cx = 0, riga = 0;
        for (; riga < 3; riga++) {
          const fine = righe[riga] ?? reg[0] + 8;
          cx = clamp(Math.max(p.x, fine + 12 + p.w / 2), reg[0] + 8 + p.w / 2, reg[2] - 8 - p.w / 2);
          if (cx - p.w / 2 >= fine + 12 - 0.5 && Math.abs(cx - p.x) <= p.w / 2 - 10) break;
        }
        riga = Math.min(riga, 2);
        righe[riga] = cx + p.w / 2;
        const fondo = cima + (riga + 1) * altezza + riga * 10;   // il bordo basso del testo
        const filo = Math.max(14, p.y - fondo);
        p.el.style.setProperty('--filo', `${filo.toFixed(1)}px`);
        p.el.style.setProperty('--tx', `${(cx - p.x).toFixed(1)}px`);
      }
    });
  }

  // --- Il movimento che non dipende dallo scroll: i led e i pacchetti ----------------------

  function anima(tempo, dt) {
    for (const l of led) {
      const v = 0.5 + 0.5 * Math.sin(tempo * l.vel + l.fase);
      l.mat.color.setHex(v > 0.5 ? COL.blu : COL.bluTenue);
    }
    for (const p of pacchetti) {
      p.t = (p.t + p.vel * dt) % 1;
      const d = p.t * p.curva.totale;
      const tr = p.curva.tratti.find((x) => d <= x.da + x.l) || p.curva.tratti[p.curva.tratti.length - 1];
      p.s.position.lerpVectors(tr.a, tr.b, clamp((d - tr.da) / tr.l)).y += 0.05;
    }
  }

  // --- Il puntatore: da fuori, un clic su un piano ci porta dentro -------------------------

  const raggio = new THREE.Raycaster();
  raggio.params.Line.threshold = 0.04;
  const punto = new THREE.Vector2();
  function pianoSotto(e) {
    const r = tela.getBoundingClientRect();
    punto.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raggio.setFromCamera(punto, camera);
    const colpi = raggio.intersectObjects(piani.filter((P) => P.g.visible && P.nome !== 'tetto').map((P) => P.g), true);
    for (const c of colpi) {
      let o = c.object;
      while (o && !NOMI.includes(o.name)) o = o.parent;
      if (o) return NOMI.indexOf(o.name);
    }
    return -1;
  }
  palco.addEventListener('pointermove', (e) => {
    if (storia.fVista >= 0.75 || e.pointerType === 'touch') { if (sopra !== -1) { sopra = -1; sporco = true; palco.style.cursor = ''; } return; }
    const i = pianoSotto(e);
    if (i !== sopra) { sopra = i; sporco = true; palco.style.cursor = i >= 0 ? 'pointer' : ''; }
  });
  palco.addEventListener('click', (e) => {
    if (storia.fVista >= 0.75 || e.target.closest('a, button')) return;
    const i = pianoSotto(e);
    if (i >= 0 && PASSO_DEL_PIANO[i]) dispatchEvent(new CustomEvent('fr:vai', { detail: PASSO_DEL_PIANO[i] }));
  });

  // --- Il ciclo ---------------------------------------------------------------------------

  let visibile = true, fermo = false, sporco = true, ultimoF = -1, ultimo = performance.now();
  new IntersectionObserver(([e]) => { visibile = e.isIntersecting; }).observe(palco);

  function ciclo(ora) {
    if (fermo) return;
    requestAnimationFrame(ciclo);
    const dt = clamp((ora - ultimo) / 1000, 0, 0.1);
    ultimo = ora;
    if (!visibile || !storia.regioni) return;
    if (storia.versione !== versione) { calcolaChiavi(); sporco = true; }
    const vivo = !storia.ridotto;
    if (vivo) anima(ora / 1000, dt);
    if (!vivo && storia.fVista === ultimoF && !sporco) return;
    applica(stato(storia.fVista));
    renderer.render(scena, camera);
    ultimoF = storia.fVista;
    sporco = false;
  }
  requestAnimationFrame(ciclo);
}
