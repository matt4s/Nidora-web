// Aplica la preferencia antes del primer pintado, también al cambiar de idioma.
try {
  const tema = localStorage.getItem("nidora-tema");
  if (tema === "claro" || tema === "oscuro") {
    document.documentElement.dataset.tema = tema;
  }
} catch {
  // Sin almacenamiento, CSS sigue la preferencia del sistema.
}
