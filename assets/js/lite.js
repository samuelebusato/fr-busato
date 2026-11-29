/* ==========================================================================
   lite.js — le animazioni della pagina «lite» (prototipo, ramo nuovo-sito-lite, 2026-11-29).
   Tutto è JavaScript semplice, senza librerie: le entrate con IntersectionObserver, ciò che segue lo
   scroll in un solo requestAnimationFrame. Muove solo transform e opacity.
   Gli stati di partenza (invisibile, spostato) li accende la classe .anim, che si mette solo se il
   movimento ridotto è spento: col movimento ridotto la pagina è ferma e tutta visibile, senza
   JavaScript anche. I disegni in 3D sono in disegni-3d.js; le voci delle aree glieli comandano
   (data-attivo). Un'eccezione voluta a «solo transform e opacity»: il tratto di penna che cancella il
   «prima» dei clienti allunga lo sfondo di poche parole, una volta sola.
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var anim = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  html.classList.add('js');
  if (anim) html.classList.add('anim');

  var tutti = function (sel, dentro) { return Array.prototype.slice.call((dentro || document).querySelectorAll(sel)); };
  var limita = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* --- Le parole: un titolo diventa una fila di parole, ognuna animabile -------------------- */
  function dividiParole(el, classe, avvolgi) {
    var testo = el.textContent.replace(/\s+/g, ' ').trim();
    var fila = document.createElement('span');
    fila.setAttribute('aria-hidden', 'true');
    testo.split(' ').forEach(function (parola, i, parole) {
      var s = document.createElement('span');
      s.className = classe;
      if (avvolgi) {
        var dentro = document.createElement('span');
        dentro.textContent = parola;
        dentro.style.setProperty('--i', i);
        s.appendChild(dentro);
      } else {
        s.textContent = parola;
      }
      fila.appendChild(s);
      if (i < parole.length - 1) fila.appendChild(document.createTextNode(' '));
    });
    el.setAttribute('aria-label', testo);
    el.textContent = '';
    el.appendChild(fila);
    return tutti('.' + classe, fila);
  }

  if (anim) tutti('[data-parole]').forEach(function (el) { dividiParole(el, 'parola', true); });
  var paroleAccese = [];
  var manifesto = document.querySelector('[data-accendi]');
  if (anim && manifesto) paroleAccese = dividiParole(manifesto, 'parola-a', false);

  /* --- Il contachilometri: ogni cifra è una striscia che scorre fino al suo valore ---------- */
  function contachilometri(el) {
    var testo = el.textContent.trim();
    var vero = document.createElement('span');
    vero.className = 'nascosto';
    vero.textContent = testo;
    var visto = document.createElement('span');
    visto.setAttribute('aria-hidden', 'true');
    var k = 0;
    Array.prototype.forEach.call(testo, function (ch) {
      if (!/\d/.test(ch)) { visto.appendChild(document.createTextNode(ch)); return; }
      var cifra = document.createElement('span');
      cifra.className = 'cifra';
      var striscia = document.createElement('span');
      striscia.className = 'cifra-striscia';
      striscia.style.setProperty('--d', ch);
      striscia.style.setProperty('--k', k++);
      for (var n = 0; n < 20; n++) {
        var d = document.createElement('span');
        d.textContent = String(n % 10);
        striscia.appendChild(d);
      }
      cifra.appendChild(striscia);
      visto.appendChild(cifra);
    });
    el.textContent = '';
    el.appendChild(vero);
    el.appendChild(visto);
  }
  if (anim) tutti('[data-conta]').forEach(contachilometri);

  /* --- L'ufficio in prospetto, nel piede ---------------------------------------------------- */
  /* Ogni tratto riceve pathLength="1", così si disegna con lo stesso trucco delle costruzioni; le
     ombre, la luce, i led e il cursore invece compaiono sfumando. Finito il disegno, l'ufficio «vive»
     (la classe vivo accende le animazioni in loop) solo finché è in vista. */
  var ufficio = document.querySelector('.piede-ufficio');
  if (ufficio) {
    tutti('path, rect, line, circle, ellipse', ufficio).forEach(function (el) {
      if (el.closest('pattern') || el.matches('.u-ombra, .u-luce, .u-cursore, .u-led')) return;
      el.setAttribute('pathLength', '1');
      el.classList.add('u-t');
    });
    if (anim && 'IntersectionObserver' in window) {
      var ufficioPronto = false;
      new IntersectionObserver(function (v) {
        var dentro = v[0].isIntersecting;
        if (dentro && !ufficioPronto) {
          setTimeout(function () { ufficioPronto = true; ufficio.classList.add('vivo'); }, 2800);
          return;
        }
        if (ufficioPronto) ufficio.classList.toggle('vivo', dentro);
      }).observe(ufficio);
    }
  }

  /* --- Gli indici dello sfalsamento -------------------------------------------------------- */
  tutti('[data-gruppo]').forEach(function (g) {
    var k = 0;
    Array.prototype.forEach.call(g.children, function (c) {
      if (c.hasAttribute('data-rivela')) c.style.setProperty('--i', k++);
    });
  });
  tutti('.linea-tempo li').forEach(function (li, i) { li.style.setProperty('--i', i); });
  /* Le righe del prima e dopo dei clienti: si cancellano e si riscrivono una dopo l'altra. */
  tutti('.cambi').forEach(function (t) {
    tutti('[role="rowgroup"]:last-child .cambi-riga', t).forEach(function (r, i) { r.style.setProperty('--r', i); });
  });

  /* --- La carta di sicurezza: la rosetta di fili intrecciati, come sulle banconote ------------ */
  /* Tre anelli, ognuno in un suo strato SVG: ogni filo è una circonferenza che ondeggia, e i fili
     dello stesso anello sono sfasati fra loro, così si intrecciano. Sono generati qui per non
     scrivere migliaia di punti nella pagina; senza JavaScript la rosetta non c'è, ed è solo carta. */
  var guilloche = document.querySelector('[data-guilloche]');
  if (guilloche) {
    var NS = 'http://www.w3.org/2000/svg';
    [
      { R: 405, a: 30, m: 36, b: 12, n: 9, fili: 9, punti: 900 },
      { R: 268, a: 44, m: 20, b: 16, n: 5, fili: 8, punti: 720 },
      { R: 122, a: 64, m: 12, b: 0, n: 1, fili: 7, punti: 540 },
    ].forEach(function (anello, k) {
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '-500 -500 1000 1000');
      for (var j = 0; j < anello.fili; j++) {
        var fase = (j / anello.fili) * Math.PI * 2;
        var d = '';
        for (var p = 0; p <= anello.punti; p++) {
          var t = (p / anello.punti) * Math.PI * 2;
          var raggio = anello.R + anello.a * Math.sin(anello.m * t + fase) + anello.b * Math.sin(anello.n * t - fase);
          d += (p ? 'L' : 'M') + (raggio * Math.cos(t)).toFixed(1) + ' ' + (raggio * Math.sin(t)).toFixed(1);
        }
        var filo = document.createElementNS(NS, 'path');
        filo.setAttribute('d', d + 'Z');
        filo.setAttribute('pathLength', '1');
        filo.style.setProperty('--a', k);
        svg.appendChild(filo);
      }
      guilloche.appendChild(svg);
    });
  }

  /* --- Le entrate: una volta sola, quando l'elemento arriva in vista ------------------------- */
  var daVedere = tutti('[data-rivela], [data-traccia], [data-parole]');
  if (!anim || !('IntersectionObserver' in window)) {
    daVedere.forEach(function (el) { el.classList.add('visto', 'fermo'); });
  } else {
    var osserva = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (!v.isIntersecting) return;
        var el = v.target;
        el.classList.add('visto');
        osserva.unobserve(el);
        /* Finita l'entrata, il ritardo dello sfalsamento non deve frenare il passaggio del puntatore. */
        var i = parseFloat(el.style.getPropertyValue('--i')) || 0;
        setTimeout(function () { el.classList.add('fermo'); }, 1400 + i * 70);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
    daVedere.forEach(function (el) { osserva.observe(el); });
  }

  /* --- Le croci di registro agli incroci della griglia dei partner -------------------------- */
  var griglia = document.querySelector('.griglia-loghi');
  function mettiCroci() {
    if (!griglia) return;
    var box = griglia.querySelector('.croci');
    var g = griglia.getBoundingClientRect();
    var punti = [];
    /* Le celle vicine danno lo stesso incrocio con un pixel di scarto: si tiene un punto solo. */
    tutti('.logo-cella', griglia).forEach(function (c) {
      var r = c.getBoundingClientRect();
      [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]].forEach(function (p) {
        var x = p[0] - g.left, y = p[1] - g.top;
        var doppio = punti.some(function (q) { return Math.abs(q[0] - x) < 4 && Math.abs(q[1] - y) < 4; });
        if (!doppio) punti.push([Math.round(x), Math.round(y)]);
      });
    });
    box.textContent = '';
    punti
      .sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; })
      .forEach(function (p, i) {
        var s = document.createElement('span');
        s.className = 'croce';
        s.style.left = p[0] + 'px';
        s.style.top = p[1] + 'px';
        s.style.setProperty('--i', i);
        box.appendChild(s);
      });
  }

  /* --- Il menu: la voce della sezione in cui si è, e il segno blu che ci scivola sotto ------- */
  /* Seguono lo scroll solo le voci che portano a una sezione di questa pagina (#…); la voce della
     pagina in cui si è (aria-current="page", la software house) tiene il segno quando nessuna
     sezione è accesa. */
  var voci = tutti('.menu a[href^="#"]');
  var sezioni = voci.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var paginaCorrente = document.querySelector('.menu a[aria-current="page"]');
  var segno = document.querySelector('.menu-segno');
  var attiva = -2;
  function posizionaSegno() {
    if (!segno) return;
    var a = attiva >= 0 ? voci[attiva] : paginaCorrente;
    if (!a) { segno.style.setProperty('--w', 0); return; }
    var pad = parseFloat(getComputedStyle(a).paddingLeft) || 0;
    segno.style.setProperty('--x', (a.offsetLeft + pad) + 'px');
    segno.style.setProperty('--w', Math.max(0, a.offsetWidth - 2 * pad));
  }
  function aggiornaMenu() {
    var linea = window.innerHeight * 0.4, nuova = -1;
    sezioni.forEach(function (s, i) {
      if (!s) return;
      var r = s.getBoundingClientRect();
      if (r.top <= linea && r.bottom > linea) nuova = i;
    });
    if (nuova === attiva) return;
    attiva = nuova;
    voci.forEach(function (a, i) {
      if (i === nuova) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    posizionaSegno();
  }

  /* Il menu del telefono. */
  var apri = document.querySelector('.menu-apri');
  var menu = document.getElementById('menu');
  function chiudiMenu(fuoco) {
    if (!menu.classList.contains('aperto')) return;
    menu.classList.remove('aperto');
    apri.setAttribute('aria-expanded', 'false');
    if (fuoco) apri.focus();
  }
  if (apri && menu) {
    apri.addEventListener('click', function () {
      var aperto = menu.classList.toggle('aperto');
      apri.setAttribute('aria-expanded', String(aperto));
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) chiudiMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudiMenu(true); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.pillola')) chiudiMenu(false); });
  }

  /* --- Il metodo: la riga si accende mentre si legge, e ogni tappa raggiunta ha il suo timbro - */
  var tappe = document.querySelector('[data-tappe]');
  var listaTappe = tappe ? tutti('.tappa', tappe) : [];
  function misuraTappe() {
    if (!listaTappe.length) return;
    var ultima = listaTappe[listaTappe.length - 1];
    var n = ultima.querySelector('.tappa-n');
    tappe.style.setProperty('--coda', (ultima.offsetHeight - n.offsetTop - n.offsetHeight / 2) + 'px');
  }
  function aggiornaTappe() {
    if (!listaTappe.length) return;
    var soglia = window.innerHeight * 0.58;
    var centri = listaTappe.map(function (t) {
      var r = t.querySelector('.tappa-n').getBoundingClientRect();
      return r.top + r.height / 2;
    });
    listaTappe.forEach(function (t, i) { t.classList.toggle('accesa', centri[i] <= soglia); });
    var tratto = centri[centri.length - 1] - centri[0];
    tappe.style.setProperty('--avanza', limita((soglia - centri[0]) / (tratto || 1), 0, 1).toFixed(4));
  }

  /* --- La frase di «Chi siamo», che si accende parola per parola ----------------------------- */
  function aggiornaManifesto() {
    if (!paroleAccese.length) return;
    var r = manifesto.getBoundingClientRect(), vh = window.innerHeight;
    var p = limita((vh * 0.88 - r.top) / (r.height + vh * 0.88 - vh * 0.42), 0, 1);
    var n = Math.round(p * paroleAccese.length);
    paroleAccese.forEach(function (s, i) { s.classList.toggle('accesa', i < n); });
  }

  /* --- Le voci delle aree ------------------------------------------------------------------------ */
  /* Sistemi: si accende la voce che si sta leggendo (o quella sotto il puntatore), e il disegno apre
     il cassetto che le corrisponde. Sicurezza: si spuntano le voci già lette, e il disegno chiude il
     lucchetto un poco a ogni spunta. Il disegno lo legge da data-attivo (disegni-3d.js). */
  var gruppiVoci = tutti('[data-voci]').map(function (ol) {
    var g = { ol: ol, voci: tutti('.voce', ol), disegno: document.querySelector(ol.getAttribute('data-voci')), somma: ol.getAttribute('data-modo') === 'somma', sopra: -1, ultimo: null };
    if (!g.somma && anim) {
      g.voci.forEach(function (v, i) {
        v.addEventListener('pointerenter', function () { g.sopra = i; aggiornaVoci(); });
        v.addEventListener('pointerleave', function () { g.sopra = -1; aggiornaVoci(); });
      });
    }
    return g;
  });
  function aggiornaVoci() {
    var vh = window.innerHeight;
    gruppiVoci.forEach(function (g) {
      var valore = -1;
      if (g.somma) {
        valore = 0;
        g.voci.forEach(function (v) {
          var b = v.getBoundingClientRect();
          var letta = b.top + b.height * 0.5 <= vh * 0.62;
          v.classList.toggle('spuntata', letta);
          if (letta) valore++;
        });
      } else {
        var r = g.ol.getBoundingClientRect();
        if (r.bottom > vh * 0.2 && r.top < vh) {
          g.voci.forEach(function (v, i) { if (v.getBoundingClientRect().top <= vh * 0.55) valore = i; });
        }
        if (g.sopra >= 0) valore = g.sopra;
        g.voci.forEach(function (v, i) { v.classList.toggle('attiva', i === valore); });
      }
      if (g.disegno && g.ultimo !== valore) { g.disegno.dataset.attivo = String(valore); g.ultimo = valore; }
    });
  }

  /* La rosetta gira piano mentre si attraversa la sezione: gli anelli in versi opposti, come la
     manopola di una cassaforte. */
  function aggiornaGuilloche() {
    if (!guilloche) return;
    var s = guilloche.parentElement.getBoundingClientRect(), vh = window.innerHeight;
    if (s.bottom < -vh * 0.2 || s.top > vh * 1.2) return;
    var p = limita((vh - s.top) / (vh + s.height), 0, 1);
    guilloche.style.setProperty('--giro', (p * 36).toFixed(2) + 'deg');
  }

  /* --- Clienti: il caso in grande, un cliente alla volta mentre si scorre -------------------- */
  /* Samuele, 2026-11-29: «io adotterei la versione "grande" ma se scrollo con il mouse devo passare
     i vari casi». La pista è alta quanto la finestra più un tratto per ogni caso: la fascia resta
     ferma (sticky) e la posizione nella pista sceglie il caso; la riga sopra il nome si riempie
     scorrendo, e un clic sul nome (o le frecce) porta a quel caso. Sul telefono e col movimento
     ridotto niente pista: i casi stanno uno sotto l'altro, senza schede. */
  var casi = document.querySelector('[data-casi]');
  var casiLista = casi && casi.querySelector('[role="tablist"]');
  var casiSchede = casi ? tutti('[role="tab"]', casi) : [];
  var casiPannelli = casiSchede.map(function (s) { return document.getElementById(s.getAttribute('aria-controls')); });
  var casiFissi = false, casiCorsa = 0, casoCorrente = -1;
  var stretto = window.matchMedia('(max-width: 48rem)');
  /* Le foto di un cliente (Gamma), come un video: una dopo l'altra, ognuna col suo movimento di camera
     e la sua barra che si riempie; quando la barra è piena si passa alla foto dopo (animationend).
     Fuori vista tutto si ferma (fermo-video); col movimento ridotto resta la prima foto, ferma. */
  var figureFoto = tutti('[data-foto]');
  function mostraFoto(fig, k) {
    var prima = fig.corrente;
    fig.corrente = k;
    fig.foto.forEach(function (f, i) {
      f.classList.toggle('uscente', i === prima && i !== k);
      f.classList.toggle('attiva', i === k);
    });
    fig.barre.forEach(function (b, i) { b.classList.toggle('fatta', i < k); b.classList.remove('in-corso'); });
    void fig.offsetWidth;
    if (fig.barre[k]) fig.barre[k].classList.add('in-corso');
  }
  figureFoto.forEach(function (fig) {
    fig.foto = tutti('.foto', fig);
    fig.barre = tutti('.video-barre > span', fig);
    fig.corrente = 0;
    if (!anim) return;
    fig.barre.forEach(function (b, i) {
      b.addEventListener('animationend', function () {
        if (i === fig.corrente) mostraFoto(fig, (i + 1) % fig.foto.length);
      });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (v) { fig.classList.toggle('fermo-video', !v[0].isIntersecting); }, { threshold: 0.2 }).observe(fig);
    }
    if (fig.barre[0]) fig.barre[0].classList.add('in-corso');
  });
  function mostraCaso(n) {
    if (n === casoCorrente) return;
    casoCorrente = n;
    casiSchede.forEach(function (s, i) {
      s.setAttribute('aria-selected', String(i === n));
      s.tabIndex = i === n ? 0 : -1;
    });
    casiPannelli.forEach(function (p, i) { p.hidden = i !== n; p.classList.remove('entra'); });
    void casiPannelli[n].offsetWidth;
    casiPannelli[n].classList.add('entra');
  }
  function misuraCasi() {
    if (!casi) return;
    casiFissi = anim && !stretto.matches;
    casi.classList.toggle('casi-fissi', casiFissi);
    casiLista.hidden = !casiFissi;
    casiPannelli.forEach(function (p) {
      if (casiFissi) p.setAttribute('role', 'tabpanel');
      else { p.removeAttribute('role'); p.hidden = false; }
    });
    casoCorrente = -1;
    if (!casiFissi) { casi.style.height = ''; return; }
    casiCorsa = Math.round(window.innerHeight * 0.8 * casiSchede.length);
    casi.style.height = (window.innerHeight + casiCorsa) + 'px';
    aggiornaCasi();
  }
  function aggiornaCasi() {
    if (!casiFissi) return;
    var n = casiSchede.length;
    var p = limita(-casi.getBoundingClientRect().top / casiCorsa, 0, 1);
    mostraCaso(Math.min(n - 1, Math.floor(p * n)));
    casiSchede.forEach(function (s, i) {
      var q = limita(p * n - i, 0, 1);
      s.querySelector('.casi-riga span').style.setProperty('--p', q.toFixed(4));
    });
  }
  function vaiAlCaso(i, fuoco) {
    var cima = casi.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.round(cima + (i + 0.1) * casiCorsa / casiSchede.length), behavior: 'smooth' });
    if (fuoco) casiSchede[i].focus({ preventScroll: true });
  }
  if (casi) {
    casiPannelli.forEach(function (p) {
      tutti('.grande-video, .grande-testo > *, .tappa-grande-n, .tappa-grande-testo > *', p).forEach(function (el, k) { el.style.setProperty('--k', k); });
    });
    casiSchede.forEach(function (s, i) { s.addEventListener('click', function () { vaiAlCaso(i, false); }); });
    casiLista.addEventListener('keydown', function (e) {
      var i = casiSchede.indexOf(document.activeElement);
      if (i < 0) return;
      var n = null;
      if (e.key === 'ArrowRight') n = Math.min(casiSchede.length - 1, i + 1);
      else if (e.key === 'ArrowLeft') n = Math.max(0, i - 1);
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = casiSchede.length - 1;
      if (n === null) return;
      e.preventDefault();
      vaiAlCaso(n, true);
    });
  }

  /* --- La galleria del portfolio ---------------------------------------------------------------- */
  /* La pista è alta quanto la finestra più un tratto per l'apertura e uno per sala: la fascia resta
     ferma e lo scorrimento diventa il cammino nella galleria. data-p, sul disegno, va da 0 al numero
     dei tratti, e disegni-3d.js lo legge a ogni fotogramma; qui si accende la scheda della porta
     aperta e si muovono i passi. I passi e i rimandi alle sale (l'elenco sotto, gli indirizzi con
     #compono e simili) portano davanti alla porta. Solo su uno schermo largo, col movimento e con
     WebGL: altrimenti le sale restano schede in fila, e i rimandi sono ancore normali. */
  var galleria = document.querySelector('[data-galleria]');
  var sale = galleria ? tutti('[data-sala]', galleria) : [];
  var passi = galleria ? tutti('.galleria-passi button', galleria) : [];
  var scenaGalleria = galleria && galleria.querySelector('[data-disegno="galleria"]');
  var largoGalleria = window.matchMedia('(min-width: 64.0625rem) and (min-height: 36rem)');
  var trattiGalleria = sale.length + 1;
  var galleriaViva = false, galleriaCorsa = 0, salaAccesa = -2;
  function conWebgl() {
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return false;
      var perdi = gl.getExtension('WEBGL_lose_context');
      if (perdi) perdi.loseContext();
      return true;
    } catch (e) { return false; }
  }
  var webglGalleria = !!(galleria && anim && conWebgl());
  function misuraGalleria() {
    if (!galleria) return;
    galleriaViva = webglGalleria && largoGalleria.matches && !galleria.classList.contains('spenta');
    galleria.classList.toggle('viva', galleriaViva);
    if (!galleriaViva) {
      galleria.style.height = '';
      galleria.classList.remove('in-apertura');
      sale.forEach(function (s) { s.classList.remove('attiva'); });
      salaAccesa = -2;
      return;
    }
    galleriaCorsa = Math.round(window.innerHeight * 0.95 * trattiGalleria);
    galleria.style.height = (window.innerHeight + galleriaCorsa) + 'px';
    aggiornaGalleria();
  }
  function aggiornaGalleria() {
    if (!galleriaViva) return;
    var p = limita(-galleria.getBoundingClientRect().top / galleriaCorsa, 0, 1) * trattiGalleria;
    scenaGalleria.dataset.p = p.toFixed(4);
    galleria.classList.toggle('in-apertura', p < 0.12);
    var n = sale.length, k = Math.floor(p - 1), f = p - 1 - k, accesa = -1;
    if (k >= n) accesa = n - 1;
    else if (k >= 0 && f >= 0.14 && (f < 0.74 || k === n - 1)) accesa = k;
    if (accesa !== salaAccesa) {
      salaAccesa = accesa;
      sale.forEach(function (s, i) { s.classList.toggle('attiva', i === accesa); });
    }
    var corrente = Math.max(0, Math.min(n - 1, k));
    passi.forEach(function (b, i) {
      b.querySelector('.passo-riga span').style.setProperty('--p', limita(p - 1 - i, 0, 1).toFixed(4));
      if (p >= 1 && i === corrente) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  /* Davanti alla porta i, a metà del suo tratto (0,46), con la porta aperta, lo schermo cresciuto e
     la scheda accesa. Ci si va
     con un salto, non scorrendo (Samuele, 2026-11-29: «quando clicco su uno devo passare
     direttamente a quella porta senza aprire tutte quelle prima»): la scena si spegne un attimo, la
     pagina va lì di colpo, il disegno va alla porta ancora chiusa senza passare dalle altre
     (data-salto, l'inizio del suo tratto) e la scena si riaccende; poi la porta si apre e il
     piedistallo esce («voglio comunque l'animazione di apertura di quella porta»), e la scheda
     arriva a porta aperta (classe apre). */
  var attesaSalto = 0, attesaApre = 0;
  function vaiAllaSala(i, subito) {
    var arriva = function () {
      var cima = galleria.getBoundingClientRect().top + window.scrollY;
      scenaGalleria.dataset.salto = (1 + i).toFixed(3);
      galleria.classList.add('apre');
      clearTimeout(attesaApre);
      attesaApre = setTimeout(function () { galleria.classList.remove('apre'); }, 2000);
      window.scrollTo({ top: Math.round(cima + ((1 + i + 0.46) / trattiGalleria) * galleriaCorsa), behavior: 'instant' });
      aggiornaGalleria();
    };
    clearTimeout(attesaSalto);
    if (subito) { arriva(); return; }
    galleria.classList.add('stacco');
    attesaSalto = setTimeout(function () {
      arriva();
      requestAnimationFrame(function () { requestAnimationFrame(function () { galleria.classList.remove('stacco'); }); });
    }, 230);
  }
  function salaDi(hash) {
    for (var i = 0; i < sale.length; i++) if ('#' + sale[i].id === hash) return i;
    return -1;
  }
  if (galleria) {
    passi.forEach(function (b, i) { b.addEventListener('click', function () { vaiAllaSala(i, false); }); });
    document.addEventListener('click', function (e) {
      if (!galleriaViva || e.defaultPrevented) return;
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a) return;
      var url = new URL(a.getAttribute('href'), location.href);
      if (url.pathname !== location.pathname) return;
      var i = salaDi(url.hash);
      if (i < 0) return;
      e.preventDefault();
      history.replaceState(null, '', url.hash);
      vaiAllaSala(i, false);
    });
    /* Chi arriva con l'indirizzo di una sala (dall'indice della software house) va alla sua porta. */
    var allArrivo = function () { var i = salaDi(location.hash); if (galleriaViva && i >= 0) vaiAllaSala(i, true); };
    /* Dopo il load: il browser fa il suo salto all'ancora, e questo viene dopo. */
    window.addEventListener('load', function () { setTimeout(allArrivo, 80); });
    window.addEventListener('hashchange', allArrivo);
    /* Se il disegno non parte (WebGL perso o rifiutato), le sale tornano schede in fila. */
    galleria.addEventListener('spento', function () { galleria.classList.add('spenta'); misuraGalleria(); });
  }
  /* Il giro dei documenti di frGest, nella scheda senza galleria: ogni tratto si disegna con
     pathLength, come l'ufficio del piede; sotto ogni documento, la sagoma che si accende. */
  tutti('.catena').forEach(function (svg) {
    tutti('.catena-doc', svg).forEach(function (g) {
      var sagoma = g.querySelector('path');
      if (!sagoma) return;
      var luce = sagoma.cloneNode(false);
      luce.setAttribute('class', 'catena-luce');
      g.insertBefore(luce, sagoma);
    });
    tutti('path, line', svg).forEach(function (el) {
      if (el.matches('.catena-luce, .catena-orbita')) return;
      el.setAttribute('pathLength', '1');
      el.classList.add('c-t');
    });
  });

  /* --- Lo scroll: un solo giro per fotogramma per tutto ciò che lo segue ---------------------- */
  var avanzamento = document.querySelector('.avanzamento span');
  var costruzioni = document.querySelector('.costruzioni');
  var inAttesa = false;
  function suScroll() {
    inAttesa = false;
    var alto = document.documentElement.scrollHeight - window.innerHeight;
    if (avanzamento) avanzamento.style.setProperty('--p', (alto > 0 ? window.scrollY / alto : 0).toFixed(4));
    if (anim && costruzioni && window.scrollY < window.innerHeight * 1.3) costruzioni.style.setProperty('--sy', (window.scrollY * 0.18).toFixed(1) + 'px');
    aggiornaMenu();
    aggiornaCasi();
    if (anim) { aggiornaTappe(); aggiornaManifesto(); aggiornaVoci(); aggiornaGuilloche(); aggiornaGalleria(); }
  }
  function chiedi() {
    if (inAttesa) return;
    inAttesa = true;
    requestAnimationFrame(suScroll);
  }
  window.addEventListener('scroll', chiedi, { passive: true });

  var attesaMisura = null;
  function misura() {
    mettiCroci();
    misuraTappe();
    misuraCasi();
    misuraGalleria();
    posizionaSegno();
    chiedi();
  }
  window.addEventListener('resize', function () {
    clearTimeout(attesaMisura);
    attesaMisura = setTimeout(misura, 120);
  });
  misura();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(misura);
  window.addEventListener('load', misura);

  /* --- Il sipario d'apertura: finito di alzarsi, se ne va davvero ---------------------------- */
  var sipario = document.querySelector('.sipario');
  if (sipario && html.classList.contains('sipario-su')) {
    sipario.addEventListener('animationend', function (e) {
      if (e.target === sipario) sipario.remove();
    });
  }

  /* --- Lo scorrimento morbido della rotella (proposta 3 del 2026-11-29) ------------------------ */
  /* La rotella del mouse non salta a scatti: la pagina scivola verso il punto chiesto, con
     un'inerzia breve (si posa in circa mezzo secondo). Non sequestra lo scorrimento: ogni scatto
     della rotella sposta la pagina di quanto la sposterebbe il browser, solo più morbido; la
     tastiera, la barra e i link restano quelli del browser. Solo col mouse e col movimento ridotto
     spento; mai col tasto Ctrl (lo zoom), mai sullo scorrimento di lato, mai dentro un riquadro che
     scorre da sé. */
  if (anim && mouse) {
    var meta = window.scrollY, posizione = window.scrollY, scivola = false, ultimo = 0;
    var fondo = function () { return document.documentElement.scrollHeight - window.innerHeight; };
    var scorreDentro = function (el, dy) {
      while (el && el !== document.body && el !== document.documentElement) {
        var s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true;
        }
        el = el.parentElement;
      }
      return false;
    };
    var passoRotella = function (ora) {
      var dt = Math.min(0.05, Math.max(0.001, (ora - ultimo) / 1000));
      ultimo = ora;
      posizione += (meta - posizione) * (1 - Math.exp(-dt * 9));
      if (Math.abs(meta - posizione) < 0.5) { posizione = meta; scivola = false; }
      window.scrollTo({ top: posizione, behavior: 'instant' });
      if (scivola) requestAnimationFrame(passoRotella);
    };
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      /* Il touchpad manda tanti spostamenti piccoli e ha già la sua inerzia: resta quella del browser. */
      if (!scivola && e.deltaMode === 0 && Math.abs(e.deltaY) < 50) return;
      if (scorreDentro(e.target, e.deltaY)) return;
      e.preventDefault();
      var d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (!scivola) { meta = posizione = window.scrollY; }
      meta = limita(meta + d, 0, fondo());
      if (!scivola) {
        scivola = true;
        ultimo = performance.now();
        requestAnimationFrame(passoRotella);
      }
    }, { passive: false });
  }

  /* --- La calamita dei bottoni: pochi pixel verso il puntatore -------------------------------- */
  if (anim && mouse) {
    tutti('[data-magnete]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(1) + 'px');
        b.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () {
        b.style.setProperty('--mx', '0px');
        b.style.setProperty('--my', '0px');
      });
    });
  }

})();
