const raiz = document.documentElement;
const boton = document.querySelector(".tema");
const oscuro = matchMedia("(prefers-color-scheme: dark)");

function actualizarTema() {
  const activo = raiz.dataset.tema ? raiz.dataset.tema === "oscuro" : oscuro.matches;
  boton.setAttribute("aria-pressed", String(activo));
}

actualizarTema();
boton.hidden = false;
oscuro.addEventListener("change", actualizarTema);
boton.addEventListener("click", () => {
  const tema = boton.getAttribute("aria-pressed") === "true" ? "claro" : "oscuro";
  raiz.dataset.tema = tema;
  actualizarTema();
  try {
    localStorage.setItem("nidora-tema", tema);
  } catch {
    // El cambio sigue disponible durante la visita.
  }
});

const movimiento = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
for (const panel of document.querySelectorAll(".portada, .grafico")) {
  let cuadro = 0;
  panel.addEventListener("pointermove", evento => {
    if (!movimiento.matches || evento.pointerType === "touch" || cuadro) return;
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
      const caja = panel.getBoundingClientRect();
      const x = (evento.clientX - caja.left) / caja.width;
      const y = (evento.clientY - caja.top) / caja.height;
      panel.style.setProperty("--x", (100 * x) + "%");
      panel.style.setProperty("--y", (100 * y) + "%");
      panel.style.setProperty("--dx", (x - 0.5) * 18 + "px");
      panel.style.setProperty("--dy", (y - 0.5) * 14 + "px");
    });
  });
  panel.addEventListener("pointerleave", () => {
    cancelAnimationFrame(cuadro);
    cuadro = 0;
    panel.removeAttribute("style");
  });
}

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(eventos => {
    for (const evento of eventos) {
      if (!evento.isIntersecting) continue;
      evento.target.classList.add("en-vista");
      observador.unobserve(evento.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll(".pieza, .descarga").forEach(seccion => observador.observe(seccion));
}

for (const botonMaquina of document.querySelectorAll("[data-maquina]")) {
  const estado = botonMaquina.parentElement.querySelector("[data-maquina-estado]");
  botonMaquina.addEventListener("click", () => {
    const encendida = botonMaquina.getAttribute("aria-pressed") === "false";
    botonMaquina.setAttribute("aria-pressed", String(encendida));
    botonMaquina.textContent = encendida ? botonMaquina.dataset.fin : botonMaquina.dataset.inicio;
    estado.textContent = encendida ? botonMaquina.dataset.activa : botonMaquina.dataset.inactiva;
  });
}

for (const campo of document.querySelectorAll("[data-filtrar]")) {
  const lanzador = campo.closest(".lanzador-demo");
  const iconos = [...lanzador.querySelectorAll(".iconos-demo > div")];
  const vacio = lanzador.querySelector("[data-sin-apps]");
  campo.addEventListener("input", () => {
    const consulta = campo.value.trim().toLocaleLowerCase();
    for (const icono of iconos) {
      icono.hidden = !icono.textContent.toLocaleLowerCase().includes(consulta);
    }
    vacio.hidden = iconos.some(icono => !icono.hidden);
  });
}

for (const flujo of document.querySelectorAll("[data-flujo]")) {
  const nodos = flujo.querySelectorAll(".nodo");
  const estado = flujo.querySelector("[data-flujo-estado]");
  for (const nodo of nodos) {
    nodo.addEventListener("click", () => {
      const elegido = nodo.getAttribute("aria-pressed") === "false";
      flujo.classList.remove("flujo-probado");
      for (const otro of nodos) otro.setAttribute("aria-pressed", String(elegido && otro === nodo));
      estado.textContent = elegido ? nodo.dataset.detalle : estado.dataset.original;
    });
  }
  flujo.querySelector("[data-probar]").addEventListener("click", () => {
    for (const nodo of nodos) nodo.setAttribute("aria-pressed", "false");
    flujo.classList.add("flujo-probado");
    estado.textContent = estado.dataset.hecho;
  });
}
