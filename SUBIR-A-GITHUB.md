# Cómo subir este proyecto a GitHub

El respaldo local ya está hecho (commit en la rama `main`). Para guardarlo en GitHub:

---

## Paso 1: Crear el repositorio en GitHub

1. Entra a **https://github.com/new**
2. **Repository name:** por ejemplo `mi-pagina-web` o `earlypreneur-web`
3. Elige **Public**
4. **No** marques "Add a README" (ya tienes uno en el proyecto)
5. Clic en **Create repository**

---

## Paso 2: Conectar y subir desde tu Mac

En la terminal, desde la carpeta del proyecto:

```bash
cd /Users/benjmincervantesvega/mi-pagina-web

# Añade la URL de TU repositorio (cambia USUARIO y REPO por los tuyos)
git remote add origin https://github.com/USUARIO/REPO.git

# Sube el respaldo
git push -u origin main
```

**Ejemplo** si tu usuario es `benjmincervantesvega` y el repo se llama `earlypreneur-web`:

```bash
git remote add origin https://github.com/benjmincervantesvega/earlypreneur-web.git
git push -u origin main
```

Si GitHub te pide usuario y contraseña, usa un **Personal Access Token** como contraseña (no tu contraseña de GitHub). Crear uno: GitHub → Settings → Developer settings → Personal access tokens.

---

## Resumen del respaldo local

- **Rama:** `main`
- **Commit:** "Respaldo inicial: sitio EARLYPRENEUR (inicio, modelo, plataforma, política de cookies)"
- **Archivos incluidos:** HTML, CSS, JS, documentos (APRENDIZAJES-Y-REGLAS.md, PLAN-RECURSOS, etc.), estructura de `assets/`
