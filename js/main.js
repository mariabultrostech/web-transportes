/* ==========================================================================
   Transportes Ejemplo — JavaScript
   ========================================================================== */

// ---------- Configuración (cambia aquí los datos de la empresa) ----------
const CONFIG = {
  whatsapp: "34600000000",                       // formato internacional, sin "+"
  email: "info@transportesejemplo.es",
  nombre: "Transportes Ejemplo",
};

// Tarifas orientativas de la calculadora (sin IVA). Ajústalas con la empresa.
const TARIFAS = {
  completa:    { nombre: "Carga completa",       base: 120, porKm: 1.3 },
  grupaje:     { nombre: "Grupaje",              base: 45,  porPale: 15, porPaleKm: 0.09 },
  frigorifico: { nombre: "Transporte frigorífico", base: 150, porKm: 1.55 },
  urgente:     { nombre: "Urgente / express",    base: 40,  porKm: 0.85 },
};
const EXTRAS = { plataforma: 40, seguroPorcentaje: 0.03, finDeSemanaPorcentaje: 0.2 };
const MARGEN = 0.1; // se muestra un rango de ±10 %

// ---------- Utilidades ----------
const enlaceWhatsApp = (mensaje) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

const enlaceEmail = (asunto, cuerpo) =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

const euros = (n) =>
  n.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

// ---------- Enlaces de WhatsApp con mensaje ----------
document.querySelectorAll("[data-whatsapp]").forEach((enlace) => {
  enlace.href = enlaceWhatsApp(
    enlace.dataset.whatsapp || `Hola, quería información sobre los servicios de ${CONFIG.nombre}.`
  );
});

// ---------- Menú móvil ----------
const menuBoton = document.querySelector(".menu-boton");
const nav = document.getElementById("nav-principal");

function cerrarMenu() {
  nav.classList.remove("abierto");
  menuBoton.setAttribute("aria-expanded", "false");
  menuBoton.setAttribute("aria-label", "Abrir menú");
}

if (menuBoton && nav) {
  menuBoton.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    menuBoton.setAttribute("aria-expanded", String(abierto));
    menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("abierto")) {
      cerrarMenu();
      menuBoton.focus();
    }
  });
}

// ---------- Calculadora de presupuesto orientativo ----------
const calculadora = document.getElementById("calculadora");

function calcularPrecio({ tipo, km, pales, plataforma, seguro, finDeSemana }) {
  const t = TARIFAS[tipo];
  let precio =
    tipo === "grupaje"
      ? t.base + pales * (t.porPale + t.porPaleKm * km)
      : t.base + t.porKm * km;

  if (plataforma) precio += EXTRAS.plataforma;
  if (finDeSemana) precio *= 1 + EXTRAS.finDeSemanaPorcentaje;
  if (seguro) precio *= 1 + EXTRAS.seguroPorcentaje;

  return { min: precio * (1 - MARGEN), max: precio * (1 + MARGEN) };
}

if (calculadora) {
  const campoPales = calculadora.querySelector("#calc-pales");
  const grupoPales = campoPales.closest(".campo");
  const resultado = document.getElementById("calc-resultado");

  // El número de palés solo importa en grupaje.
  const actualizarPales = () => {
    const esGrupaje = calculadora.tipo.value === "grupaje";
    grupoPales.hidden = !esGrupaje;
    campoPales.required = esGrupaje;
  };
  calculadora.tipo.addEventListener("change", actualizarPales);
  actualizarPales();

  calculadora.addEventListener("submit", (e) => {
    e.preventDefault();
    const datos = {
      tipo: calculadora.tipo.value,
      km: Number(calculadora.km.value),
      pales: Number(campoPales.value) || 1,
      plataforma: calculadora.plataforma.checked,
      seguro: calculadora.seguro.checked,
      finDeSemana: calculadora.finDeSemana.checked,
    };
    const { min, max } = calcularPrecio(datos);

    resultado.querySelector(".resultado__precio").textContent = `${euros(min)} – ${euros(max)}`;
    resultado.hidden = false;

    // Rellena el formulario de presupuesto con estos datos.
    const form = document.getElementById("form-presupuesto");
    if (form) {
      form.servicio.value = TARIFAS[datos.tipo].nombre;
      const resumen = [
        `Distancia aproximada: ${datos.km} km`,
        datos.tipo === "grupaje" ? `Palés: ${datos.pales}` : "",
        datos.plataforma ? "Necesito plataforma elevadora" : "",
        datos.seguro ? "Quiero seguro adicional" : "",
        datos.finDeSemana ? "Servicio en fin de semana" : "",
        `Estimación de la web: ${euros(min)} – ${euros(max)} (sin IVA)`,
      ].filter(Boolean).join("\n");
      form.mensaje.value = resumen;
    }
  });
}

// ---------- Formularios que se envían por WhatsApp o email ----------
// No hay servidor: el formulario compone un mensaje y abre WhatsApp o el
// programa de correo del usuario con el texto ya escrito.
document.querySelectorAll("form[data-envio]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const asunto = form.dataset.asunto || `Consulta desde la web de ${CONFIG.nombre}`;

    // Recorre los campos con etiqueta y arma "Etiqueta: valor".
    const lineas = [];
    form.querySelectorAll("[name]").forEach((campo) => {
      if (campo.tagName === "BUTTON" || campo.type === "checkbox" || !campo.value.trim()) return;
      const etiqueta = form.querySelector(`label[for="${campo.id}"]`);
      const texto = etiqueta ? etiqueta.textContent.replace("*", "").trim() : campo.name;
      lineas.push(`${texto}: ${campo.value.trim()}`);
    });
    const cuerpo = `${asunto}\n\n${lineas.join("\n")}`;

    // e.submitter es el botón que se pulsó (WhatsApp o email).
    const canal = e.submitter?.value || "whatsapp";
    const url = canal === "email" ? enlaceEmail(asunto, cuerpo) : enlaceWhatsApp(cuerpo);

    if (canal === "email") {
      window.location.href = url;
    } else {
      window.open(url, "_blank", "noopener");
    }

    const estado = form.querySelector(".estado-formulario");
    if (estado) {
      estado.textContent =
        canal === "email"
          ? "Se ha abierto tu programa de correo con el mensaje. Solo tienes que enviarlo."
          : "Se ha abierto WhatsApp con el mensaje. Solo tienes que enviarlo.";
    }
  });
});

// ---------- Servicio preseleccionado desde la URL ----------
// Los botones "Pedir presupuesto" de servicios.html enlazan a
// presupuesto.html?servicio=Grupaje, y aquí se marca esa opción.
const servicioURL = new URLSearchParams(window.location.search).get("servicio");
const selectServicio = document.querySelector("#form-presupuesto select[name='servicio']");
if (servicioURL && selectServicio) {
  selectServicio.value = servicioURL;
}

// ---------- Año actual en el pie ----------
document.querySelectorAll("[data-anio]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
