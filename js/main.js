
const botonMenu = document.querySelector(".menu-boton");
const nav = document.getElementById("menu");

if (botonMenu && nav) {
  botonMenu.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", abierto);
  });
}

/* Año actual en el pie de página */
document.querySelectorAll(".anio").forEach((el) => {
  el.textContent = new Date().getFullYear();
});


async function cargarCatalogo() {
  const destino = document.getElementById("catalogo");
  if (!destino) return;

  try {
  
    const [xmlTexto, xslTexto] = await Promise.all([
      fetch("data/datos.xml").then((r) => r.text()),
      fetch("data/catalogo.xsl").then((r) => r.text()),
    ]);

    const parser = new DOMParser();
    const xml = parser.parseFromString(xmlTexto, "application/xml");
    const xsl = parser.parseFromString(xslTexto, "application/xml");

    if (xml.querySelector("parsererror") || xsl.querySelector("parsererror")) {
      throw new Error("El XML o el XSLT tienen errores de sintaxis.");
    }


    const procesador = new XSLTProcessor();
    procesador.importStylesheet(xsl);
    const resultado = procesador.transformToFragment(xml, document);

    destino.innerHTML = "";
    destino.appendChild(resultado);
    destino.setAttribute("aria-busy", "false");
  } catch (error) {
    console.error(error);
    destino.innerHTML =
      '<p class="error">No se pudo cargar el catálogo. ' +
      "Si abriste el archivo directamente, usa un servidor local (Live Server) o GitHub Pages.</p>";
    destino.setAttribute("aria-busy", "false");
  }
}


window.addEventListener("load", cargarCatalogo);


const formulario = document.getElementById("form-contacto");

if (formulario) {
  const reglas = {
    nombre: (v) => (v.trim().length >= 3 ? "" : "Escribe tu nombre (mínimo 3 letras)."),
    correo: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Escribe un correo válido.",
    telefono: (v) =>
      /^(\+1)?[\s-]?(809|829|849)[\s-]?\d{3}[\s-]?\d{4}$/.test(v.trim())
        ? ""
        : "Usa un teléfono dominicano, ej.: 809-555-1234.",
    servicio: (v) => (v ? "" : "Elige un servicio."),
    fecha: (v) => {
      if (!v) return "Elige una fecha.";
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      return new Date(v + "T00:00") >= hoy ? "" : "La fecha no puede ser pasada.";
    },
    mensaje: (v) => (v.length <= 300 ? "" : "Máximo 300 caracteres."),
  };


  const campoFecha = formulario.querySelector("#fecha");
  if (campoFecha) campoFecha.min = new Date().toISOString().split("T")[0];

  function validarCampo(input) {
    const regla = reglas[input.name];
    if (!regla) return true;
    const error = regla(input.value);
    const contenedor = input.closest(".campo");
    const salida = contenedor.querySelector(".mensaje-error");
    contenedor.classList.toggle("invalido", Boolean(error));
    input.setAttribute("aria-invalid", Boolean(error));
    salida.textContent = error;
    return !error;
  }

  formulario.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("blur", () => validarCampo(input));
    input.addEventListener("input", () => {
      if (input.closest(".campo").classList.contains("invalido")) validarCampo(input);
    });
  });

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const campos = [...formulario.querySelectorAll("input, select, textarea")];
    const validos = campos.map(validarCampo).every(Boolean);
    const aviso = document.getElementById("aviso");

    if (!validos) {
      campos.find((c) => c.getAttribute("aria-invalid") === "true")?.focus();
      aviso.hidden = true;
      return;
    }

    const nombre = formulario.nombre.value.trim().split(" ")[0];
    aviso.textContent = `¡Gracias, ${nombre}! Recibimos tu solicitud de cita. Te confirmaremos por teléfono.`;
    aviso.hidden = false;
    formulario.reset();
  });
}
