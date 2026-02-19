# Plan de recursos – EARLYPRENEUR

Guía para subir **imágenes**, **colores** y **logotipos** a la página.

---

## 1. Estructura de carpetas (ya creada)

```
mi-pagina-web/
├── assets/
│   ├── logo/           ← Logotipo(s)
│   ├── images/
│   │   ├── hero/       ← Imagen(es) del hero / portada
│   │   ├── sections/   ← Fotos de secciones (modelo, plataforma, etc.)
│   │   ├── eventos/    ← Imágenes de eventos
│   │   └── favicon/    ← Icono de la pestaña del navegador
│   └── (aquí van tus archivos)
```

Solo tienes que **copiar tus archivos** en la carpeta que corresponda.

---

## 2. Logotipo

| Qué | Dónde | Formato y tamaño |
|-----|--------|-------------------|
| **Logo principal (header)** | `assets/logo/logo.svg` | Preferible **SVG** (se ve bien en cualquier tamaño). Si usas PNG: mínimo **200px de ancho**, fondo transparente. |
| **Logo claro (sobre fondo oscuro)** | `assets/logo/logo.svg` | Mismo archivo: el header es oscuro, el logo debe verse en blanco o claro. |
| **Logo para footer (opcional)** | Mismo o `assets/logo/logo-footer.svg` | Mismo criterio: fondo oscuro = logo claro. |

**Cómo se usa en la página:**  
El header ya está preparado: si existe `assets/logo/logo.svg`, se muestra la imagen; si no, se muestra el texto “EARLYPRENEUR”.  
Solo tienes que **guardar tu logo** como `assets/logo/logo.svg` (o `.png`) y, si usas PNG, cambiar en `index.html` la ruta de `logo.svg` a `logo.png`.

---

## 3. Colores de la marca

Los colores se controlan desde **variables CSS** al inicio de `styles.css`. Puedes sustituir estos valores por los de tu marca:

| Variable en `styles.css` | Uso en la página | Valor actual |
|--------------------------|------------------|--------------|
| `--color-dark` | Header, hero, footer, botones outline | `#0f172a` |
| `--color-dark-soft` | Degradado del hero | `#1e293b` |
| `--color-accent` | Botones “Ver más”, “Agendar Demo”, enlaces, detalles | `#ea580c` (naranja) |
| `--color-accent-hover` | Hover de botones naranjas | `#c2410c` |
| `--color-bg` | Fondo general | `#ffffff` |
| `--color-bg-light` | Fondos de secciones alternas | `#f8fafc` |
| `--color-text` | Texto principal | `#0f172a` |
| `--color-text-muted` | Textos secundarios | `#475569` |

**Pasos:**  
1. Abre `styles.css`.  
2. Busca la línea `:root {`.  
3. Sustituye los valores de las variables por tus hex (ej: `--color-accent: #tuColor;`).  
4. Guarda el archivo.

Si me pasas los códigos hex de tu marca, te digo exactamente qué poner en cada variable.

---

## 4. Imágenes por sección

### Hero (portada)

| Archivo sugerido | Dónde | Recomendación |
|------------------|--------|----------------|
| `hero-fondo.jpg` o `.webp` | `assets/images/hero/` | Opcional: imagen de fondo detrás del texto. Resolución mínima **1920×1080**. Peso &lt; 300 KB (comprimir con [Squoosh](https://squoosh.app)). |

Si quieres usar imagen de fondo en el hero, lo indicamos en el plan de “Próximos pasos” y te digo qué línea tocar en el CSS.

### Secciones (plataforma, modelo, educación)

| Archivo sugerido | Dónde | Uso |
|------------------|--------|-----|
| `modelo.jpg`, `plataforma.jpg`, etc. | `assets/images/sections/` | Ilustraciones o fotos para “ecosistema b-learning”, “enseñamos a emprender”, etc. Tamaño orientativo: **800×500 px** o similar. |

Estas son opcionales; la página funciona sin ellas. Cuando tengas las imágenes, se pueden colocar en bloques concretos (te indico dónde en el HTML).

### Eventos

| Archivo sugerido | Dónde | Uso |
|------------------|--------|-----|
| `evento-1.jpg`, `evento-2.jpg`, etc. | `assets/images/eventos/` | Imagen por evento (tarjeta con lugar y fecha). Tamaño orientativo: **400×250 px**. |

Cuando subas las fotos, se pueden enlazar en las tarjetas de “Próximos eventos”.

### Favicon (icono del navegador)

| Archivo | Dónde | Tamaño |
|---------|--------|--------|
| `favicon.ico` o `favicon.png` | `assets/images/favicon/` o raíz del proyecto | 32×32 o 64×64 px. |

Luego hay que añadir en el `<head>` de `index.html` la etiqueta que apunte a ese archivo (te lo indico cuando lo tengas).

---

## 5. Checklist de subida

Marcar cuando esté hecho:

- [ ] **Logo** en `assets/logo/logo.svg` (o `.png`) y, si usas PNG, actualizar la ruta en `index.html`.
- [ ] **Colores** de marca en `styles.css` (variables `:root`).
- [ ] (Opcional) **Imagen de fondo del hero** en `assets/images/hero/`.
- [ ] (Opcional) **Imágenes de secciones** en `assets/images/sections/`.
- [ ] (Opcional) **Imágenes de eventos** en `assets/images/eventos/`.
- [ ] (Opcional) **Favicon** en `assets/images/favicon/` y enlace en `index.html`.

---

## 6. Próximos pasos (cuando tengas los archivos)

Cuando tengas listos logo, colores o imágenes:

1. **Logo:** Sube el archivo a `assets/logo/` con el nombre que use el HTML (`logo.svg` o el que cambiemos a `logo.png`).
2. **Colores:** Edita las variables en `styles.css` y guarda.
3. **Imagen de fondo del hero:** Dime el nombre del archivo y te digo la línea exacta en `styles.css` para ponerla de fondo.
4. **Imágenes en secciones o eventos:** Dime en qué bloque quieres cada imagen y el nombre del archivo; te indico el HTML/CSS a cambiar.
5. **Favicon:** Sube el `.ico` o `.png` y te digo la etiqueta `<link>` para el `<head>`.

Si quieres, en el siguiente paso podemos hacer juntos solo el **logo + colores**; después seguimos con las imágenes.
