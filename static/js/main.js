// Pequeñas mejoras de interfaz; el contenido principal no depende de JavaScript.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
