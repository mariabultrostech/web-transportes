/* ==========================================================================
   Transgardea — JavaScript
   ========================================================================== */

// ---------- Configuración (cambia aquí los datos de la empresa) ----------
const CONFIG = {
  whatsapp: "34600000000",                       // formato internacional, sin "+"
  email: "info@transportesejemplo.es",
  nombre: "Transgardea",
};

// ---------- Utilidades ----------
const enlaceWhatsApp = (mensaje) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

const enlaceEmail = (asunto, cuerpo) =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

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

// ---------- Opciones preseleccionadas desde la URL ----------
// Los botones de la web enlazan, por ejemplo, a informacion.html?servicio=Grupaje
// o informacion.html?perfil=operador, y aquí se marca esa opción en el formulario.
const parametros = new URLSearchParams(window.location.search);
const formInfo = document.getElementById("form-informacion");
const PERFILES = {
  empresa: "Empresa que necesita transporte",
  operador: "Operador logístico, agencia o transitario",
};
if (formInfo) {
  const servicio = parametros.get("servicio");
  const perfil = PERFILES[parametros.get("perfil")];
  if (servicio) formInfo.servicio.value = servicio;
  if (perfil) formInfo.perfil.value = perfil;
}

// ---------- Año actual en el pie ----------
document.querySelectorAll("[data-anio]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
