document.addEventListener("DOMContentLoaded", () => {
  const formAventura = document.getElementById("form-aventura");

  if (formAventura) {
    formAventura.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre")?.value.trim();
      const apellido = document.getElementById("apellido")?.value.trim();
      const documento = document.getElementById("documento")?.value;
      const numero = document.getElementById("numero")?.value.trim();
      const sala = document.getElementById("sala")?.value.trim();
      const ayuda = document.getElementById("ayuda")?.value.trim();

      if (nombre && apellido && documento && numero && sala && ayuda) {
        localStorage.setItem("nombreUsuario", nombre);
        console.log("Formulario completo. Redirigiendo a misiones.html");
        window.location.href = "misiones.html";
      } else {
        alert("Por favor completa todos los campos antes de continuar.");
        console.warn("Faltan campos por completar.");
      }
    });
  }

  // Mostrar nombre en misiones.html
  const nombreSpan = document.getElementById("nombre-nino");
  const nombreGuardado = localStorage.getItem("nombreUsuario");
  if (nombreSpan && nombreGuardado) {
    nombreSpan.textContent = nombreGuardado;
  }
});
