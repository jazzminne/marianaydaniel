(() => {
  "use strict";
  const E = window.EVENTO, $ = (id) => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const texto = (id, t) => { const el = $(id); el.textContent = t; return el; };
  const crear = (tag, clase, t) => { const el = document.createElement(tag); if (clase) el.className = clase; if (t != null) el.textContent = t; return el; };
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const html = document.documentElement;
  const animar = html.classList.contains("anim") && !!window.gsap && !!window.ScrollTrigger;
  if (!animar) html.classList.remove("anim"); else gsap.registerPlugin(ScrollTrigger);

  // ---------- Datos ----------
  const codigo = new URLSearchParams(location.search).get("i");
  const invitado = (E.invitados || []).find((g) => g.codigo === codigo) || null;
  const varios = !!invitado && invitado.lugares > 1;
  const [n1, n2] = E.novios, inicio = new Date(E.inicio), fin = new Date(E.fin || +inicio + 288e5);
  const [y, m, d] = E.inicio.slice(0, 10).split("-").map(Number), dd = (n) => String(n).padStart(2, "0");
  document.title = `${n1} & ${n2} · Nuestra boda`;
  if (invitado) { texto("para", `Para ${invitado.nombre}`).hidden = false; texto("reservados", varios ? `Reservamos ${invitado.lugares} lugares para ustedes.` : "Reservamos un lugar para ti.").hidden = false; }
  const plural = (t) => varios ? t.replace("Te invitamos", "Los invitamos").replace("contigo", "con ustedes").replace("te esperamos", "los esperamos") : t;
  texto("n1", n1); texto("n2", n2); texto("fecha-num", `${dd(d)}.${dd(m)}.${y}`);
  texto("saludo", E.saludo); texto("mensaje", plural(E.mensaje)); texto("fecha-larga", E.fechaTexto);
  texto("lugar", E.lugar.nombre); texto("direccion", E.direccion); texto("despedida", plural(E.despedida)); texto("firma", `${n1} & ${n2}`);

  const dirLinea = `${E.lugar.nombre}, ${E.direccion.replace(/\s+/g, " ")}`, utc = (x) => x.toISOString().replace(/[-:]|\.\d{3}/g, "");
  $("btn-mapa").href = E.mapa || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dirLinea)}`;
  $("btn-cal").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Boda de ${n1} y ${n2}`)}&dates=${utc(inicio)}/${utc(fin)}&location=${encodeURIComponent(dirLinea)}`;

  function foto(img, f, sizes, prop, anchos = [500, 800, 1200]) {
    if (!f.startsWith("photo-")) { img.src = f; return; }
    const u = (w) => `https://images.unsplash.com/${f}?auto=format&fit=crop${prop ? `&ar=${prop}` : ""}&w=${w}&q=75`;
    img.sizes = sizes; img.srcset = anchos.map((w) => `${u(w)} ${w}w`).join(", "); img.src = u(anchos[1]);
  }
  foto($("foto-fondo"), E.fotos.fondo, "(max-aspect-ratio: 3/4) 80svh, 100vw", "", [800, 1400, 2200]);
  foto($("foto-retrato"), E.fotos.retrato, "340px", "", [500, 800]); $("foto-retrato").alt = `${n1} y ${n2}`;
  [$("foto-fondo"), $("foto-retrato")].forEach((f) => { const ok = () => f.classList.add("bajada"); f.complete ? ok() : ["load", "error"].forEach((e) => f.addEventListener(e, ok)); });
  foto($("foto-cierre"), E.fotos.cierre, "(max-aspect-ratio: 3/4) 80svh, 100vw", "", [800, 1400, 2200]);

  // la semana de la boda, con un corazón en el gran día
  (() => {
    const hueco = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
    ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].forEach((n, i) => {
      const c = crear("div"), num = new Date(Date.UTC(y, m - 1, d - hueco + i)).getUTCDate(), b = crear("b", i === hueco ? "boda" : "", num);
      if (i === hueco) b.setAttribute("aria-label", `${d}, día de la boda`);
      c.append(crear("small", "", n), b); $("semana").append(c);
    });
  })();

  if (E.galeria && E.galeria.fotos.length) {
    texto("galeria-titulo", E.galeria.titulo); $("galeria").hidden = false;
    E.galeria.fotos.forEach((f, i) => {
      const g = crear("figure", "aparece"), im = crear("img"); im.loading = "lazy"; im.alt = n1 + " y " + n2 + ", fotografía " + (i + 1);
      foto(im, f, "(min-width: 800px) 24vw, 78vw", "4:5", [400, 700, 1100]); g.append(im); $("fotos").append(g);
    });
  }

  if ((E.programa || []).length) E.programa.forEach((p) => {
    const li = crear("li", "aparece"), t = crear("div"); t.append(crear("p", "hora", p.hora), crear("h3", "", p.titulo)); if (p.texto) t.append(crear("p", "", p.texto));
    li.append(crear("i", "corazon"), t); $("programa-lista").append(li);
  }); else $("programa").remove();

  if (E.vestimenta) {
    texto("vest-texto", E.vestimenta.texto); if (E.vestimenta.nota) $("vest-nota").append(E.vestimenta.nota, crear("span", "desliza", " Desliza para verlas."));
    E.vestimenta.colores.forEach((k) => { const i = crear("i"); i.style.background = k; $("vest-colores").append(i); });
    E.vestimenta.ideas.forEach((f, i) => { const im = crear("img"); im.loading = "lazy"; im.alt = `Idea de vestimenta ${i + 1}`; foto(im, f, "(min-width: 800px) 20vw, 56vw", "5:7.6", [300, 500, 800]); $("ideas").append(im); });
  } else $("vestimenta").remove();

  if ((E.detalles || []).length) E.detalles.forEach((x) => { const a = crear("article", "aparece"); a.append(crear("h3", "", x.titulo), crear("p", "texto", x.texto)); $("detalles-lista").append(a); }); else $("detalles").remove();

  const dias = Math.ceil((inicio - Date.now()) / 864e5);
  texto("faltan", dias > 1 ? `Faltan ${dias} días` : dias === 1 ? "¡Falta un día!" : +fin > Date.now() ? "¡Hoy es el gran día!" : "Gracias por celebrar con nosotros");

  // los nombres largos se ajustan al ancho de la pantalla
  const ajustar = () => $$(".nombres").forEach((n) => { n.style.fontSize = ""; const libre = Math.min(innerWidth - 36, 900), w = n.scrollWidth; if (n.id && w > libre) n.style.fontSize = `${parseFloat(getComputedStyle(n).fontSize) * libre / w}px`; });
  document.fonts.ready.then(ajustar); addEventListener("resize", ajustar);

  // ---------- Movimiento ----------
  if (animar) {
    ScrollTrigger.batch(".aparece", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "power2.out", stagger: { amount: Math.min(0.6, els.length * 0.14) }, overwrite: "auto" }) });
    ScrollTrigger.create({ trigger: "#palacio", start: "top 78%", once: true, onEnter: () => $("palacio").classList.add("ya") });
    $$("#programa-lista li").forEach((li, i) => ScrollTrigger.create({ trigger: li, start: () => innerWidth >= 800 ? `top ${72 - i * 7}%` : "top 62%", onEnter: () => li.classList.add("ya"), onLeaveBack: () => li.classList.remove("ya") }));
    gsap.to("#foto-fondo", { yPercent: 3.5, ease: "none", scrollTrigger: { trigger: "#portada", start: "top top", end: "bottom top", scrub: true } });
    gsap.to("#foto-retrato", { yPercent: -9, ease: "none", scrollTrigger: { trigger: "#portada", start: "top top", end: "bottom top", scrub: true } });
    $$("#fotos img").forEach((im) => gsap.fromTo(im, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: im.parentNode, start: "top bottom", end: "bottom top", scrub: true } }));
    gsap.fromTo("#foto-cierre", { yPercent: -3.5 }, { yPercent: 3.5, ease: "none", scrollTrigger: { trigger: ".cierre", start: "top bottom", end: "bottom bottom", scrub: true } });
    addEventListener("load", () => ScrollTrigger.refresh());
  } else $$("#programa-lista li").forEach((li) => li.classList.add("ya"));

  // ---------- Confirmación ----------
  const form = $("form"), nombre = $("f-nombre"), acomp = $("f-acomp"), gracias = $("gracias");
  const clave = (c) => `rsvp:${E.id}:${c}`;
  const miClave = () => (invitado ? clave(invitado.codigo) : localStorage.getItem(clave("yo")));
  const leer = () => { try { return JSON.parse(localStorage.getItem(miClave())); } catch { return null; } };
  async function guardar(r) {
    const k = miClave() || clave(`libre:${Date.now().toString(36)}${crypto.getRandomValues(new Uint32Array(2)).join("").slice(0, 12)}`);
    if (E.rsvpEndpoint) {
      const res = await fetch(E.rsvpEndpoint, { method: "POST", body: JSON.stringify({ evento: E.id, libreId: invitado ? "" : k.split(":libre:")[1], ...r, bebidas: r.bebidas.join(", ") }) });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j || !j.ok) throw new Error((j && j.error) || `HTTP ${res.status}`);
    }
    if (!invitado) localStorage.setItem(clave("yo"), k);
    localStorage.setItem(k, JSON.stringify(r));
  }
  const maximo = invitado ? invitado.lugares - 1 : E.maxAcompanantesGeneral;
  for (let n = 0; n <= maximo; n++) acomp.append(new Option(n === 0 ? "Sin acompañantes" : n === 1 ? "1 acompañante" : `${n} acompañantes`, n));
  if (invitado) {
    nombre.value = invitado.nombre; nombre.readOnly = true; acomp.value = String(maximo);
    if (varios) { texto("op-si", "Ahí estaremos"); texto("op-no", "No podremos ir"); texto("va-titulo", "¿Nos acompañan?"); texto("ayuda-acomp", `Tienen ${invitado.lugares} lugares reservados en total.`); }
  }
  texto("rsvp-limite", `Te agradeceremos confirmar antes del ${E.confirmarAntesDe}.`);
  (E.bebidas || []).forEach((b) => { const l = crear("label", "bebida"), i = crear("input"); i.type = "checkbox"; i.name = "bebida"; i.value = b; l.append(i, crear("span", "", b)); $("bebidas").append(l); });
  const campos = () => { const no = form.va.value !== "si"; $("campo-restr").hidden = no; $("campo-bebidas").hidden = no || !(E.bebidas || []).length; $("campo-acomp").hidden = form.va.value !== "si" || maximo === 0; if (animar) ScrollTrigger.refresh(); };
  const error = (campo, id, msg) => { texto(id, msg); campo.classList.toggle("invalido", !!msg); };
  form.addEventListener("change", (e) => { if (e.target.name === "va") { campos(); error(e.target.closest(".campo"), "e-va", ""); } });
  nombre.addEventListener("input", () => error(nombre.closest(".campo"), "e-nombre", ""));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const n = nombre.value.trim().replace(/\s+/g, " "), va = form.va.value; let primero = null;
    if (n.length < 3) { error(nombre.closest(".campo"), "e-nombre", "Escribe tu nombre completo."); primero = nombre; }
    if (!va) { error($("campo-va"), "e-va", "Elige si podrás acompañarnos."); primero ??= form.querySelector('[name="va"]'); }
    if (primero) return primero.focus();
    const a = va === "si" ? Number(acomp.value || 0) : 0, b = $("enviar");
    const r = { codigo: invitado ? invitado.codigo : null, nombre: n, va, acompanantes: a, cuantos: va === "si" ? 1 + a : 0, bebidas: va === "si" ? $$('input[name="bebida"]:checked', form).map((i) => i.value) : [], restricciones: va === "si" ? $("f-restr").value.trim() : "", fecha: new Date().toISOString() };
    b.disabled = true; b.textContent = "Enviando…"; texto("e-envio", "");
    try { await Promise.all([guardar(r), espera(500)]); mostrar(r, true); }
    catch { texto("e-envio", "No pudimos enviar tu respuesta. Revisa tu conexión e inténtalo de nuevo."); }
    finally { b.disabled = false; b.textContent = "Enviar respuesta"; }
  });
  function mostrar(r, nuevo) {
    form.hidden = true; gracias.hidden = false;
    texto("gracias-titulo", r.va !== "si" ? "Te vamos a extrañar" : /^familia/i.test(r.nombre) ? "¡Gracias, familia!" : `¡Gracias, ${/ y /.test(r.nombre) ? r.nombre : r.nombre.split(" ")[0]}!`);
    texto("gracias-texto", r.va !== "si" ? "Gracias por avisarnos." : r.cuantos === 1 ? `Tu lugar está confirmado. Nos vemos en ${E.lugar.nombre}.` : `Confirmaste ${r.cuantos} lugares. Nos vemos en ${E.lugar.nombre}.`);
    if (nuevo) { gracias.focus({ preventScroll: true }); if (animar) gsap.from(gracias.children, { opacity: 0, y: 14, duration: 0.9, ease: "power2.out", stagger: 0.12 }); }
    if (animar) ScrollTrigger.refresh();
    if (nuevo) gracias.scrollIntoView({ block: "center", behavior: animar ? "smooth" : "auto" });
  }
  $("cambiar").addEventListener("click", () => {
    const r = leer(); gracias.hidden = true; form.hidden = false;
    if (r) { if (!invitado) nombre.value = r.nombre; form.querySelector(`[name="va"][value="${r.va}"]`).checked = true; acomp.value = String(Math.min(r.acompanantes || 0, maximo)); $("f-restr").value = r.restricciones || ""; $$('input[name="bebida"]', form).forEach((i) => { i.checked = (r.bebidas || []).includes(i.value); }); }
    campos();
  });
  const previa = leer(); if (previa) mostrar(previa, false);
})();
