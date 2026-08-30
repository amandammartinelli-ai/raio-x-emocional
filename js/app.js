// Raio-X Emocional — Oficina das Emoções
// Ponto de entrada da aplicação.

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
