/* ==========================================================================
   disegni-3d.js — i quattro disegni vivi della pagina «lite» (prototipo, 2026-11-29).
   Oggetti in 3D disegnati come a penna su un taccuino: gli spigoli a grafite, che si tracciano uno
   dopo l'altro quando il disegno entra in vista, e le facce in ombra riempite di tratteggio, più
   fitto dove la luce arriva meno, che trema appena come una linea fatta a mano.
   - portatile (l'apertura): si separa nei suoi pezzi da sé ogni tanto, al passaggio del puntatore e
     scorrendo, con le linee d'asse e le voci dei pezzi;
   - server, lucchetto, finestre (le tre aree, una sezione ciascuna): il server apre il cassetto
     della voce che si sta leggendo, il lucchetto si chiude a ogni voce spuntata (lite.js glielo dice
     con data-attivo), le finestre si aprono a ventaglio voce dopo voce nella home, e al passaggio
     del puntatore nella pagina della software house;
   - galleria (la galleria dei progetti): il muro con le porte, che lo scorrimento apre una alla
     volta, e i piedistalli con lo schermo delle immagini o l'oggetto del progetto; è l'unico disegno a tutto schermo, e c'è solo quando
     lite.js accende la galleria (classe viva);
   - distinta, aste: il blocco che si scompone come una distinta base, i fogli sparsi che finiscono
     nel database; nati per il portfolio a fogli impilati (prima della galleria), oggi non li usa nessuna pagina.
   Il 3D qui è un dettaglio, non la scena: un renderer per disegno, che disegna solo quando il suo
   disegno è in vista. Senza WebGL resta il disegno fermo in SVG; col movimento ridotto ogni disegno
   è finito e fermo.
   ========================================================================== */
import * as THREE from '../vendor/three/three.module.js';

const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const GRAFITE = new THREE.Color('#2B2D31');
const BLU = new THREE.Color('#2C4A72');
const ARGENTO = new THREE.Color('#A6A49E');
const LUCE = { value: new THREE.Vector3(-0.35, 0.55, 0.75).normalize() };

/* Il tratteggio: quattro famiglie di linee in coordinate dello schermo, a 45°, a 135°, orizzontali
   e di nuovo a 45° più fitte. Ognuna compare dove la luce scende sotto la sua soglia; uMano alza le
   soglie da 0 a 1 mentre il disegno si fa, uScarto e uAngolo sono il tremolio della mano. */
const VERT = /* glsl */ `
varying vec3 vN;
void main() {
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const FRAG = /* glsl */ `
uniform vec3 uCarta;
uniform vec3 uInchiostro;
uniform vec3 uLuce;
uniform float uTono;
uniform float uMano;
uniform float uPx;
uniform vec2 uScarto;
uniform float uAngolo;
varying vec3 vN;

float tratti(vec2 p, float a, float passo, float spessore) {
  float t = dot(p, vec2(cos(a), sin(a))) / passo;
  float d = abs(fract(t) - 0.5) * passo;
  return 1.0 - smoothstep(spessore * 0.5, spessore * 0.5 + 0.8, d);
}
float sotto(float l, float s) { return 1.0 - smoothstep(s - 0.03, s + 0.03, l); }

void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  float l = (0.32 + 0.68 * max(dot(n, uLuce), 0.0)) * uTono;
  vec2 p = gl_FragCoord.xy / uPx + uScarto;
  float inch = 0.0;
  inch = max(inch, tratti(p, 0.785 + uAngolo, 6.0, 0.7) * sotto(l, 0.78 * uMano));
  inch = max(inch, tratti(p, 2.356 + uAngolo, 6.0, 0.7) * sotto(l, 0.55 * uMano));
  inch = max(inch, tratti(p, uAngolo * 0.5, 4.5, 0.65) * sotto(l, 0.38 * uMano));
  inch = max(inch, tratti(p + 1.7, 0.785 + uAngolo, 3.0, 0.65) * sotto(l, 0.2 * uMano));
  gl_FragColor = vec4(mix(uCarta, uInchiostro, inch * 0.72), 1.0);
}`;

/* La carta e l'inchiostro del tratteggio, in sRGB così come sono scritti: il materiale li mescola e
   li scrive senza conversioni, e il riempimento ha esattamente il colore della carta della sezione.
   (Un THREE.Color li terrebbe in spazio lineare, e senza riconversione il riempimento verrebbe più
   scuro della carta: il lucchetto sembrava d'ottone.) */
const srgb = (hex) => {
  const c = { r: 0, g: 0, b: 0 };
  new THREE.Color(hex).getRGB(c, THREE.SRGBColorSpace);
  return new THREE.Vector3(c.r, c.g, c.b);
};

const lerp = (a, b, t) => a + (b - a) * t;
const limita = (v, a, b) => Math.max(a, Math.min(b, v));
const liscio = (a, b, v) => { const t = limita((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const verso = (dt, velocita) => 1 - Math.exp(-dt * velocita);

class Disegno {
  constructor(el) {
    this.el = el;
    this.carta = srgb(el.dataset.carta || '#F1EADC');
    /* L'inchiostro e il blu: grafite e blu sulla carta chiara; sulla carta scura della Sicurezza
       (data-inchiostro, data-blu) un avorio e un azzurro, come un disegno a gesso. */
    this.inchiostro = srgb(el.dataset.inchiostro || '#2B2D31');
    this.coloreInchiostro = el.dataset.inchiostro ? new THREE.Color(el.dataset.inchiostro) : GRAFITE;
    this.coloreBlu = el.dataset.blu ? new THREE.Color(el.dataset.blu) : BLU;
    this.comuni = { uMano: { value: ridotto ? 1 : 0 }, uPx: { value: 1 }, uScarto: { value: new THREE.Vector2() }, uAngolo: { value: 0 } };
    this.linee = [];
    this.t = ridotto ? 1 : 0;
    this.durata = 1.8;
    this.visibile = false;
    this.sopra = false;
    this.px = 0;
    this.pxObiettivo = 0;
    this.tremolio = 0;
    this.centro = new THREE.Vector3();
    this.altezza = 3;
    this.larghezza = 3;
    this.elevazione = 20;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.setClearColor(0x000000, 0);
    const px = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(px);
    this.comuni.uPx.value = px;
    this.renderer.domElement.setAttribute('aria-hidden', 'true');
    el.appendChild(this.renderer.domElement);

    this.scena = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    this.radice = new THREE.Group();
    this.scena.add(this.radice);
  }

  /* Il materiale a tratteggio; tono < 1 scurisce (i vetri, le fessure). */
  materiale(tono = 1) {
    return new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { uCarta: { value: this.carta }, uInchiostro: { value: this.inchiostro }, uLuce: LUCE, uTono: { value: tono }, ...this.comuni },
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
  }

  /* Un pezzo: la forma a tratteggio e i suoi spigoli, che si tracciano. */
  pezzo(geo, { tono = 1, colore = null, soglia = 25, spigoli = true } = {}) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, this.materiale(tono)));
    if (spigoli) g.add(this.traccia(new THREE.EdgesGeometry(geo, soglia), colore));
    return g;
  }

  /* Un tratto: segmenti dati a coppie di punti, o una geometria di spigoli. */
  traccia(geo, colore = null) {
    colore = colore === BLU ? this.coloreBlu : (colore === GRAFITE || !colore ? this.coloreInchiostro : colore);
    if (Array.isArray(geo)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(geo.flat(), 3));
      geo = g;
    }
    const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: colore, transparent: true, opacity: 0.95 }));
    l.userData.totale = geo.attributes.position.count;
    this.linee.push(l);
    return l;
  }

  /* Finito di costruire: le linee si tracciano dal basso in alto. */
  ordina() {
    const v = new THREE.Vector3();
    this.radice.updateMatrixWorld(true);
    for (const l of this.linee) {
      l.geometry.computeBoundingBox();
      l.geometry.boundingBox.getCenter(v);
      l.userData.quota = l.localToWorld(v).y;
    }
    this.linee.sort((a, b) => a.userData.quota - b.userData.quota);
    this.mano();
  }

  mano() {
    const L = this.linee.length;
    const passo = 0.35;
    const totale = this.t * ((L - 1) * passo + 1);
    this.linee.forEach((l, i) => {
      const p = limita(totale - i * passo, 0, 1);
      l.geometry.setDrawRange(0, Math.floor((l.userData.totale * p) / 2) * 2);
    });
    this.comuni.uMano.value = liscio(0.3, 1, this.t);
  }

  ridimensiona() {
    const r = this.el.getBoundingClientRect();
    const W = Math.max(1, Math.round(r.width)), H = Math.max(1, Math.round(r.height));
    this.renderer.setSize(W, H, false);
    this.camera.aspect = W / H;
    this.inquadra();
    if (this.dopoMisura) this.dopoMisura();
    this.disegna();
  }

  /* La camera: abbastanza lontana da far stare altezza e larghezza, alzata di elevazione gradi. */
  inquadra() {
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const d = Math.max(this.altezza / (2 * tan), this.larghezza / (2 * tan * this.camera.aspect)) * 1.06;
    const e = THREE.MathUtils.degToRad(this.elevazione);
    this.camera.position.set(this.centro.x, this.centro.y + d * Math.sin(e), this.centro.z + d * Math.cos(e));
    this.camera.lookAt(this.centro);
    this.camera.updateProjectionMatrix();
  }

  passo(dt, tempo) {
    if (this.t < 1) {
      this.t = Math.min(1, this.t + dt / this.durata);
      this.mano();
    }
    this.tremolio -= dt;
    if (this.tremolio <= 0) {
      this.tremolio = 0.2;
      this.comuni.uScarto.value.set(Math.random() * 3, Math.random() * 3);
      this.comuni.uAngolo.value = (Math.random() - 0.5) * 0.05;
    }
    this.px = lerp(this.px, this.pxObiettivo, verso(dt, 4));
    if (this.aggiorna) this.aggiorna(dt, tempo);
    this.disegna();
  }

  disegna() { this.renderer.render(this.scena, this.camera); }
}

/* --- Il portatile, in vista esplosa (Samuele, 2026-11-29: «invece di una casa potrebbe esserci un
   computer portatile che si separa nelle varie componenti»). Dal basso: la scocca, la batteria, la
   scheda madre col processore (spigoli blu), la ventola, la memoria e il disco, la tastiera, lo
   schermo aperto sulla cerniera. Si separa da sé ogni tanto, al passaggio del puntatore e scorrendo;
   separato, le linee d'asse del montaggio e le voci dei pezzi a destra, come in un disegno tecnico. */
function portatile(w) {
  w.durata = 2.8;
  w.altezza = 3.6;
  w.larghezza = 6.0;
  w.centro.set(0.75, 1.2, -0.15);
  w.elevazione = 30;
  /* Separandosi, la camera arretra e sale quanto serve a vedere tutti i pezzi. */
  const inquadra = (e) => {
    w.altezza = lerp(3.6, 6.1, e);
    w.larghezza = lerp(6.0, 6.8, e);
    w.centro.y = lerp(1.2, 2.57, e);
    w.inquadra();
  };
  const r = w.radice;
  const parti = [];
  const parte = (nome, sale, ancora) => {
    const g = new THREE.Group();
    g.userData = { nome, sale, ancora: new THREE.Vector3(...ancora) };
    r.add(g);
    parti.push(g);
    return g;
  };

  /* Lo schermo, aperto di 105° sulla cerniera; il vetro guarda avanti, col codice sopra. */
  const schermo = parte('schermo', 2.75, [1.6, 1.55, -1.35]);
  const cerniera = new THREE.Group();
  cerniera.position.set(0, 0.23, -1.1);
  cerniera.rotation.x = THREE.MathUtils.degToRad(-105);
  schermo.add(cerniera);
  const coperchio = w.pezzo(new THREE.BoxGeometry(3.2, 0.07, 2.1));
  coperchio.position.set(0, 0, 1.05);
  cerniera.add(coperchio);
  const vetro = w.pezzo(new THREE.PlaneGeometry(2.95, 1.8), { tono: 0.62 });
  vetro.rotation.x = Math.PI / 2;
  vetro.position.set(0, -0.0365, 1.05);
  cerniera.add(vetro);
  const ys = -0.0375;
  cerniera.add(w.traccia([[-1.35, ys, 1.78, 1.35, ys, 1.78]]));
  const righe = [[-1.2, 1.55, 1.3, BLU], [-1.05, 1.38, 1.7, GRAFITE], [-1.05, 1.21, 1.1, GRAFITE], [-0.9, 1.04, 1.5, BLU], [-1.05, 0.87, 0.9, GRAFITE], [-1.2, 0.7, 0.7, BLU]];
  for (const [x, z, l, c] of righe) cerniera.add(w.traccia([[x, ys, z, x + l, ys, z]], c));

  /* La tastiera: il piano, sessanta tasti e il touchpad. */
  const tastiera = parte('tastiera', 2.3, [1.6, 0.2, 0.55]);
  const piano = w.pezzo(new THREE.BoxGeometry(3.2, 0.06, 2.2));
  piano.position.set(0, 0.2, 0);
  tastiera.add(piano);
  const yt = 0.231, tasti = [];
  const colonne = 12, file = 5, x0 = -1.38, x1 = 1.38, z0 = -0.95, z1 = 0.1, scarto = 0.025;
  const dx = (x1 - x0) / colonne, dz = (z1 - z0) / file;
  for (let j = 0; j < file; j++) {
    for (let i = 0; i < colonne; i++) {
      const a = x0 + i * dx + scarto, b = x0 + (i + 1) * dx - scarto, c = z0 + j * dz + scarto, d = z0 + (j + 1) * dz - scarto;
      tasti.push([a, yt, c, b, yt, c], [b, yt, c, b, yt, d], [b, yt, d, a, yt, d], [a, yt, d, a, yt, c]);
    }
  }
  tastiera.add(w.traccia(tasti));
  tastiera.add(w.traccia([[-0.55, yt, 0.32, 0.55, yt, 0.32], [0.55, yt, 0.32, 0.55, yt, 0.95], [0.55, yt, 0.95, -0.55, yt, 0.95], [-0.55, yt, 0.95, -0.55, yt, 0.32]]));

  /* La scheda madre: il processore, la ventola che gira, due banchi di memoria, il disco. */
  const scheda = parte('scheda madre', 1.0, [1.4, 0.07, -0.5]);
  const pcb = w.pezzo(new THREE.BoxGeometry(2.8, 0.03, 0.95));
  pcb.position.set(0, 0.065, -0.5);
  scheda.add(pcb);
  const su = 0.08;
  const cpu = w.pezzo(new THREE.BoxGeometry(0.36, 0.05, 0.36), { tono: 0.6, colore: BLU });
  cpu.position.set(-0.2, su + 0.025, -0.55);
  scheda.add(cpu);
  const ventola = w.pezzo(new THREE.CylinderGeometry(0.26, 0.26, 0.07, 16), { soglia: 40 });
  ventola.position.set(-0.95, su + 0.035, -0.6);
  scheda.add(ventola);
  const pale = new THREE.Group();
  pale.position.set(-0.95, su + 0.071, -0.6);
  const segniPale = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    segniPale.push([Math.cos(a) * 0.06, 0, Math.sin(a) * 0.06, Math.cos(a + 0.7) * 0.23, 0, Math.sin(a + 0.7) * 0.23]);
  }
  pale.add(w.traccia(segniPale));
  scheda.add(pale);
  scheda.add(w.traccia([[-0.2, su + 0.052, -0.55, -0.69, su + 0.052, -0.6]]));
  for (const z of [-0.72, -0.48]) {
    const m = w.pezzo(new THREE.BoxGeometry(0.7, 0.03, 0.17));
    m.position.set(0.55, su + 0.015, z);
    scheda.add(m);
  }
  const disco = w.pezzo(new THREE.BoxGeometry(0.62, 0.03, 0.18), { tono: 0.8 });
  disco.position.set(0.55, su + 0.015, -0.2);
  scheda.add(disco);

  /* La batteria. */
  const batteria = parte('batteria', 0.45, [1.0, 0.08, 0.55]);
  const pila = w.pezzo(new THREE.BoxGeometry(2.0, 0.08, 0.75), { tono: 0.85 });
  pila.position.set(0, 0.08, 0.55);
  batteria.add(pila);
  batteria.add(w.traccia([[-0.85, 0.121, 0.55, 0.85, 0.121, 0.55]]));

  /* La scocca: un vassoio aperto. */
  const scocca = parte('scocca', 0, [1.6, 0.07, 0.75]);
  const fondo = w.pezzo(new THREE.BoxGeometry(3.2, 0.04, 2.2));
  fondo.position.y = 0.02;
  scocca.add(fondo);
  for (const [lx, lz, x, z] of [[3.2, 0.04, 0, 1.08], [3.2, 0.04, 0, -1.08], [0.04, 2.12, 1.58, 0], [0.04, 2.12, -1.58, 0]]) {
    const p = w.pezzo(new THREE.BoxGeometry(lx, 0.14, lz));
    p.position.set(x, 0.07, z);
    scocca.add(p);
  }

  /* Le linee d'asse del montaggio, ai quattro angoli: compaiono solo a pezzi separati. */
  const angoli = [];
  for (const [x, z] of [[1.6, 1.1], [-1.6, 1.1], [1.6, -1.1], [-1.6, -1.1]]) angoli.push(x, 0.14, z, x, 2.47, z);
  const assi = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(angoli, 3)),
    new THREE.LineDashedMaterial({ color: '#9FB3CD', dashSize: 0.08, gapSize: 0.07, transparent: true, opacity: 0 }),
  );
  assi.computeLineDistances();
  r.add(assi);

  /* Le voci dei pezzi: un punto blu sul pezzo e un filo fino al nome, in colonna a destra. */
  const strato = document.createElement('div');
  strato.className = 'voci3d';
  strato.setAttribute('aria-hidden', 'true');
  w.el.appendChild(strato);
  const voci = parti.map((p, i) => {
    const v = document.createElement('span');
    v.className = 'voce3d';
    const nome = document.createElement('span');
    nome.innerHTML = '<b>' + (i + 1) + '</b> ' + p.userData.nome;
    v.appendChild(nome);
    strato.appendChild(v);
    return v;
  });
  const punto = new THREE.Vector3();
  const posiziona = (e) => {
    const op = liscio(0.55, 0.95, e);
    strato.style.opacity = op.toFixed(3);
    if (op <= 0) return;
    const W = w.el.clientWidth, H = w.el.clientHeight;
    r.updateMatrixWorld();
    parti.forEach((p, i) => {
      punto.copy(p.userData.ancora);
      p.localToWorld(punto);
      punto.project(w.camera);
      voci[i].style.left = (((punto.x + 1) / 2) * W).toFixed(1) + 'px';
      voci[i].style.top = (((1 - punto.y) / 2) * H).toFixed(1) + 'px';
    });
  };

  let separato = ridotto ? 1 : 0;
  let fine = null;
  const applica = () => {
    for (const p of parti) p.position.y = p.userData.sale * separato;
    assi.material.opacity = liscio(0.2, 0.9, separato) * 0.9;
  };
  r.rotation.y = -0.5;
  w.aggiorna = (dt, tempo) => {
    /* Ogni otto secondi, finito il disegno: fermo, si separa, resta aperto, si richiude. */
    if (w.t >= 1 && fine === null) fine = tempo;
    const giro = fine === null ? 0 : ((tempo - fine) % 8) / 8;
    const da_se = giro < 0.25 ? 0 : giro < 0.8 ? liscio(0.25, 0.42, giro) : 1 - liscio(0.8, 0.97, giro);
    const scorso = limita(window.scrollY / (window.innerHeight * 0.8), 0, 1);
    separato = lerp(separato, Math.max(da_se, w.sopra ? 1 : 0, scorso), verso(dt, 5));
    applica();
    inquadra(separato);
    pale.rotation.y += dt * (1.5 + separato * 5);
    r.rotation.y = -0.5 + Math.sin(tempo * 0.3) * 0.22 + w.px * 0.3;
    posiziona(separato);
  };
  w.dopoMisura = () => { inquadra(separato); posiziona(separato); };
  applica();
}

/* --- Il server: l'armadio coi cassetti, i led che lampeggiano; sopra, un cassetto esce ----------- */
function server(w) {
  w.altezza = 3.1;
  w.larghezza = 2.6;
  w.centro.set(0, 1.2, 0);
  w.elevazione = 16;
  const r = w.radice;
  const H = 2.4, L = 1.5, P = 1.3, s = 0.08;

  for (const x of [-L / 2 + s / 2, L / 2 - s / 2]) {
    const f = w.pezzo(new THREE.BoxGeometry(s, H, P));
    f.position.set(x, H / 2, 0);
    r.add(f);
  }
  const cielo = w.pezzo(new THREE.BoxGeometry(L, s, P));
  cielo.position.set(0, H - s / 2, 0);
  r.add(cielo);
  const fondo = w.pezzo(new THREE.BoxGeometry(L, s * 2, P));
  fondo.position.set(0, s, 0);
  r.add(fondo);
  const schiena = w.pezzo(new THREE.BoxGeometry(L - 2 * s, H - 3 * s, s), { tono: 0.5 });
  schiena.position.set(0, H / 2 + s / 2, -P / 2 + s / 2);
  r.add(schiena);

  const cassetti = [];
  const led = [];
  const fronte = (P - 0.2) / 2 + 0.012;
  for (let k = 0; k < 5; k++) {
    const u = new THREE.Group();
    u.add(w.pezzo(new THREE.BoxGeometry(L - 2 * s - 0.04, 0.32, P - 0.2)));
    const feritoie = [];
    for (let j = 0; j < 5; j++) feritoie.push([-0.52 + j * 0.09, -0.08, fronte, -0.52 + j * 0.09, 0.08, fronte]);
    u.add(w.traccia(feritoie));
    for (let j = 0; j < 2; j++) {
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.035, 12), new THREE.MeshBasicMaterial({ color: BLU, transparent: true }));
      m.position.set(0.42 + j * 0.12, 0.04, fronte);
      u.add(m);
      led.push({ m, fase: Math.random() * 10, velocita: 1.5 + Math.random() * 2.5 });
    }
    u.userData.z0 = 0.06;
    u.position.set(0, 0.36 + k * 0.42, 0.06);
    r.add(u);
    cassetti.push(u);
  }

  /* Il cassetto che esce: quello della voce che si sta leggendo (data-attivo, da lite.js: la prima
     voce è il cassetto in alto); se non se ne legge nessuna, il centrale quando ci si passa sopra. */
  r.rotation.y = -0.5;
  w.aggiorna = (dt, tempo) => {
    const voce = parseInt(w.el.dataset.attivo ?? '-1', 10);
    const fuori = voce >= 0 ? cassetti.length - 1 - voce : (w.sopra ? 2 : -1);
    cassetti.forEach((c, k) => {
      c.position.z = lerp(c.position.z, c.userData.z0 + (k === fuori ? 0.75 : 0), verso(dt, 7));
    });
    for (const l of led) l.m.material.opacity = w.t < 1 ? 0 : (Math.sin(tempo * l.velocita + l.fase) > 0.1 ? 1 : 0.25);
    r.rotation.y = -0.5 + Math.sin(tempo * 0.4) * 0.1 + w.px * 0.25;
  };
  if (ridotto) for (const l of led) l.m.material.opacity = 1;
}

/* --- Il lucchetto: si disegna aperto e si chiude; sopra, scatta di nuovo ------------------------ */
function lucchetto(w) {
  w.altezza = 2.9;
  w.larghezza = 2.6;
  w.centro.set(0, 1.05, 0);
  w.elevazione = 14;
  const r = w.radice;

  const corpo = w.pezzo(new THREE.BoxGeometry(1.6, 1.25, 0.6));
  corpo.position.y = 0.625;
  r.add(corpo);
  const z = 0.302, cerchio = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2, b = ((i + 1) / 20) * Math.PI * 2;
    cerchio.push([Math.cos(a) * 0.11, 0.74 + Math.sin(a) * 0.11, z, Math.cos(b) * 0.11, 0.74 + Math.sin(b) * 0.11, z]);
  }
  cerchio.push([-0.05, 0.64, z, -0.09, 0.42, z], [0.05, 0.64, z, 0.09, 0.42, z], [-0.09, 0.42, z, 0.09, 0.42, z]);
  r.add(w.traccia(cerchio, BLU));

  const arco = new THREE.Group();
  arco.position.set(-0.5, 1.25, 0);
  r.add(arco);
  const ferro = w.pezzo(new THREE.TorusGeometry(0.5, 0.1, 6, 24, Math.PI));
  ferro.position.set(0.5, 0.45, 0);
  arco.add(ferro);
  for (const x of [0, 1]) {
    const g = w.pezzo(new THREE.CylinderGeometry(0.1, 0.1, 0.45, 6, 1, true));
    g.position.set(x, 0.225, 0);
    arco.add(g);
  }

  /* Si disegna aperto; poi si chiude un poco a ogni voce spuntata (data-attivo su data-totale, da
     lite.js), e quando sono spuntate tutte scatta: l'arco affonda un attimo nel corpo. Al passaggio
     del puntatore, a lucchetto chiuso, scatta di nuovo. */
  let aperto = ridotto ? 0 : 1;
  let scatto = -10;
  let chiuso = -10;
  let lettePrima = 0;
  w.entra = () => { if (aperto < 0.05) scatto = performance.now() / 1000; };
  const applica = (giu = 0) => {
    arco.position.y = 1.25 + lerp(-0.1, 0.32, Math.min(aperto, 1)) - giu;
    arco.rotation.y = liscio(0.55, 1, aperto) * 0.75;
  };
  r.rotation.y = -0.35;
  w.aggiorna = (dt, tempo) => {
    const totale = Math.max(1, parseInt(w.el.dataset.totale || '1', 10));
    const lette = limita(parseInt(w.el.dataset.attivo || '0', 10) || 0, 0, totale);
    if (w.t >= 1 && lette === totale && lettePrima < totale) chiuso = tempo + 0.35;
    if (w.t >= 1) lettePrima = lette;
    const obiettivo = w.t < 1 ? 1 : 1 - lette / totale;
    aperto = lerp(aperto, obiettivo, verso(dt, w.t < 1 ? 20 : 6));
    const colpo = Math.sin(Math.PI * limita((tempo - scatto) / 0.5, 0, 1)) * 0.5;
    const giu = Math.sin(Math.PI * limita((tempo - chiuso) / 0.3, 0, 1)) * 0.06;
    const salva = aperto;
    aperto = Math.max(aperto, colpo);
    applica(giu);
    aperto = salva;
    r.rotation.y = -0.35 + Math.sin(tempo * 0.5) * 0.12 + w.px * 0.25;
  };
  applica();
}

/* --- Le finestre del programma: tre fogli in fila; sopra, si aprono a ventaglio e il codice si
   riscrive ------------------------------------------------------------------------------------- */
function finestre(w) {
  w.altezza = 2.9;
  w.larghezza = 4.5;
  w.centro.set(0.55, 0.32, -0.55);
  w.elevazione = 12;
  const r = w.radice;
  const fogli = [];
  for (let k = 0; k < 3; k++) {
    const f = w.pezzo(new THREE.BoxGeometry(2.1, 1.4, 0.06), { tono: 1 - k * 0.15 });
    f.userData.k = k;
    r.add(f);
    fogli.unshift(f);
  }
  const davanti = fogli[2];
  const z = 0.032;
  davanti.add(w.traccia([[-1.05, 0.5, z, 1.05, 0.5, z]]));
  const punti = [];
  for (const x of [-0.92, -0.8, -0.68]) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, b = ((i + 1) / 10) * Math.PI * 2;
      punti.push([x + Math.cos(a) * 0.035, 0.6 + Math.sin(a) * 0.035, z, x + Math.cos(b) * 0.035, 0.6 + Math.sin(b) * 0.035, z]);
    }
  }
  davanti.add(w.traccia(punti));
  const righe = [[-0.88, 0.3, 0.9, BLU], [-0.72, 0.15, 1.2, GRAFITE], [-0.72, 0.0, 0.8, GRAFITE], [-0.56, -0.15, 1.0, BLU], [-0.72, -0.3, 0.6, GRAFITE], [-0.88, -0.45, 0.45, BLU]];
  const codice = righe.map(([x, y, l, c]) => {
    const t = w.traccia([[x, y, z, x + l, y, z]], c);
    davanti.add(t);
    return t;
  });

  let ventaglio = 0;
  let riscrivi = 1;
  let vocePrima = -1;
  w.entra = () => { riscrivi = 0; };
  r.rotation.y = -0.38;
  /* Nella home le voci della Software house (data-attivo, da lite.js) aprono il ventaglio un poco a
     ogni voce e fanno riscrivere il codice; nella pagina della software house basta il puntatore. */
  w.aggiorna = (dt, tempo) => {
    const voce = parseInt(w.el.dataset.attivo ?? '-1', 10);
    if (voce !== vocePrima) {
      if (voce >= 0 && w.t >= 1) riscrivi = 0;
      vocePrima = voce;
    }
    const aperto = w.sopra ? 1 : voce >= 0 ? 0.45 + voce * 0.275 : 0;
    ventaglio = lerp(ventaglio, aperto, verso(dt, 6));
    fogli.forEach((f) => {
      const k = f.userData.k;
      f.position.set(k * (0.28 + 0.22 * ventaglio), k * (0.22 + 0.08 * ventaglio), -k * (0.3 + 0.5 * ventaglio));
      f.rotation.y = k * 0.1 * ventaglio;
    });
    r.position.y = Math.sin(tempo * 0.9) * 0.04;
    r.rotation.y = -0.38 + w.px * 0.25 + Math.sin(tempo * 0.35) * 0.06;
    if (w.t >= 1 && riscrivi < 1) {
      riscrivi = Math.min(1, riscrivi + dt / 1.1);
      codice.forEach((c, i) => {
        const p = limita(riscrivi * (codice.length * 0.5 + 1) - i * 0.5, 0, 1);
        c.geometry.setDrawRange(0, Math.floor((c.userData.totale * p) / 2) * 2);
      });
    }
  };
  w.aggiorna(0, 0);
}

/* Il giro da sé dei disegni che si aprono e si richiudono (la distinta, le aste): finito il disegno,
   ogni otto secondi fermo, si apre, resta aperto, si richiude. */
const giroDaSe = (tempo, fine) => {
  if (fine === null) return 0;
  const g = ((tempo - fine) % 8) / 8;
  return g < 0.25 ? 0 : g < 0.8 ? liscio(0.25, 0.42, g) : 1 - liscio(0.8, 0.97, g);
};

/* --- La distinta, per il portfolio (Compono): un blocco che si scompone nei sottoinsiemi e poi nei
   pezzi, come l'albero di una distinta base, coi rami blu. Generico di proposito: non dice che cosa
   produce il cliente. La camera segue: vicina al blocco intero, si allontana mentre si scompone. -- */
function distinta(w) {
  w.durata = 2.4;
  w.altezza = 1.8;
  w.larghezza = 3.6;
  w.centro.set(0, 2.3, 0);
  w.elevazione = 16;
  const r = w.radice;
  const L = 0.8, H = 0.9, P = 0.9, ALTO = 2.3, MEZZO = 1.25, BASSO = 0.28;
  const figli = [2, 3, 2];
  const pezzi = [], rami = [], sagome = [];
  const tratteggiata = (geo, x, y) => {
    const s = new THREE.LineSegments(new THREE.EdgesGeometry(geo),
      new THREE.LineDashedMaterial({ color: w.coloreBlu, dashSize: 0.07, gapSize: 0.06, transparent: true, opacity: 0 }));
    s.computeLineDistances();
    s.position.set(x, y, 0);
    r.add(s);
    return s;
  };
  const radice = tratteggiata(new THREE.BoxGeometry(L * figli.length, H, P), 0, ALTO);
  figli.forEach((n, i) => {
    const cx = (i - 1) * 2.3;
    const h = H / n;
    sagome.push(tratteggiata(new THREE.BoxGeometry(L, H, P), cx, MEZZO));
    rami.push([0, ALTO - H / 2, 0, cx, MEZZO + H / 2, 0]);
    for (let j = 0; j < n; j++) {
      const p = w.pezzo(new THREE.BoxGeometry(L - 0.03, h - 0.03, P - 0.03), { tono: 1 - ((i + j) % 3) * 0.07 });
      const x3 = cx + (j - (n - 1) / 2) * 0.9;
      p.userData = {
        unito: new THREE.Vector3(-L + i * L, ALTO - H / 2 + (j + 0.5) * h, 0),
        mezzo: new THREE.Vector3(cx, MEZZO - H / 2 + (j + 0.5) * h, 0),
        giu: new THREE.Vector3(x3, BASSO + h / 2, 0),
      };
      p.position.copy(p.userData.unito);
      r.add(p);
      pezzi.push(p);
      rami.push([cx, MEZZO - H / 2, 0, x3, BASSO + h, 0]);
    }
  });
  const alberi = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(rami.flat(), 3)),
    new THREE.LineBasicMaterial({ color: w.coloreBlu, transparent: true, opacity: 0 }),
  );
  r.add(alberi);

  let esploso = ridotto ? 1 : 0;
  let fine = null;
  const v = new THREE.Vector3();
  const applica = () => {
    const a = liscio(0, 0.5, esploso), b = liscio(0.5, 1, esploso);
    for (const p of pezzi) {
      v.lerpVectors(p.userData.unito, p.userData.mezzo, a);
      p.position.lerpVectors(v, p.userData.giu, b);
    }
    radice.material.opacity = liscio(0.05, 0.3, esploso) * 0.9;
    for (const s of sagome) s.material.opacity = liscio(0.5, 0.75, esploso) * 0.9;
    alberi.material.opacity = liscio(0.35, 0.95, esploso) * 0.85;
    w.larghezza = lerp(3.6, 7.4, esploso);
    w.altezza = lerp(1.8, 3.0, esploso);
    w.centro.y = lerp(ALTO, 1.3, esploso);
  };
  r.rotation.y = -0.22;
  w.aggiorna = (dt, tempo) => {
    if (w.t >= 1 && fine === null) fine = tempo;
    esploso = lerp(esploso, Math.max(giroDaSe(tempo, fine), w.sopra ? 1 : 0), verso(dt, 4));
    applica();
    w.inquadra();
    r.rotation.y = -0.22 + Math.sin(tempo * 0.3) * 0.12 + w.px * 0.2;
  };
  applica();
}

/* --- Le aste, per il portfolio (il gestionale delle aste): i fogli sparsi volano nel database, e
   le barre del grafico salgono. «Due bisogni in uno»: i dati in un posto solo, e letti chiari. ---- */
function aste(w) {
  w.durata = 2.4;
  w.altezza = 3.4;
  w.larghezza = 6.4;
  w.centro.set(0.05, 1.35, 0);
  w.elevazione = 18;
  const r = w.radice;
  const DB = new THREE.Vector3(-1.75, 0, 0);
  for (let k = 0; k < 3; k++) {
    const c = w.pezzo(new THREE.CylinderGeometry(0.62, 0.62, 0.34, 28), { soglia: 40, tono: 1 - k * 0.06 });
    c.position.set(DB.x, 0.19 + k * 0.42, 0);
    r.add(c);
  }
  const barre = [];
  [0.7, 1.25, 0.95, 1.75].forEach((h, i) => {
    const geo = new THREE.BoxGeometry(0.34, h, 0.34);
    geo.translate(0, h / 2, 0);
    const b = w.pezzo(geo, { tono: 1 - i * 0.05, colore: i === 3 ? BLU : null });
    b.position.set(0.4 + i * 0.52, 0, 0);
    r.add(b);
    barre.push(b);
  });
  r.add(w.traccia([[0.02, 0, 0.32, 2.5, 0, 0.32], [0.02, 0, 0.32, 0.02, 2.1, 0.32]]));
  /* I fogli: posizioni e rotazioni fisse, perché il disegno sia uguale a ogni visita. */
  const sparsi = [[-2.5, 2.3, 0.2, 0.5, 0.3], [-1.2, 2.7, -0.3, -0.4, 0.6], [-0.2, 2.35, 0.4, 0.3, -0.5], [0.9, 2.8, -0.2, -0.6, 0.2], [2.0, 2.45, 0.3, 0.4, 0.7], [-1.9, 3.05, 0.1, 0.2, -0.3], [1.5, 3.15, -0.4, -0.3, -0.6]];
  const fogli = sparsi.map(([x, y, z, rx, rz], k) => {
    const f = new THREE.Group();
    f.add(w.pezzo(new THREE.BoxGeometry(0.5, 0.02, 0.66), { tono: 0.96 }));
    f.add(w.traccia([[-0.17, 0.012, -0.2, 0.17, 0.012, -0.2], [-0.17, 0.012, -0.05, 0.12, 0.012, -0.05], [-0.17, 0.012, 0.1, 0.15, 0.012, 0.1]], k % 3 === 0 ? BLU : null));
    f.userData = { da: new THREE.Vector3(x, y, z), rx, rz, k };
    r.add(f);
    return f;
  });

  let ordinato = ridotto ? 1 : 0;
  let fine = null;
  const meta = new THREE.Vector3(DB.x, 1.15, 0);
  const applica = () => {
    for (const f of fogli) {
      const q = liscio(f.userData.k * 0.06, f.userData.k * 0.06 + 0.5, ordinato);
      f.position.lerpVectors(f.userData.da, meta, q);
      f.rotation.set(f.userData.rx * (1 - q), 0, f.userData.rz * (1 - q));
      f.scale.setScalar(Math.max(0.001, 1 - liscio(0.6, 1, q)));
    }
    barre.forEach((b, i) => { b.scale.y = Math.max(0.03, liscio(0.45 + i * 0.08, 0.75 + i * 0.08, ordinato)); });
  };
  r.rotation.y = -0.3;
  w.aggiorna = (dt, tempo) => {
    if (w.t >= 1 && fine === null) fine = tempo;
    ordinato = lerp(ordinato, Math.max(giroDaSe(tempo, fine), w.sopra ? 1 : 0), verso(dt, 3.5));
    applica();
    r.rotation.y = -0.3 + Math.sin(tempo * 0.3) * 0.12 + w.px * 0.2;
  };
  applica();
}

/* --- La galleria dei progetti (Samuele, 2026-11-29: «una sorta di galleria con delle porte e ogni
   porta si apre ed esce un piedistallo con sopra delle foto/immagini del software»). Un muro lungo
   con una porta ad arco per sala, lo zoccolo e la cornice, il pavimento a quadroni; dietro ogni porta
   una stanza, più tratteggiata: la luce di dentro. Lo scorrimento lo dice lite.js con data-p, da 0
   al numero delle sale più uno: il primo tratto è la vista d'infilata dell'apertura, poi un tratto per
   porta. In ogni tratto la porta si apre verso l'interno, la luce esce sul pavimento e il piedistallo
   viene avanti; fuori dalla porta lo schermo si ingrandisce, perché le immagini si vedano bene
   («le foto devono essere ben visibili»). Nell'ultimo quarto il piedistallo rientra, la porta si
   richiude e la camera passa alla porta dopo: è aperta una porta alla volta. Un salto (data-salto,
   da lite.js: un clic sull'elenco o sui passi) porta dritto a una porta, senza passare dalle altre,
   e lì la porta si apre e il piedistallo esce, come scorrendo.
   Sul piedistallo: lo schermo con le immagini della sala (quelle della sua scheda, una dopo l'altra),
   oppure, se la sala non ne ha, il suo oggetto disegnato (data-mostra): i documenti a ventaglio di
   frGest, la lente di HeleoX sulla pagina di un sito. Lo schermo è l'unica cosa a colori: il resto
   è gesso. L'apertura è il prospetto del muro intero, di fronte e in basso, con le porte chiuse: sopra
   resta il posto per il titolo. Poi la camera entra, e va da destra a sinistra, una porta alla volta. -------------------------------------------------------- */
const copri = (t, aspetto, ancora) => {
  const ai = t.image.width / t.image.height;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  if (ai > aspetto) {
    const rx = aspetto / ai;
    t.repeat.set(rx, 1);
    t.offset.set(ancora === 'sinistra' ? 0 : (1 - rx) / 2, 0);
  } else {
    const ry = ai / aspetto;
    t.repeat.set(1, ry);
    t.offset.set(0, ancora === 'sinistra' ? 1 - ry : (1 - ry) / 2);
  }
  t.needsUpdate = true;
};

function galleria(w) {
  /* Il disegno riempie lo schermo: la densità dei pixel si ferma a 1,5. */
  const px = Math.min(window.devicePixelRatio || 1, 1.5);
  w.renderer.setPixelRatio(px);
  w.comuni.uPx.value = px;
  w.durata = 2.6;
  const r = w.radice;
  const casa = w.el.closest('[data-galleria]');
  const sale = casa ? Array.from(casa.querySelectorAll('[data-sala]')) : [];
  const N = Math.max(1, sale.length);
  const S = 4.6, RA = 0.85, HP = 2.05, HM = 4.4, SP = 0.36;
  const GRANDE = 1.55;
  const porta = (i) => -i * S;
  const X0 = porta(N - 1) - 5, X1 = 5;
  const ordinate = Array.from({ length: N }, (_, i) => porta(i)).sort((a, b) => a - b);
  const tratto = (lista, colore = null, opacita = 0.95) => {
    const l = w.traccia(lista, colore);
    l.material.opacity = opacita;
    return l;
  };

  /* Il muro: un profilo solo, con le porte ritagliate dal basso, estruso per lo spessore. */
  const sagoma = new THREE.Shape();
  sagoma.moveTo(X0, 0);
  for (const x of ordinate) {
    sagoma.lineTo(x - RA, 0);
    sagoma.lineTo(x - RA, HP);
    sagoma.absarc(x, HP, RA, Math.PI, 0, true);
    sagoma.lineTo(x + RA, 0);
  }
  sagoma.lineTo(X1, 0);
  sagoma.lineTo(X1, HM);
  sagoma.lineTo(X0, HM);
  const muro = new THREE.ExtrudeGeometry(sagoma, { depth: SP, bevelEnabled: false, curveSegments: 28 });
  muro.translate(0, 0, -SP);
  r.add(w.pezzo(muro, { soglia: 30 }));
  const cornice = w.pezzo(new THREE.BoxGeometry(X1 - X0 + 0.3, 0.2, 0.22), { tono: 0.95 });
  cornice.position.set((X0 + X1) / 2, HM - 0.1, 0.04);
  r.add(cornice);
  const pieni = [[X0, ordinate[0] - RA]];
  ordinate.forEach((x, k) => pieni.push([x + RA, k < N - 1 ? ordinate[k + 1] - RA : X1]));
  for (const [a, b] of pieni) {
    const z = w.pezzo(new THREE.BoxGeometry(b - a, 0.14, 0.05), { tono: 0.95 });
    z.position.set((a + b) / 2, 0.07, 0.025);
    r.add(z);
  }

  /* Il pavimento, che entra anche nelle stanze, e i suoi giunti. */
  const pav = new THREE.PlaneGeometry(X1 - X0 + 24, 16);
  pav.rotateX(-Math.PI / 2);
  pav.translate((X0 + X1) / 2, 0, 4.6);
  r.add(w.pezzo(pav, { tono: 1.1, spigoli: false }));
  const giunti = [];
  for (let z = 1.6; z <= 11.3; z += 1.6) giunti.push([X0 - 12, 0.002, z, X1 + 12, 0.002, z]);
  for (let x = Math.floor((X0 - 12) / 1.6) * 1.6; x <= X1 + 12; x += 1.6) giunti.push([x, 0.002, 0.02, x, 0.002, 12.4]);
  tratto(giunti, null, 0.22);

  const caricatore = new THREE.TextureLoader();
  const porte = [];
  for (let i = 0; i < N; i++) {
    const x = porta(i);

    /* La stanza dietro la porta: tre pareti e il soffitto. */
    const L = 3.0, H = 3.3, P = 2.8;
    const stanza = new THREE.Group();
    stanza.position.set(x, 0, -SP);
    const parete = (geo, px0, py, pz) => { const p = w.pezzo(geo, { tono: 0.62 }); p.position.set(px0, py, pz); stanza.add(p); };
    parete(new THREE.PlaneGeometry(L, H), 0, H / 2, -P);
    const sx = new THREE.PlaneGeometry(P, H); sx.rotateY(Math.PI / 2); parete(sx, -L / 2, H / 2, -P / 2);
    const dx = new THREE.PlaneGeometry(P, H); dx.rotateY(-Math.PI / 2); parete(dx, L / 2, H / 2, -P / 2);
    const cielo = new THREE.PlaneGeometry(L, P); cielo.rotateX(Math.PI / 2); parete(cielo, 0, H, -P / 2);
    r.add(stanza);

    /* Le due ante, con le specchiature e la maniglia blu; si aprono verso l'interno. */
    const anta = (verso) => {
      const s = new THREE.Shape();
      const e = verso * RA;
      s.moveTo(0, 0);
      s.lineTo(e, 0);
      s.lineTo(e, HP + RA);
      if (verso > 0) s.absarc(e, HP, RA, Math.PI / 2, Math.PI, false);
      else s.absarc(e, HP, RA, Math.PI / 2, 0, true);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false, curveSegments: 14 });
      geo.translate(0, 0, -0.035);
      const g = new THREE.Group();
      g.add(w.pezzo(geo, { tono: 0.88, soglia: 30 }));
      const z = 0.037, a = verso > 0 ? 0.13 : -RA + 0.13, b = a + RA - 0.26;
      const riquadro = (y0, y1) => [[a, y0, z, b, y0, z], [b, y0, z, b, y1, z], [b, y1, z, a, y1, z], [a, y1, z, a, y0, z]];
      g.add(w.traccia([...riquadro(0.22, 0.98), ...riquadro(1.16, HP - 0.02)]));
      const m = verso > 0 ? RA - 0.1 : -RA + 0.1;
      g.add(w.traccia([[m, 0.98, z + 0.01, m, 1.2, z + 0.01]], BLU));
      return g;
    };
    const sinistra = anta(1);
    sinistra.position.set(x - RA, 0, -SP / 2);
    r.add(sinistra);
    const destra = anta(-1);
    destra.position.set(x + RA, 0, -SP / 2);
    r.add(destra);

    /* La luce che esce sul pavimento, a porta aperta. */
    const luce = tratto([
      [x - RA, 0.004, 0.02, x - RA - 1.1, 0.004, 3.0], [x + RA, 0.004, 0.02, x + RA + 1.1, 0.004, 3.0],
      [x - RA - 1.1, 0.004, 3.0, x + RA + 1.1, 0.004, 3.0],
      [x - 0.35, 0.004, 0.02, x - 0.62, 0.004, 3.0], [x + 0.35, 0.004, 0.02, x + 0.62, 0.004, 3.0],
    ], BLU, 0);

    /* Il cartellino accanto alla porta. */
    const cart = w.pezzo(new THREE.BoxGeometry(0.42, 0.28, 0.03), { tono: 0.92 });
    cart.position.set(x + RA + 0.62, 1.5, 0.015);
    r.add(cart);
    const cx = x + RA + 0.47;
    r.add(w.traccia([[cx, 1.56, 0.032, cx + 0.27, 1.56, 0.032], [cx, 1.48, 0.032, cx + 0.22, 1.48, 0.032], [cx, 1.41, 0.032, cx + 0.13, 1.41, 0.032]]));

    /* Il piedistallo: base, fusto, piano; parte dal fondo della stanza. */
    const ped = new THREE.Group();
    const blocco = (l, h, p, y, tono = 1) => { const b = w.pezzo(new THREE.BoxGeometry(l, h, p), { tono }); b.position.y = y; ped.add(b); };
    blocco(0.92, 0.1, 0.92, 0.05, 0.95);
    blocco(0.68, 1.0, 0.68, 0.6);
    blocco(0.92, 0.1, 0.92, 1.15, 0.95);
    ped.position.set(x, 0, -SP - 1.5);
    r.add(ped);
    const mostra = new THREE.Group();
    mostra.position.y = 1.2;
    ped.add(mostra);

    const voce = { sinistra, destra, luce, ped, mostra, piani: [], fogli: [], lente: null };
    const sala = sale[i];
    const immagini = sala ? Array.from(sala.querySelectorAll('.sala-visivo img')) : [];
    const tipo = sala ? sala.dataset.mostra : '';
    if (immagini.length) {
      /* Lo schermo, sul suo piede: passa dalla porta (largo 1,5, la porta 1,7), poi si ingrandisce. */
      const piede = w.pezzo(new THREE.BoxGeometry(0.56, 0.03, 0.32), { tono: 0.95 });
      piede.position.y = 0.015;
      mostra.add(piede);
      const asta = w.pezzo(new THREE.BoxGeometry(0.08, 0.2, 0.06));
      asta.position.set(0, 0.12, -0.05);
      mostra.add(asta);
      const schermo = w.pezzo(new THREE.BoxGeometry(1.5, 0.94, 0.06), { tono: 0.9 });
      schermo.position.y = 0.63;
      mostra.add(schermo);
      const LW = 1.42, LH = 0.86;
      const ancora = sala.querySelector('[data-ancora="sinistra"]') ? 'sinistra' : 'centro';
      immagini.forEach((img) => {
        const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
        const piano = new THREE.Mesh(new THREE.PlaneGeometry(LW, LH), mat);
        piano.position.z = 0.032;
        piano.visible = false;
        schermo.add(piano);
        caricatore.load(img.getAttribute('src'), (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 4;
          copri(t, LW / LH, ancora);
          mat.map = t;
          mat.needsUpdate = true;
          piano.userData.pronto = true;
        });
        voce.piani.push(piano);
      });
    } else if (tipo === 'lente') {
      /* HeleoX: la pagina di un sito, in piedi, e la lente che ci passa sopra; la riga che la lente
         trova si fa blu. */
      const supporto = w.pezzo(new THREE.BoxGeometry(0.66, 0.07, 0.26), { tono: 0.95 });
      supporto.position.y = 0.035;
      mostra.add(supporto);
      const pagina = new THREE.Group();
      pagina.position.set(0, 0.07, 0);
      const geo = new THREE.BoxGeometry(0.9, 1.1, 0.03);
      geo.translate(0, 0.55, 0);
      pagina.add(w.pezzo(geo, { tono: 0.97 }));
      const z = 0.017;
      pagina.add(w.traccia([[-0.45, 0.94, z, 0.45, 0.94, z], [-0.38, 1.02, z, -0.34, 1.02, z], [-0.3, 1.02, z, -0.26, 1.02, z]]));
      const righe = [[0.8, 0.6], [0.7, 0.45], [0.6, 0.66], [0.5, 0.38], [0.4, 0.58], [0.3, 0.5], [0.2, 0.3]];
      const tracce = righe.map(([y, l], k) => {
        const t = w.traccia([[-0.36, y, z, -0.36 + l, y, z]], k === 2 ? BLU : null);
        pagina.add(t);
        return t;
      });
      mostra.add(pagina);
      const lente = new THREE.Group();
      lente.add(w.pezzo(new THREE.TorusGeometry(0.17, 0.026, 10, 36), { tono: 0.9, soglia: 60 }));
      const manico = w.pezzo(new THREE.CylinderGeometry(0.03, 0.035, 0.3, 12), { tono: 0.85, soglia: 60 });
      manico.position.set(0.19, -0.19, 0);
      manico.rotation.z = Math.PI / 4;
      lente.add(manico);
      lente.position.set(0, 0.7, 0.12);
      mostra.add(lente);
      voce.lente = lente;
      voce.righe = tracce;
    } else {
      /* frGest: i documenti, a ventaglio quando il piedistallo è fuori. */
      const supporto = w.pezzo(new THREE.BoxGeometry(0.66, 0.07, 0.26), { tono: 0.95 });
      supporto.position.y = 0.035;
      mostra.add(supporto);
      for (let k = 0; k < 5; k++) {
        const f = new THREE.Group();
        const geo = new THREE.BoxGeometry(0.5, 0.7, 0.012);
        geo.translate(0, 0.35, 0);
        f.add(w.pezzo(geo, { tono: 0.97 - k * 0.02 }));
        const z = 0.008;
        f.add(w.traccia([[-0.17, 0.58, z, 0.17, 0.58, z], [-0.17, 0.48, z, 0.12, 0.48, z], [-0.17, 0.38, z, 0.15, 0.38, z], [-0.17, 0.28, z, 0.07, 0.28, z]]));
        f.add(w.traccia([[-0.17, 0.14, z, 0.03, 0.14, z]], BLU));
        f.position.set(0, 0.07, -0.06 + k * 0.025);
        f.userData.k = k;
        mostra.add(f);
        voce.fogli.push(f);
      }
    }
    porte.push(voce);
  }

  /* La camera. Nell'apertura guarda il muro di fronte, da lontano, col piede del muro al 90 %
     dell'altezza: sopra resta il titolo. Davanti a una porta sta alla distanza a cui lo schermo
     cresciuto prende il 57 % della larghezza (centrato al 32 %, perché a destra c'è la scheda) e al
     più il 60 % dell'altezza («vorrei le immagini ancora un po' più grandi»). */
  const TAN = Math.tan(THREE.MathUtils.degToRad(w.camera.fov / 2));
  const ZPED = 1.2;
  const LS = 1.5 * GRANDE, HS = 0.94 * GRANDE;
  const stazione = (s, pos, mira) => {
    if (s <= 0) {
      const D0 = Math.max(44, (X1 - X0 + 4) / (2 * TAN * w.camera.aspect));
      const H0 = 2 * D0 * TAN;
      const y0 = H0 / 2 - 0.1 * H0;
      pos.set((X0 + X1) / 2, y0, D0);
      mira.set((X0 + X1) / 2, y0, 0);
      return;
    }
    /* Su uno schermo stretto (meno di 1,55 di proporzione) lo schermo prende il 50 %: la scheda,
       più larga, ha bisogno di posto. */
    const quota = w.camera.aspect < 1.55 ? 0.5 : 0.57, centro = quota / 2 + 0.035;
    const dped = Math.max(LS / (quota * 2 * TAN * w.camera.aspect), HS / (0.6 * 2 * TAN));
    const visW = 2 * dped * TAN * w.camera.aspect, visH = 2 * dped * TAN;
    const dx = (0.5 - centro) * visW;
    const yc = 1.2 + 0.63 * GRANDE - 0.03 * visH;
    pos.set(porta(s - 1) + dx, yc + 0.3, ZPED + dped);
    mira.set(porta(s - 1) + dx, yc, ZPED);
  };
  const A = { pos: new THREE.Vector3(), mira: new THREE.Vector3() };
  const B = { pos: new THREE.Vector3(), mira: new THREE.Vector3() };
  const mira = new THREE.Vector3();
  let P = parseFloat(w.el.dataset.p || '0') || 0;
  let ultimo = -1;
  let apertura = null;
  const piazza = (tempo = 0) => {
    let s;
    if (P < 1) s = liscio(0.16, 0.96, P);
    else {
      const k = Math.min(N - 1, Math.floor(P - 1));
      s = 1 + k + (k < N - 1 ? liscio(0.72, 1, P - 1 - k) : 0);
    }
    const a = Math.floor(s), t = s - a;
    stazione(a, A.pos, A.mira);
    stazione(Math.min(N, a + 1), B.pos, B.mira);
    w.camera.position.lerpVectors(A.pos, B.pos, t);
    mira.lerpVectors(A.mira, B.mira, t);
    if (a >= 1) w.camera.position.z += Math.sin(Math.PI * t) * 1.3;
    w.camera.position.x += w.px * 0.3 + Math.sin(tempo * 0.21) * 0.06;
    w.camera.position.y += Math.sin(tempo * 0.27) * 0.04;
    w.camera.lookAt(mira);
    w.camera.updateProjectionMatrix();
  };
  w.inquadra = () => piazza();

  const applica = (tempo) => {
    porte.forEach((v, i) => {
      const f = P - 1 - i;
      const ultima = i === N - 1;
      /* Si apre a inizio tratto; se non è l'ultima, si richiude mentre la camera va alla porta dopo. */
      const chiudi = ultima ? 0 : liscio(0.84, 0.99, f);
      const o = liscio(0, 0.2, f) * (1 - chiudi);
      const q = liscio(0.05, 0.3, f) * (1 - (ultima ? 0 : liscio(0.74, 0.86, f)));
      const g = liscio(0.26, 0.42, f) * (1 - (ultima ? 0 : liscio(0.7, 0.76, f)));
      const angolo = o * 1.72;
      v.sinistra.rotation.y = angolo;
      v.destra.rotation.y = -angolo;
      v.luce.material.opacity = o * 0.7;
      v.ped.position.z = lerp(-SP - 1.5, ZPED, q);
      v.ped.rotation.y = q * Math.sin(tempo * 0.4 + i) * 0.06;
      v.mostra.scale.setScalar(1 + (GRANDE - 1) * g);
      if (v.piani.length) {
        /* Le immagini si accendono con la porta e passano una dopo l'altra: quella che arriva si
           posa sopra quella che c'è. */
        const accesa = liscio(0.02, 0.22, f) * (1 - chiudi);
        const n = v.piani.length, periodo = 4.6, dissolvenza = 0.9;
        const c = tempo / periodo + i * 0.37;
        const ora = Math.floor(c) % n, dopo = (ora + 1) % n;
        const arriva = liscio(1 - dissolvenza / periodo, 1, c - Math.floor(c));
        v.piani.forEach((p, k) => {
          const pronto = !!p.userData.pronto;
          if (k === ora) { p.visible = pronto && accesa > 0; p.material.opacity = accesa; p.renderOrder = 1; }
          else if (k === dopo && n > 1) { p.visible = pronto && accesa > 0 && arriva > 0; p.material.opacity = accesa * arriva; p.renderOrder = 2; }
          else p.visible = false;
        });
      }
      if (v.fogli.length) {
        const ventaglio = g * (0.94 + 0.06 * Math.sin(tempo * 0.8));
        v.fogli.forEach((h) => {
          const k = h.userData.k - 2;
          h.rotation.z = -k * 0.22 * ventaglio;
          h.position.x = k * 0.09 * ventaglio;
        });
      }
      if (v.lente) {
        /* La lente scorre la pagina a otto; la riga blu si accende quando ci passa sopra. */
        const a = tempo * 0.7 + i;
        v.lente.position.x = Math.sin(a) * 0.22 * g;
        v.lente.position.y = 0.67 + Math.sin(a * 2) * 0.16 * g;
        const vicino = 1 - limita(Math.abs(v.lente.position.y - 0.67 - 0.0) / 0.12, 0, 1);
        v.righe[2].material.opacity = 0.35 + 0.6 * Math.max(vicino, 1 - g);
      }
    });
  };
  w.aggiorna = (dt, tempo) => {
    const meta = parseFloat(w.el.dataset.p || '0') || 0;
    /* Un salto: si va alla porta chiusa (data-salto è l'inizio del suo tratto) senza aprire quelle
       in mezzo, e da lì la porta si apre e il piedistallo esce, in 1,8 secondi. Il ritorno dopo un
       tratto fuori vista: si va lì e basta. */
    if (w.el.dataset.salto) {
      const da = parseFloat(w.el.dataset.salto);
      delete w.el.dataset.salto;
      apertura = { da: isNaN(da) ? meta : da, t: 0 };
      P = apertura.da;
    } else if (!apertura && tempo - ultimo > 0.25) {
      P = meta;
    }
    if (apertura) {
      apertura.t = Math.min(1, apertura.t + dt / 1.8);
      const e = apertura.t < 0.5 ? 2 * apertura.t * apertura.t : 1 - Math.pow(2 - 2 * apertura.t, 2) / 2;
      P = apertura.da + (meta - apertura.da) * e;
      if (apertura.t >= 1) apertura = null;
    } else {
      P = lerp(P, meta, verso(dt, 6));
      if (Math.abs(P - meta) < 0.0005) P = meta;
    }
    ultimo = tempo;
    applica(tempo);
    piazza(tempo);
  };
  applica(0);
}

const COSTRUTTORI = { portatile, server, lucchetto, finestre, distinta, aste, galleria };

/* --- L'avvio ------------------------------------------------------------------------------------ */
function webglDisponibile() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const perdi = gl.getExtension('WEBGL_lose_context');
    if (perdi) perdi.loseContext();
    return true;
  } catch (e) {
    return false;
  }
}

function avvia() {
  const elementi = Array.from(document.querySelectorAll('[data-disegno]'));
  if (!elementi.length || !webglDisponibile()) return;
  const disegni = [];
  for (const el of elementi) {
    const costruisci = COSTRUTTORI[el.dataset.disegno];
    if (!costruisci) continue;
    /* La galleria si disegna solo quando lite.js l'ha accesa (schermo largo, col movimento). */
    if (el.dataset.disegno === 'galleria' && !el.closest('.viva')) continue;
    try {
      const w = new Disegno(el);
      costruisci(w);
      w.ordina();
      w.ridimensiona();
      el.classList.add('vivo');
      disegni.push(w);
      const canvas = w.renderer.domElement;
      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); w.perso = true; el.classList.remove('vivo'); el.dispatchEvent(new CustomEvent('spento', { bubbles: true })); });
      canvas.addEventListener('webglcontextrestored', () => { w.perso = false; el.classList.add('vivo'); w.ridimensiona(); });

      /* Il puntatore: conta la figura intera, didascalia compresa. */
      const zona = el.closest('[data-zona]') || el;
      zona.addEventListener('pointerenter', () => { w.sopra = true; if (w.entra && w.t >= 1) w.entra(); });
      zona.addEventListener('pointerleave', () => { w.sopra = false; w.pxObiettivo = 0; });
      zona.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        w.pxObiettivo = limita(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      });
      zona.addEventListener('focusin', () => { w.sopra = true; if (w.entra && w.t >= 1) w.entra(); });
      zona.addEventListener('focusout', (e) => { if (!zona.contains(e.relatedTarget)) w.sopra = false; });
    } catch (e) {
      el.classList.remove('vivo');
      el.dispatchEvent(new CustomEvent('spento', { bubbles: true }));
    }
  }
  if (!disegni.length) return;
  document.documentElement.classList.add('webgl');

  const misura = new ResizeObserver((voci) => {
    for (const v of voci) {
      const w = disegni.find((d) => d.el === v.target);
      if (w && !w.perso) w.ridimensiona();
    }
  });
  disegni.forEach((w) => misura.observe(w.el));

  if (ridotto) return;
  const vista = new IntersectionObserver((voci) => {
    for (const v of voci) {
      const w = disegni.find((d) => d.el === v.target);
      if (w) w.visibile = v.isIntersecting;
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  disegni.forEach((w) => vista.observe(w.el));

  /* Col sipario d'apertura i disegni aspettano che la carta si alzi, per non disegnarsi sotto. */
  const attesa = document.documentElement.classList.contains('sipario-su') ? 1500 : 0;
  let prima = performance.now();
  const ciclo = (ora) => {
    const dt = Math.min(0.05, Math.max(0, (ora - prima) / 1000));
    prima = ora;
    for (const w of disegni) if (w.visibile && !w.perso) w.passo(dt, ora / 1000);
    requestAnimationFrame(ciclo);
  };
  setTimeout(() => { prima = performance.now(); requestAnimationFrame(ciclo); }, attesa);
}

avvia();
