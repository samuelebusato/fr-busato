/* ==========================================================================
   sito.js — la storia della pagina (prototipo 3 del nuovo sito, 2026-11-28).

   La pagina racconta l'edificio di F.R. un piano alla volta. Lo stato della storia è una sola
   grandezza, f: 0 l'edificio chiuso sotto il titolo, 0,5 la vista esplosa, 1 chi siamo,
   2 i partner e le certificazioni, 3 i servizi, 4 le fondamenta della consulenza.
   Questo script legge lo scroll e ne ricava f, accende il menu e l'ascensore, fa sparire il
   titolo, porta ai piani con un clic. La scena 3D (edificio-3d.js) legge f da window.frStoria
   e muove la camera dentro i piani; senza WebGL resta il disegno fermo, e senza JavaScript la
   pagina si legge comunque tutta: il disegno, il titolo, i fogli in fila.
   Con «riduci il movimento» la storia va per stati interi, senza le vie di mezzo.
   ========================================================================== */
(() => {
  'use strict';

  const palco = document.querySelector('.palco');
  if (!palco) return;
  document.documentElement.classList.add('js');

  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  const stretto = matchMedia('(max-width: 64rem)');
  const testata = document.querySelector('.testata');
  const titolo = document.querySelector('.palco-titolo');
  const passi = [...document.querySelectorAll('.passo')];
  const fogli = passi.map((p) => p.querySelector('.foglio'));
  const comandi = [...document.querySelectorAll('[data-vai]')];
  const PASSO_DI = { '#inizio': 0, '#chi-siamo': 1, '#partner': 2, '#servizi': 3, '#consulenza': 4 };

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // Lo stato condiviso con la scena 3D.
  const storia = window.frStoria = {
    fMeta: 0, fVista: 0, mobile: false, ridotto: ridotto.matches, W: 0, H: 0, regioni: null, versione: 0,
  };

  // --- Le misure: i fogli, i punti dello scroll, le regioni libere dello schermo --------

  let ancore = [];

  function misura() {
    const W = palco.clientWidth, H = palco.clientHeight;
    const alto = testata.offsetHeight;
    const mobile = stretto.matches;

    // I fogli: sul largo si fermano centrati nello spazio sotto la testata. Un foglio più alto
    // dello schermo si ferma invece col fondo in vista (top negativo): prima scorre tutto, poi
    // resta fermo finché il piano dura. La scena arriva al piano quando ne arriva la cima.
    const fermo = [];
    const arrivo = fogli.map((f, k) => {
      if (!f) return 0;
      if (mobile) { f.style.top = ''; return H * 0.5; }
      const libero = H - alto, alt = f.offsetHeight;
      if (alt > libero - 24) {
        fermo[k] = Math.round(H - alt - 16);
        f.style.top = `${fermo[k]}px`;
        return alto + 12;
      }
      fermo[k] = Math.round(alto + clamp((libero - alt) / 2, 12, libero * 0.12));
      f.style.top = `${fermo[k]}px`;
      return fermo[k];
    });

    // Dove arriva ogni foglio nello scroll (T), e quanto scroll serve per passarci (R): sul largo
    // il passaggio comincia quando il foglio di prima comincia ad andarsene (E), così la scena
    // resta sul piano finché il suo foglio si legge tutto.
    ancore = passi.map((p, k) => {
      if (k === 0) return { T: 0, R: 1, E: 0 };
      const cima = p.getBoundingClientRect().top + scrollY;
      const A = cima + parseFloat(getComputedStyle(p).paddingTop);
      const E = mobile ? 0 : cima + p.offsetHeight - fermo[k] - fogli[k].offsetHeight;
      return { T: A - arrivo[k], E, R: 0 };
    });
    for (let k = 1; k < ancore.length; k++) {
      const disponibile = ancore[k].T - ancore[k - 1].T;
      if (k === 1) ancore[k].R = Math.max(1, ancore[k].T);
      else if (mobile) ancore[k].R = Math.max(1, Math.min(disponibile, H * 0.3));
      else ancore[k].R = Math.max(1, Math.min(disponibile, Math.max(ancore[k].T - ancore[k - 1].E, H * 0.3)));
    }

    // Le regioni dello schermo dove la scena mette ciò che mostra: sul largo a sinistra del
    // foglio, sul telefono nella metà alta. [x0, y0, x1, y1] in pixel del palco.
    const regPiano = (k) => {
      if (mobile) return [0, alto, W, H * 0.5];
      const bordo = fogli[k] ? fogli[k].getBoundingClientRect().left : W * 0.6;
      return [0, alto, bordo - 24, H];
    };
    storia.regioni = {
      chiuso: mobile ? [0, alto + H * 0.3, W, H] : [W * 0.1, alto + H * 0.26, W * 0.9, H],
      esploso: mobile ? [0, alto, W, H * 0.78] : regPiano(1),
      piani: [null, regPiano(1), regPiano(2), regPiano(3), regPiano(4)],
    };
    Object.assign(storia, { mobile, W, H, ridotto: ridotto.matches });
    storia.versione++;
    storia.fMeta = daScroll();
  }

  function daScroll() {
    const y = scrollY;
    let f = 0;
    for (let k = 1; k < ancore.length; k++) {
      const { T, R } = ancore[k];
      if (y >= T - R) f = k - 1 + clamp((y - (T - R)) / R);
    }
    return f;
  }

  // Con il movimento ridotto la storia va per stati interi.
  const aScatti = (f) => (f < 0.25 ? 0 : f < 0.75 ? 0.5 : Math.round(f));

  // --- Il titolo, il menu e l'ascensore, i contatori ----------------------------------

  function mostraTitolo(f) {
    const v = clamp(1 - f / 0.35);
    titolo.style.opacity = v.toFixed(3);
    titolo.style.transform = `translateY(${((1 - v) * -40).toFixed(1)}px)`;
    palco.style.setProperty('--f', f.toFixed(4));
  }

  let pianoSegnato = -1;
  function segna(f) {
    const n = f < 0.75 ? 0 : Math.round(f);
    if (n === pianoSegnato) return;
    pianoSegnato = n;
    for (const a of comandi) {
      const tondo = !a.classList.contains('bottone') && !a.classList.contains('marchio');
      if (tondo && +a.dataset.vai === n) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }

  let contato = false;
  const contatori = [...document.querySelectorAll('[data-conta]')];
  function conta() {
    if (contato) return;
    contato = true;
    for (const el of contatori) {
      const fine = +el.dataset.conta;
      if (ridotto.matches) { el.textContent = fine; continue; }
      const t0 = performance.now();
      const passo = (ora) => {
        const t = clamp((ora - t0) / 1400);
        el.textContent = Math.round(fine * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    }
  }

  // --- Andare a un piano: lo scroll salta, la camera ci arriva da sé --------------------

  function vai(n, conFuoco) {
    const top = n === 0 ? 0 : Math.ceil(ancore[n].T + 2);
    window.scrollTo(0, top);
    history.replaceState(null, '', n === 0 ? '#inizio' : `#${passi[n].id}`);
    storia.fMeta = daScroll();
    if (n > 0) {
      const f = fogli[n];
      f.classList.remove('arriva');
      void f.offsetWidth;          // ricomincia l'animazione d'arrivo
      f.classList.add('arriva');
      if (conFuoco) passi[n].querySelector('h2')?.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('[data-vai]');
    if (!a) return;
    const n = +a.dataset.vai;
    if (Number.isNaN(n)) return;
    e.preventDefault();
    vai(n, true);
  });
  // La scena 3D chiede di andare a un piano quando se ne clicca uno.
  addEventListener('fr:vai', (e) => vai(e.detail, true));

  // --- Il ciclo: f insegue lo scroll con un'inerzia breve -------------------------------

  let ultimo = performance.now(), mostrato = -1;
  function ciclo(ora) {
    const dt = Math.min(0.1, (ora - ultimo) / 1000);
    ultimo = ora;
    if (ridotto.matches) storia.fVista = aScatti(storia.fMeta);
    else {
      storia.fVista += (storia.fMeta - storia.fVista) * (1 - Math.exp(-dt * 6));
      if (Math.abs(storia.fMeta - storia.fVista) < 0.0006) storia.fVista = storia.fMeta;
    }
    if (storia.fVista !== mostrato) { mostraTitolo(storia.fVista); mostrato = storia.fVista; }
    requestAnimationFrame(ciclo);
  }

  // I contatori partono quando il foglio di chi siamo comincia a entrare.
  addEventListener('scroll', () => {
    storia.fMeta = daScroll();
    segna(storia.fMeta);
    if (storia.fMeta >= 0.4) conta();
  }, { passive: true });
  let attesa = 0;
  addEventListener('resize', () => {
    cancelAnimationFrame(attesa);
    attesa = requestAnimationFrame(() => { misura(); segna(storia.fMeta); });
  });
  ridotto.addEventListener?.('change', () => { storia.ridotto = ridotto.matches; storia.versione++; });

  function avvia() {
    misura();
    const daHash = PASSO_DI[location.hash];
    if (daHash) vai(daHash, false);
    storia.fMeta = daScroll();
    storia.fVista = ridotto.matches ? aScatti(storia.fMeta) : storia.fMeta;
    if (!ridotto.matches && storia.fMeta < 0.4) contatori.forEach((el) => { el.textContent = '0'; });
    segna(storia.fMeta);
    if (storia.fMeta >= 0.4) conta();
    requestAnimationFrame(ciclo);
  }
  avvia();
  document.fonts?.ready.then(() => { misura(); });
})();
