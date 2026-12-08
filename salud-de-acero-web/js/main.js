/* Salud de Acero · main.js
   Orden: ayudantes y tokens → lo que siempre funciona (WhatsApp, menú, horario, barra) →
   scroll suave → animaciones (solo con GSAP y sin "Reducir movimiento"). */
(() => {
  'use strict';

  /* ---------- 1. Ayudantes, banderas y tokens de movimiento ---------- */
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { return fn(); } catch (e) { console.warn('[salud-de-acero]', e); } };

  // Enérgica y precisa (ficha de movimiento aprobada). Pareja de los tokens de css/estilos.css
  const M = { ease: 'expo.out', easeIO: 'power3.inOut', pop: 'back.out(1.8)', dur: 0.9, stagger: 0.06, dist: 56, lerp: 0.1 };

  if (!hasGSAP) html.classList.remove('js');
  else {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  /* ---------- 2. WhatsApp: cada botón con su mensaje ---------- */
  const WA = '524939490763';
  safe(() => $$('[data-wa]').forEach((a) => { a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`; }));

  /* ---------- 3. Horario en vivo (hora de Fresnillo) ---------- */
  // Día de la semana: 0 domingo ... 6 sábado → [abre, cierra] en horas
  const HORARIO = { 0: [10, 14], 1: [6, 23], 2: [6, 23], 3: [6, 23], 4: [6, 23], 5: [6, 23], 6: [7, 15] };
  const hora12 = (h) => `${h % 12 || 12} ${h < 12 ? 'a.m.' : 'p.m.'}`;
  const ahoraMX = () => {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    const g = (t) => (p.find((x) => x.type === t) || {}).value;
    const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
    return { dia, h: Number(g('hour')) + Number(g('minute')) / 60 };
  };
  const pintarHorario = () => safe(() => {
    const { dia, h } = ahoraMX();
    if (dia < 0) return;
    const [abre, cierra] = HORARIO[dia];
    let abierto = false; let corto; let largo; let texto;
    if (h >= abre && h < cierra) {
      abierto = true; corto = 'Abierto'; largo = `Cierra a las ${hora12(cierra)}`;
      texto = `Abierto ahora · cierra a las ${hora12(cierra)}`;
    } else if (h < abre) {
      corto = 'Cerrado'; largo = `Abre hoy a las ${hora12(abre)}`;
      texto = `Cerrado ahora · abre hoy a las ${hora12(abre)}`;
    } else {
      const sig = HORARIO[(dia + 1) % 7][0];
      corto = 'Cerrado'; largo = `Abre mañana a las ${hora12(sig)}`;
      texto = `Cerrado ahora · abre mañana a las ${hora12(sig)}`;
    }
    $$('[data-latido]').forEach((el) => el.classList.toggle('latido--off', !abierto));
    const c = $('[data-estado-corto]'); if (c) c.textContent = corto;
    const l = $('[data-estado-largo]'); if (l) l.textContent = largo;
    const t = $('[data-estado-texto]'); if (t) t.textContent = texto;
    $$('[data-dias]').forEach((li) => li.classList.toggle('hoy', li.dataset.dias.split(',').map(Number).includes(dia)));
  });
  pintarHorario();
  setInterval(pintarHorario, 60000);

  /* ---------- 4. Scroll suave y anclas ---------- */
  let lenis = null;
  if (hasGSAP && !RM && window.Lenis && M.lerp) {
    safe(() => {
      lenis = new Lenis({ lerp: M.lerp, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    });
  }
  const navAlto = () => ($('[data-nav]') ? $('[data-nav]').offsetHeight : 64);
  const irA = (el) => {
    if (lenis) lenis.scrollTo(el, { offset: -navAlto(), duration: 1.3 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navAlto(), behavior: RM ? 'auto' : 'smooth' });
  };

  /* ---------- 5. Menú del celular ---------- */
  const btnMenu = $('[data-menu]');
  const panel = $('[data-panel]');
  const cerrarMenu = () => {
    if (!panel || panel.hidden) return;
    panel.hidden = true; btnMenu.setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
  };
  if (btnMenu && panel) {
    btnMenu.addEventListener('click', () => {
      const abrir = panel.hidden;
      panel.hidden = !abrir; btnMenu.setAttribute('aria-expanded', String(abrir));
      if (lenis) abrir ? lenis.stop() : lenis.start();
      if (abrir) { const a = $('a', panel); if (a) a.focus(); }
    });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const estaba = !panel.hidden; cerrarMenu(); if (estaba) btnMenu.focus(); } });
  }
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id && d.getElementById(id);
    if (!el) return;
    e.preventDefault();
    cerrarMenu();
    irA(el);
    history.replaceState(null, '', `#${id}`);
  });

  /* ---------- 6. Borde del menú y barra fija del celular ---------- */
  safe(() => {
    const nav = $('[data-nav]');
    const barra = $('[data-barra]');
    const ctaPortada = $('[data-camino-hasta]');
    const ubic = $('#ubicacion');
    let pasoPortada = false; let enUbicacion = false;
    const actualizar = () => { if (barra) barra.classList.toggle('ver', pasoPortada && !enUbicacion); };
    const onScroll = () => { if (nav) nav.classList.toggle('con-borde', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (!('IntersectionObserver' in window)) { if (barra) barra.classList.add('ver'); return; }
    if (ctaPortada) new IntersectionObserver(([en]) => { pasoPortada = !en.isIntersecting && en.boundingClientRect.top < 0; actualizar(); }).observe(ctaPortada);
    if (ubic) new IntersectionObserver(([en]) => { enUbicacion = en.isIntersecting; actualizar(); }, { rootMargin: '0px 0px -20% 0px' }).observe(ubic);
  });

  /* ---------- 7. La línea de pulso: del anillo rojo al botón ---------- */
  const LATIDO = [[0, 0], [0.06, -0.3], [0.12, 0.28], [0.21, -1], [0.32, 1.1], [0.42, -0.62], [0.49, 0.32], [0.55, 0],
    [0.66, 0], [0.71, -0.42], [0.77, 0.46], [0.83, -0.22], [0.88, 0]];
  const tramo = (x0, x1, y) => {
    const len = Math.abs(x1 - x0);
    const dir = Math.sign(x1 - x0) || -1;
    const W = Math.min(len * 0.72, 170);
    const A = Math.max(10, Math.min(30, W * 0.2));
    const s = x0 + (dir * (len - W)) / 2;
    let p = '';
    LATIDO.forEach(([f, k]) => { p += ` L${(s + dir * f * W).toFixed(1)},${(y + k * A).toFixed(1)}`; });
    return `${p} L${x1.toFixed(1)},${y.toFixed(1)}`;
  };
  const trazarCamino = () => {
    const svg = $('.pulso');
    const desde = $('[data-camino-desde]');
    const hasta = $('[data-camino-hasta]');
    if (!svg || !desde || !hasta) return null;
    const h = svg.getBoundingClientRect();
    const a = desde.getBoundingClientRect();
    const b = hasta.getBoundingClientRect();
    const r = (a.width * 97) / 200;
    const cx = a.left + a.width / 2 - h.left;
    const cy = a.top + a.height / 2 - h.top;
    const by = b.top + b.height / 2 - h.top;
    const bRight = b.right - h.left;
    let dPath;
    if (Math.abs(by - cy) < r * 0.96 && cx - r > bRight + 60) {
      const sx = cx - Math.sqrt(r * r - (by - cy) * (by - cy));
      dPath = `M${sx.toFixed(1)},${by.toFixed(1)}${tramo(sx, bRight + 8, by)}`;
    } else {
      const top = b.top - h.top;
      const y0 = cy + r;
      const ym = (y0 + top) / 2;
      const bx = Math.min(b.left + b.width * 0.62 - h.left, cx - 40);
      dPath = `M${cx.toFixed(1)},${y0.toFixed(1)} L${cx.toFixed(1)},${ym.toFixed(1)}${tramo(cx, bx, ym)} L${bx.toFixed(1)},${(top - 6).toFixed(1)}`;
    }
    svg.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
    const path = $('path', svg);
    path.setAttribute('d', dPath);
    return path;
  };
  safe(trazarCamino);
  let anchoCamino = window.innerWidth; let rCamino;
  window.addEventListener('resize', () => {
    if (window.innerWidth === anchoCamino) return;
    anchoCamino = window.innerWidth;
    clearTimeout(rCamino);
    rCamino = setTimeout(() => safe(() => {
      const p = trazarCamino();
      if (p && hasGSAP) gsap.set(p, { strokeDasharray: 'none', strokeDashoffset: 0 });
    }), 200);
  });

  if (!hasGSAP || RM) return;   // sin librerías o con "Reducir movimiento": todo completo y quieto

  /* ---------- 8. Estados iniciales ---------- */
  gsap.set('.hero__line-in', { yPercent: 130, y: 0 });
  html.classList.add('ok');

  /* ---------- 9. Firma: aro → titular → escalera → pulso → el botón late ---------- */
  const firmaPortada = () => {
    const camino = trazarCamino();
    const aro = $('.portada .anillo__aro');
    const foto = $('.portada .anillo__foto');
    const sello = $('.portada .anillo__sello');
    const btn = $('[data-camino-hasta]');
    const onda = $('.btn__onda', btn);
    const Laro = aro.getTotalLength();
    const Lcam = camino ? camino.getTotalLength() : 0;
    const tl = gsap.timeline({ defaults: { ease: M.ease } });
    tl.set(btn, { autoAlpha: 0 })
      .fromTo(aro, { strokeDasharray: Laro, strokeDashoffset: Laro, autoAlpha: 1 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.1, ease: M.easeIO }, 0)
      .fromTo('.nav [data-pieza]', { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: M.dur, stagger: M.stagger }, 0.1)
      .fromTo('.hero__line-in', { yPercent: 130 }, { yPercent: 0, duration: M.dur * 1.2, stagger: M.stagger * 1.6 }, 0.15)
      .fromTo('.portada .ceja', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: M.dur }, 0.1)
      .fromTo(foto, { clipPath: 'circle(0% at 50% 50%)', autoAlpha: 1 }, { clipPath: 'circle(50% at 50% 50%)', autoAlpha: 1, duration: 1.1, ease: M.easeIO }, 0.55)
      .fromTo($('img', foto), { scale: 1.2 }, { scale: 1, duration: 1.6 }, 0.55)
      .fromTo(sello, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: 'none' }, 1.1)
      .fromTo('.hero__sub, .dato, .portada__cta p', { autoAlpha: 0, y: M.dist * 0.5 }, { autoAlpha: 1, y: 0, duration: M.dur, stagger: M.stagger }, 0.75);
    if (camino) tl.fromTo(camino, { strokeDasharray: Lcam, strokeDashoffset: Lcam, autoAlpha: 1 }, { strokeDashoffset: 0, duration: 1.0, ease: M.easeIO }, 1.05);
    tl.fromTo(btn, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: M.pop }, 1.85)
      .fromTo(btn, { scale: 1 }, { scale: 1.05, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, 2.3)
      .fromTo(onda, { autoAlpha: 0.9, scale: 1 }, { autoAlpha: 0, scale: 1.35, duration: 0.7, ease: 'power2.out' }, 2.3)
      .add(() => { if (camino) gsap.set(camino, { strokeDasharray: 'none' }); });
    return tl;
  };
  let tl = null;
  const saltar = () => { if (tl && tl.isActive()) tl.progress(1); };
  $('[data-portada]').addEventListener('pointerdown', saltar);
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') saltar(); });

  /* ---------- 10. Efectos de scroll ---------- */
  const splitReveals = () => safe(() => {
    if (!window.SplitText) return;
    $$('[data-split]').forEach((el) => {
      const mode = el.dataset.split === 'words' ? 'words' : 'lines';
      SplitText.create(el, {
        type: mode, mask: mode, linesClass: 'linea', wordsClass: 'palabra', autoSplit: true,
        onSplit: (self) => gsap.from(self[mode], {
          yPercent: 130, duration: M.dur, stagger: M.stagger * 1.4, ease: M.ease,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      });
    });
  });

  safe(() => $$('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: M.dist * 0.6, autoAlpha: 0, duration: M.dur, ease: M.ease, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  }));

  // Números de estación: entran con rebote corto
  safe(() => $$('[data-pop]').forEach((el) => {
    gsap.from(el.children, { scale: 0.4, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: M.pop, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  }));

  // Línea de pulso: se dibuja al entrar o avanza con el scroll
  safe(() => $$('[data-draw]').forEach((svg) => {
    const p = $('path', svg); const L = p.getTotalLength();
    gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
    const scrub = svg.hasAttribute('data-draw-scrub');
    gsap.to(p, { strokeDashoffset: 0, duration: 1.2, ease: scrub ? 'none' : M.easeIO,
      scrollTrigger: scrub ? { trigger: svg, start: 'top 90%', end: 'bottom 45%', scrub: true } : { trigger: svg, start: 'top 85%', once: true } });
  }));

  // Recorrido: cada foto se abre desde un círculo, como el anillo
  safe(() => $$('[data-abrir]').forEach((fig, i) => {
    gsap.fromTo(fig, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 1.1, delay: (i % 2) * 0.08, ease: M.easeIO,
      scrollTrigger: { trigger: fig, start: 'top 88%', once: true }, onComplete: () => gsap.set(fig, { clearProps: 'clipPath' }) });
    gsap.from($('img', fig), { scale: 1.18, duration: 1.5, ease: M.ease, scrollTrigger: { trigger: fig, start: 'top 88%', once: true } });
  }));

  // Calificación: el aro se traza alrededor del 4.6
  safe(() => {
    const aro = $('[data-nota-aro]'); if (!aro) return;
    const L = aro.getTotalLength();
    gsap.fromTo(aro, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.4, ease: M.easeIO,
      scrollTrigger: { trigger: '[data-nota]', start: 'top 80%', once: true } });
  });

  // Cierre: el botón late una vez, como en la portada
  safe(() => {
    const b = $('[data-late]'); if (!b) return;
    ScrollTrigger.create({ trigger: b, start: 'top 85%', once: true, onEnter: () => {
      gsap.timeline({ delay: 0.5 })
        .to(b, { scale: 1.05, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' })
        .fromTo($('.btn__onda', b), { autoAlpha: 0.9, scale: 1 }, { autoAlpha: 0, scale: 1.35, duration: 0.7, ease: 'power2.out' }, 0);
    } });
  });

  /* ---------- 11. Arranque ---------- */
  Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))])
    .then(() => {
      tl = safe(firmaPortada);
      splitReveals();
      ScrollTrigger.refresh();
      if (location.hash) { const el = d.getElementById(location.hash.slice(1)); if (el) setTimeout(() => irA(el), 300); }
    });
})();
