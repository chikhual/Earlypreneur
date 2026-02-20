# Aprendizajes y reglas del proyecto EARLYPRENEUR

Documento de referencia para retomar el trabajo. Última actualización: Febrero 2026.

---

## 1. Estructura del proyecto

```
mi-pagina-web/
├── index.html              # Página de inicio
├── modelo.html             # Página MODELO (modelo educativo EPA®)
├── plataforma.html         # Página PLATAFORMA (mismo contenido que modelo actualmente)
├── politica-cookies.html   # Política de Cookies (legal)
├── aviso-privacidad.html   # Aviso de Privacidad / Aviso legal
├── styles.css              # Estilos globales (header, footer, botones, colores)
├── modelo.css               # Estilos de la página Modelo (y Plataforma)
├── legal.css                # Estilos de páginas legales (cookies, futuro: aviso privacidad, términos)
├── script.js                # Menú móvil y formularios
├── assets/
│   ├── logo/               # Logo: logo.svg o logo.png
│   └── images/
│       ├── hero/
│       ├── sections/
│       ├── eventos/
│       └── favicon/
├── PLAN-RECURSOS-EARLYPRENEUR.md   # Guía de imágenes, colores y logo
├── APRENDIZAJES-Y-REGLAS.md        # Este documento
└── README.md
```

---

## 2. Marca y nombres

- **Nombre del sitio:** EARLYPRENEUR (siempre en mayúsculas en logo y menciones de marca).
- **En textos legales (Política de Cookies):** Se dice "En EARLYPRENEUR, creemos..." **sin** el texto "(operado por MAKER CENTER de MÉXICO)".
- **Modelo educativo:** Se nombra como "Modelo EPA®" o "Emprender Para Aprender®" cuando se hable del método.

---

## 3. Colores y tipografía

- **Color principal (marca):** `#2c64e3` — header, hero, secciones oscuras, footer, enlaces secundarios.
- **Color botones y acentos:** `#ea580c` — botones CTA (Agendar Demo, Ver más, Enviar), viñetas, hovers.
- **Tipografía:** Plus Jakarta Sans (Google Fonts).
- Las variables están en `styles.css` al inicio (`:root`): `--color-primary`, `--color-accent`, etc.

---

## 4. Navegación

- **Header (todas las páginas):** Logo → INICIO, PLATAFORMA, MODELO, PROGRAMAS, CONTACTO → botón AGENDAR DEMO → CASA → ESCUELAS.
- **Enlaces externos:**
  - **CASA:** https://home.earlypreneur.mx/login/
  - **ESCUELAS:** https://app.earlypreneur.mx/login
- **Agendar Demo / Contacto:** Enlaza a `index.html#contacto` (formulario en la home).
- El logo enlaza a `index.html`. En páginas internas (modelo, plataforma, legal) los ítems del menú apuntan a `index.html`, `plataforma.html`, `modelo.html` o anclas `#contacto`, `#programas`, etc.

---

## 5. Footer (todas las páginas)

- **Aviso legal:** `href="aviso-privacidad.html"` (Aviso de Privacidad).
- **Términos y condiciones:** por ahora `href="#"` (pendiente de página).
- **Políticas de cookies:** `href="politica-cookies.html"`.
- **Copyright:** "© 2025 EARLYPRENEUR. Todos los derechos reservados."

**Regla:** En cualquier página nueva que se cree, el footer debe incluir los mismos tres enlaces y el copyright, y "Políticas de cookies" debe apuntar a `politica-cookies.html`.

---

## 6. Páginas y contenido principal

### index.html (Inicio)
- Hero: convocatoria, "¡POSTULA TU INSTITUCIÓN!", Ver más.
- Sección EARLY PRENEUR: título, párrafo (Transformamos los colegios… **EMPRENDER PARA APRENDER**…), dos columnas (UN MODELO EXPERIENCIAL / EL ESPÍRITU EMPRENDEDOR), botón VER MÁS / AGENDAR DEMO.
- Sección azul: "El emprendimiento debe ser desarrollado **MÁS QUE ENSEÑADO** y experimentado más que **APRENDIDO**", botón CONTACTAR.
- Formulario de contacto (convocatoria).
- Próximos eventos (tarjetas).
- Footer.

### modelo.html (Modelo educativo)
- Hero: EL MODELO EDUCATIVO EPA® — "No enseñamos sobre empresas. Educamos PARA emprender." — 12 años, 5,000 alumnos, 10 países — botones DESCARGAR PROGRAMA ACADÉMICO y AGENDAR DEMO.
- El Método: "El Método que transforma espectadores en creadores" + 3 pilares (Espíritu Emprendedor, Pensamiento Empresarial, Emprendimiento con IA).
- Adaptabilidad: "Integración perfecta..." + viñetas (Kínder a Bachillerato, Formato validado, Empoderamiento docente).
- Impacto real: 3 tarjetas (Julio Muñoz, German Vargas, Laura Zamara) + cierre "No medimos el éxito en exámenes aprobados...".
- FAQ: 3 preguntas (Negocios, herramientas al colegio, "PARA" emprender).
- Formulario de contacto (Convierte tu colegio...).
- Textos de la página centrados (modelo.css). Formulario y FAQ con ancho limitado y legible.

### plataforma.html (Plataforma)
- Actualmente tiene **el mismo contenido** que modelo.html (se copió en su momento). Usa `modelo.css`. Si en el futuro la página PLATAFORMA debe ser distinta, se puede reemplazar el `<main>` y/o enlazar otra hoja de estilos.

### politica-cookies.html (Política de Cookies)
- Título, fecha (Febrero 2026), bloques 1–6 del texto acordado.
- Contacto: mkt@earlypreneur.mx, 449 196 0918, www.earlypreneur.mx.
- Enlace "Volver al inicio" a index.html.
- Estilos: `legal.css`.

---

## 7. Reglas de contenido y estilo

- **Mayúsculas:** Navegación y botones principales en MAYÚSCULAS (INICIO, PLATAFORMA, AGENDAR DEMO, etc.). Títulos de sección según diseño (algunos en mayúsculas, otros en título).
- **Negritas:** Para destacar EARLYPRENEUR, "sello de innovación educativa", "EMPRENDER PARA APRENDER", "MÁS QUE ENSEÑADO", "APRENDIDO", etc., según lo definido en cada sección.
- **Botón "Agendar Demo":** Siempre en una sola línea (`white-space: nowrap` en `.btn-nav`).
- **Orden en el menú:** Después del botón naranja van CASA y luego ESCUELAS.

---

## 8. Cómo extender el proyecto

- **Nueva página:** Crear `nombre.html` en la raíz, copiar header y footer de `index.html` o `modelo.html`, cambiar el `<main>` y los enlaces del menú que correspondan. Si usa estilos propios, añadir `<link rel="stylesheet" href="nombre.css">`.
- **Nuevo enlace en el footer:** Añadir el mismo bloque de navegación del footer en la nueva página y actualizar en el resto de páginas (index, modelo, plataforma, politica-cookies) para mantener coherencia.
- **Logo:** Si se añade `assets/logo/logo.svg` (o `logo.png` y se actualiza la ruta en el HTML), el header mostrará la imagen; si no existe, se muestra el texto "EARLYPRENEUR".
- **Imágenes y colores:** Ver y seguir `PLAN-RECURSOS-EARLYPRENEUR.md`.

---

## 9. Pendientes / ideas futuras

- Página para **Términos y condiciones** (enlazar desde el footer). Aviso legal ya creado (aviso-privacidad.html).
- Enlace real para **"Descargar Programa Académico"** en modelo.html (ahora `href="#"`).
- Diferenciar contenido de **plataforma.html** respecto a modelo.html si se desea una página PLATAFORMA distinta.

---

*Documento generado para retomar el proyecto sin perder contexto. Revisar y actualizar este archivo cuando se definan nuevas reglas o se añadan páginas.*
