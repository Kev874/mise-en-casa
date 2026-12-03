# Mise en Casa

**Cocina con lo que ya tienes.** Una web app estática que cruza los ingredientes
de tu despensa con un recetario cotidiano, ordena las recetas por coincidencia y
te guía paso a paso con temporizadores, vídeos de técnica y un asistente de
cocina que responde dentro del navegador.

Hecha con **HTML, CSS y JavaScript vanilla**, sin frameworks, backend ni proceso
de build. Pensada para publicarse gratis en **GitHub Pages**.

> **Demo:** `https://TU-USUARIO.github.io/TU-REPOSITORIO/`  
> Sustituye la URL por la de tu repositorio cuando lo publiques.

---

## Qué incluye

- **Selección de ingredientes** por categorías (19 ingredientes), con contador y
  barra flotante. La selección se guarda en `localStorage` y se recupera al
  recargar.
- **19 recetas** con tiempo, dificultad, raciones, ingredientes esenciales,
  opcionales y básicos de despensa, pasos y consejos.
- **Motor de coincidencias**: calcula ingredientes cubiertos, porcentaje y
  faltantes; ordena por cobertura y muestra las recetas listas y las que están a
  un paso. Sin selección, explora el catálogo completo.
- **Búsqueda rápida** que ignora mayúsculas y tildes, oculta categorías sin
  resultados y no altera la selección. Atajo: `/`.
- **Detalle y favoritos**: ingredientes que tienes y que te faltan, botón
  **Ya lo tengo**, corazón persistente y filtros **Todas**, **Listas (100 %)** y
  **Favoritas**.
- **Modo Cocina**: un paso visible cada vez, índice para saltar, progreso,
  temporizadores, imágenes, vídeos y alternativas de utensilio.
- **Asistente de cocina** por reglas: sustituciones, fuego, raciones, tiempos,
  sazón, sobras y resumen de la receta. Todo ocurre en el navegador.
- **Diseño adaptable** y accesible: foco visible, ARIA, navegación por teclado y
  modales con cierre por `Escape` o clic en el fondo.
- **Ejemplos dinámicos** para probar la app en segundos con cinco combinaciones
  precargadas.

---

## Cómo usarla

1. Marca los ingredientes que tienes o pulsa uno de los **Ejemplos dinámicos**.
2. Pulsa **Ver recetas** para ver las sugerencias ordenadas por coincidencia.
3. Abre una tarjeta para revisar el detalle; usa **Ya lo tengo** para añadir un
   ingrediente que falte o el corazón para guardarla en favoritos.
4. Entra en **Cocinar paso a paso**: avanza, salta a un paso, marca los hechos y
   usa los temporizadores.
5. Abre **Consejos de cocina** y pregunta por una sustitución, las raciones o el
   punto de cocción.

### Atajos de teclado

| Tecla | Acción |
| --- | --- |
| `/` | Enfoca el buscador de ingredientes |
| `Escape` | Limpia la búsqueda, cierra un modal o vuelve atrás |
| `Tab` / `Shift+Tab` | Recorre los controles |
| `Enter` / `Espacio` | Activa botones, ingredientes y pasos |

En las tarjetas, el título abre el detalle y el corazón gestiona favoritos de
forma independiente.

---

## Estructura

```
index.html          Vistas, buscador, detalle, modo cocina y modales
css/estilos.css     Diseño, componentes, responsive y estados de foco
js/recetas.js       Recetas, imágenes y vídeos de los pasos
js/ejemplos.js      Combinaciones de la demo rápida
js/consejos.js      Consejos por receta y motor de respuestas
js/app.js           Estado, renderizado, navegación y eventos
```

**Orden de carga:** `recetas.js` → `ejemplos.js` → `consejos.js` → `app.js`.
Los tres primeros solo declaran datos y utilidades; `app.js` encapsula el estado
y trabaja con el DOM. No hay dependencias externas.

`app.js` construye el catálogo `RECETAS` a partir de `RECETAS_BASE`, traduce los
nombres de ingrediente a sus `id` y mantiene el contrato público de cada receta.
Todas las rutas son relativas (`./css/...`, `./js/...`) e `index.html` está en la
raíz, así que funciona igual en un dominio propio o en una subcarpeta de GitHub
Pages.

---

## Probar en local

Necesitas Python 3 (o cualquier servidor estático equivalente):

```bash
cd "ruta/a/mise-en-casa"
python -m http.server 8123
```

Abre <http://localhost:8123>.

> Abrir `index.html` con doble clic también permite navegar, pero los vídeos
> incrustados necesitan un servidor local: YouTube no los reproduce desde
> `file://`.

---

## Publicar en GitHub Pages

Necesitas una cuenta de GitHub y **Git** instalado
(<https://git-scm.com/downloads>). No hace falta Node ni backend.

1. Crea un repositorio vacío en GitHub.
2. Desde la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Mise en Casa: recetario interactivo con asistente de cocina"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Build and deployment → Deploy from a
   branch → `main` / `/ (root)` → Save**.
4. En uno o dos minutos estará en
   `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

---

## Privacidad

La app no tiene cuentas, analítica ni backend. Solo guarda en `localStorage` del
navegador la selección (`mise-en-casa:seleccion`) y los favoritos
(`mise-en-casa:favoritos`) para recuperarlos al recargar. Las preguntas al
asistente se procesan en memoria y no se envían a ningún servidor.

---

## Calidad

- **Lighthouse** (Chrome, servidor local): Accesibilidad, Buenas prácticas y SEO
  al 100 %.
- Flujo verificado de principio a fin: búsqueda, ejemplos, resultados, filtros,
  detalle, favoritos, modo cocina, asistente, recarga y limpieza.
- Cero errores de consola y cero peticiones fallidas en el uso normal.
- Las 19 recetas probadas en modo cocina, incluida la receta de un solo paso.
- Sin desbordamiento horizontal a 320 px y con la barra flotante sin tapar
  contenido al llegar al final de la página.

---

## Limitaciones conocidas

- Las recetas son de ejemplo y no incluyen cantidades exactas por ración.
- Las imágenes (Unsplash) y los vídeos (YouTube) requieren internet; si fallan,
  la app muestra alternativas y enlaces directos.
- El asistente responde con reglas: es contextual, pero no mantiene una
  conversación abierta ni recuerda preguntas anteriores.
- No hay cuentas, sincronización entre dispositivos, lista de la compra ni
  backend.

## Próximas mejoras

- Añadir cantidades por ingrediente y escalado automático real.
- Filtros por dieta, alérgenos y tiempo disponible.
- Tests automatizados del motor de coincidencias, los filtros y el asistente.

---

## Créditos

- Imágenes: [Unsplash](https://unsplash.com).
- Vídeos: canales de cocina de YouTube, incrustados con
  [youtube-nocookie](https://www.youtube-nocookie.com).
- Tipografías: **Fraunces** y **DM Sans** (Google Fonts), con pilas de respaldo.
- Iconos: emojis nativos del sistema.

Hecho con cariño para cocinar con lo que hay en casa. 🧡
