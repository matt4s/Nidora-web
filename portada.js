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

const portada = document.querySelector(".portada");
const movimiento = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
let cuadro = 0;

function centrar() {
  cancelAnimationFrame(cuadro);
  cuadro = 0;
  portada.removeAttribute("style");
}

portada.addEventListener("pointermove", evento => {
  if (!movimiento.matches || evento.pointerType === "touch" || cuadro) return;
  cuadro = requestAnimationFrame(() => {
    cuadro = 0;
    const caja = portada.getBoundingClientRect();
    const x = (evento.clientX - caja.left) / caja.width - 0.5;
    const y = (evento.clientY - caja.top) / caja.height - 0.5;
    portada.style.setProperty("--x", (x * 30) + "px");
    portada.style.setProperty("--y", (y * 24) + "px");
    portada.style.setProperty("--giro", (x * 7) + "deg");
  });
});
portada.addEventListener("pointerleave", centrar);
movimiento.addEventListener("change", centrar);
