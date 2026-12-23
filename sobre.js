// Sobre del inicio: cuatro solapas con las mismas flores de la portada y un sello con las iniciales.
// La portada ya está completa detrás; al abrirse las solapas, se ve.
(() => {
  "use strict";
  const E = window.EVENTO, $ = (id) => document.getElementById(id), sobre = $("sobre"), boton = $("abrir-sobre");
  const animar = document.documentElement.classList.contains("anim") && !!window.gsap;
  const solapas = [...sobre.querySelectorAll(".solapa")];
  scrollTo(0, 0); if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const [a, b] = E.novios.map((n) => n.trim()[0].toUpperCase());
  $("sello-letras").append(Object.assign(document.createElement("span"), { textContent: a }), Object.assign(document.createElement("span"), { textContent: b }));

  // ---------- Forma de las solapas (se recalcula con el tamaño de la pantalla) ----------
  const f = (n) => n.toFixed(1);
  // triángulo con la punta redondeada: de p a q pasando por la punta t
  const punta = (p, t, q, r) => {
    const hacia = (d) => { const l = Math.hypot(d[0] - t[0], d[1] - t[1]), k = r / l; return [t[0] + (d[0] - t[0]) * k, t[1] + (d[1] - t[1]) * k]; };
    const u = hacia(p), v = hacia(q);
    return `${f(p[0])} ${f(p[1])}L${f(u[0])} ${f(u[1])}Q${f(t[0])} ${f(t[1])} ${f(v[0])} ${f(v[1])}L${f(q[0])} ${f(q[1])}`;
  };
  function medir() {
    const W = sobre.clientWidth, H = sobre.clientHeight, r = Math.min(W, H) * 0.13, x = W / 2, y = H * 0.565;
    const orilla = {
      izq: punta([0, H * 0.3], [W * 0.56, H * 0.6], [0, H * 0.9], r),
      der: punta([W, H * 0.3], [W * 0.44, H * 0.6], [W, H * 0.9], r),
      abajo: punta([0, H * 0.815], [x, H * 0.5], [W, H * 0.815], r),
      arriba: punta([0, H * 0.385], [x, y + r * 0.25], [W, H * 0.385], r),
    };
    const cierra = { izq: "Z", der: "Z", abajo: `L${W} ${H}L0 ${H}Z`, arriba: `L${W} 0L0 0Z` };
    solapas.forEach((s) => {
      const n = s.dataset.lado, d = `M${orilla[n]}${cierra[n]}`;
      s.querySelector(".papel-solapa").style.clipPath = `path("${d}")`;
      const v = s.querySelector("svg"); v.setAttribute("viewBox", `0 0 ${W} ${H}`);
      v.querySelectorAll("path").forEach((p) => p.setAttribute("d", `M${orilla[n]}`));
    });
    sobre.style.setProperty("--punta", `${y - r * 0.18}px`);
  }
  medir(); addEventListener("resize", medir);

  // las flores: la misma foto que ya baja la portada
  const foto = $("foto-fondo");
  const vestir = () => { const u = foto.currentSrc || foto.src; if (u) { sobre.style.setProperty("--flores", `url("${u}")`); sobre.classList.add("con-flores"); } };
  addEventListener("DOMContentLoaded", () => { if (foto.complete && foto.naturalWidth) vestir(); else foto.addEventListener("load", vestir, { once: true }); });

  // ---------- Apertura ----------
  const arriba = () => { if (!sobre.hidden) scrollTo(0, 0); }; // siempre se abre desde la portada
  addEventListener("load", arriba); addEventListener("pageshow", arriba);
  const terminar = () => { removeEventListener("resize", medir); sobre.hidden = true; document.body.classList.remove("cerrado"); if (window.ScrollTrigger) ScrollTrigger.refresh(); };
  boton.addEventListener("click", () => {
    arriba(); boton.disabled = true; $("sobre-pista").classList.add("fuera");
    if (!animar) { terminar(); return; }
    const s = (n) => `.solapa[data-lado="${n}"]`;
    const tl = gsap.timeline({ onComplete: terminar });
    tl.to("#sobre-pista", { opacity: 0, duration: 0.35 }, 0)
      .to("#sello", { scale: 0.93, duration: 0.18, ease: "power2.out" }, 0).to("#sello", { scale: 1, duration: 0.3, ease: "power2.out" }, 0.18)
      // primero la solapa del sello, después la de abajo y al final los costados
      .to(s("arriba"), { rotationX: 112, duration: 2, ease: "power2.inOut" }, 0.38)
      .to(s("abajo"), { rotationX: -112, duration: 2, ease: "power2.inOut" }, 0.95)
      .to(s("izq"), { rotationY: -108, duration: 1.8, ease: "power2.inOut" }, 1.25)
      .to(s("der"), { rotationY: 108, duration: 1.8, ease: "power2.inOut" }, 1.25)
      .fromTo(".solapa .sombra", { opacity: 0 }, { opacity: 0.5, duration: 1.5, ease: "power1.in", stagger: { each: 0.3, from: "end" } }, 0.7)
      .fromTo("#foto-fondo", { scale: 1.08 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0.7);
  }, { once: true });
})();
