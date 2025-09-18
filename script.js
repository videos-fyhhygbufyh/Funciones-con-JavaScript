document.addEventListener("DOMContentLoaded", () => {
  // Navegación con scroll suave
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Animación: mostrar proyectos al hacer scroll
  const proyectos = document.querySelectorAll(".game-item");
  const mostrarProyectos = () => {
    const altura = window.innerHeight * 0.8;
    proyectos.forEach(p => {
      if (p.getBoundingClientRect().top < altura) {
        p.classList.add("visible");
      }
    });
  };
  window.addEventListener("scroll", mostrarProyectos);
  mostrarProyectos(); // primera llamada

  // Validación del formulario
  const form = document.getElementById("formulario");
  form.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {
      alert("Por favor completa todos los campos.");
      return;
    }

    if (!correo.includes("@") || !correo.includes(".")) {
      alert("Correo no válido.");
      return;
    }

    alert("Gracias " + nombre + ", tu mensaje fue enviado.");
    form.reset();
  });
});
