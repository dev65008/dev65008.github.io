# CV online

Sitio personal estático (HTML, CSS y JavaScript, sin build) pensado para GitHub Pages. Bilingüe: inglés por defecto y español con el botón EN/ES (o `?lang=es` en la URL).

## Archivos

| Archivo | Qué tiene |
|---|---|
| `content.js` | **Todo el contenido** (en/es) y los datos de contacto. Para actualizar el CV, se edita solo este archivo. |
| `index.html` | Estructura de las secciones. |
| `styles.css` | Estilos (colores en `:root`, mismos que la portada de LinkedIn). |
| `main.js` | Arma las secciones a partir de `content.js` y maneja el idioma y el menú móvil. |
| `assets/` | Favicon y foto (`assets/foto.jpg`; si no existe, se muestran las iniciales). |
| `.nojekyll` | Le indica a GitHub Pages que sirva los archivos tal cual. |

## Verlo en local

```bash
python3 -m http.server 8765 --directory /home/daniel/proyectos/modelos/cv_online
```

Después abrir http://localhost:8765

## Publicar en GitHub Pages

1. Crear un repo público llamado `<usuario>.github.io` (así la URL queda `https://<usuario>.github.io`).
2. Subir el contenido de esta carpeta a la rama `main`.
3. En el repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
4. Completar `github` en `content.js` con la URL del perfil.

## Pendientes

- Agregar la foto en `assets/foto.jpg` (vertical, proporción 4:5).
- Decidir si se ofrece el CV en PDF (`cvUrl` en `content.js`). El PDF actual incluye el teléfono, que quedaría público.
