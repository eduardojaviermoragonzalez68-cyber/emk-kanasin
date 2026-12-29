document.addEventListener("DOMContentLoaded", function () {
  // 1. Cargador de Fotos, Videos y PDF en la galería
  const btnAgregar = document.getElementById("btnAgregarMedia");
  const archivoInput = document.getElementById("archivoInput");
  const tituloInput = document.getElementById("tituloArchivo");
  const galeria = document.getElementById("contenedorGaleria");

  if (btnAgregar) {
    btnAgregar.addEventListener("click", function () {
      const archivo = archivoInput.files[0];
      if (!archivo) {
        alert("Por favor selecciona una foto, video o documento PDF primero.");
        return;
      }

      const urlArchivo = URL.createObjectURL(archivo);
      const titulo = tituloInput.value.trim() || archivo.name;
      const tarjeta = document.createElement("div");
      tarjeta.className = "item";

      if (archivo.type.startsWith("image/")) {
        tarjeta.innerHTML = `
          <img src="${urlArchivo}" alt="${titulo}" />
          <div><strong>${titulo}</strong><span>Fotografía ciudadana · EMK Kanasín 24/7</span></div>
        `;
      } else if (archivo.type.startsWith("video/")) {
        tarjeta.innerHTML = `
          <video controls src="${urlArchivo}"></video>
          <div><strong>${titulo}</strong><span>Video ciudadano · EMK Kanasín 24/7</span></div>
        `;
      } else if (archivo.type === "application/pdf") {
        tarjeta.innerHTML = `
          <iframe src="${urlArchivo}" title="${titulo}"></iframe>
          <div>
            <strong>📄 ${titulo}</strong>
            <a href="${urlArchivo}" target="_blank" class="pdf-link">Abrir PDF en pantalla completa →</a>
          </div>
        `;
      } else {
        alert("Formato no compatible. Sube una imagen, video MP4 o documento PDF.");
        return;
      }

      galeria.prepend(tarjeta);
      archivoInput.value = "";
      tituloInput.value = "";
    });
  }

  // 2. Buscador rápido hacia las secciones de la página
  const formBusqueda = document.getElementById("formBusqueda");
  const inputBusqueda = document.getElementById("inputBusqueda");

  if (formBusqueda) {
    formBusqueda.addEventListener("submit", function (e) {
      e.preventDefault();
      const texto = inputBusqueda.value.toLowerCase();

      if (texto.includes("ley") || texto.includes("ine") || texto.includes("iepac") || texto.includes("legal")) {
        location.hash = "#marco-legal";
      } else if (texto.includes("comite") || texto.includes("vecin") || texto.includes("ordinario")) {
        location.hash = "#comites";
      } else if (texto.includes("foto") || texto.includes("video") || texto.includes("pdf")) {
        location.hash = "#multimedia";
      } else if (texto.includes("biografia") || texto.includes("eduardo")) {
        location.hash = "#biografia";
      } else {
        location.hash = "#contacto";
      }
    });
  }
});
