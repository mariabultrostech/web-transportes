# Transgardea · Web corporativa

Web para una empresa de **transporte de mercancías y logística** con sede en Valencia (España).

> Web de Transgardea S.L. Los datos de contacto, las cifras y la flota son **de ejemplo** hasta tener los datos reales de la empresa.

🔗 **Demo:** [https://mariabultrostech.github.io/web-transportes/](https://mariabultrostech.github.io/web-transportes/)

![Captura de la web](img/captura.png)
<!-- Sustituye img/captura.png por una captura real de la web -->

## Funcionalidades

- **Catálogo de servicios**: carga completa, grupaje, frigorífico, urgente, internacional, almacenaje y distribución.
- **Formulario de información sencillo** para captar clientes: nombre, empresa, teléfono, email, tipo de empresa (cargadora u operador logístico), servicio de interés y mensaje opcional.
- **Formularios sin backend** (información, contacto y empleo): validación nativa de HTML5 y envío por **WhatsApp** o **email**, que se abren con el mensaje ya redactado.
- **Preselección de servicio por URL**: `informacion.html?servicio=Grupaje` o `informacion.html?perfil=operador`.
- **Página de empresa** con historia, valores, tabla de flota y zonas de cobertura.
- **Trabaja con nosotros** con ofertas y formulario de candidatura.
- **Preguntas frecuentes** con `<details>` (funcionan sin JavaScript).
- Botón flotante de WhatsApp y barra superior con teléfono y email.
- Aviso legal, privacidad y cookies (plantilla).

## Calidad técnica

- **Mobile first** y responsive, con tres puntos de corte (640 px, 1000 px y 1160 px para el menú).
- **Accesibilidad**: HTML semántico, enlace "saltar al contenido", `label` en todos los campos, `aria-live` para los resultados, `aria-expanded` en el menú, foco visible y `prefers-reduced-motion`.
- **SEO local**: títulos y descripciones con "transporte de mercancías en Valencia", Open Graph, URL canónica y datos estructurados **`LocalBusiness`** y **`FAQPage`** (JSON-LD).
- **Rendimiento**: sin frameworks ni dependencias, imágenes con `loading="lazy"` y dimensiones fijas.

## Tecnologías

HTML5 · CSS3 (variables, Grid, Flexbox, media queries) · JavaScript vanilla · GitHub Pages

## Estructura

```
web-transportes/
├── index.html          Inicio: servicios, ventajas, proceso, sectores
├── servicios.html      Servicios en detalle
├── empresa.html        Historia, valores, flota y cobertura
├── informacion.html    Formulario de solicitud de información
├── presupuesto.html    Redirección a informacion.html (enlace antiguo)
├── empleo.html         Ofertas y formulario de candidatura
├── contacto.html       Datos, formulario y preguntas frecuentes
├── aviso-legal.html    Aviso legal, privacidad y cookies
├── css/style.css       Estilos (colores y tipografías en :root)
├── js/main.js          Configuración, formularios y menú
└── img/                Favicon e imágenes
```

## Personalización

| Qué | Dónde |
|---|---|
| Nombre, WhatsApp y email | Objeto `CONFIG` en `js/main.js` y textos de los HTML |
| Colores y tipografías | Variables en `:root` de `css/style.css` |
| Fotos | Ahora son de [Unsplash](https://unsplash.com); sustituir por fotos reales en `img/` |

## Próximas fases (requieren backend)

- Seguimiento de envíos por número de albarán.
- Área de clientes con historial de envíos y facturas.
- Panel de administración para publicar ofertas de empleo.

## Ver en local

```bash
python3 -m http.server 8080
```

Y abre http://localhost:8080

## Autoría

Diseño y desarrollo: [Tu nombre](https://github.com/mariabultrostech).
