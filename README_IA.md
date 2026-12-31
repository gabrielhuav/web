# README_IA — Guía de contexto y migración del sitio personal de Gabriel Hurtado Avilés

Este documento resume el estado actual del repositorio `gabrielhuav/web`, sus reglas estrictas, arquitectura, inventario de apps y cursos, y los pasos para migrar a otra PC o continuar trabajando con cualquier asistente de IA.

> **Fecha de actualización:** 30 de diciembre de 2026  
> **Rama activa y de producción (GitHub Pages):** `version2` (**publicada en GitHub Pages** — incluye rediseño `eafranco`, selector de 4 paletas, modo claro/oscuro, Anti-FOUC en `<head>`, selector de 5 idiomas `ES/EN/FR + DE/ZH`, 36 fotos protegidas con alumnos, 6 sistemas web con capturas claro/oscuro reactivas, **10 publicaciones** (+ 2 tesis UAM con 67 figuras *lazy* y modo oscuro programático), **10 ponencias**, **3 sedes de peer review**, **Dirección de 11 Trabajos Terminales**, **36 sinodalías / 29 protocolos**, materiales didácticos UAM/IPN, ambos Diplomas al Mérito Universitario, paquetes y prototipos abiertos, traducción PDF2Go en 1 clic `?remote_url=` + respaldo Zaloamati, exportación BibTeX `.bib`, buscador global `Ctrl+K`, `#skills` enlazadas, *Becas y distinciones*, SEO/OG/JSON-LD/`sitemap.xml`/`robots.txt`, favicon SVG + manifest, mejoras `#1–#5/#7`, accesibilidad WCAG y base V1 de papers ICOKG 2024). Ramas auxiliares ya integradas/eliminadas: `rediseno-eafranco`, `optimizacion-rendimiento`, `fotos-estudiantes`, `multi-idioma` y `origin/improve-android-2027-1`. Ramas restantes: local solo `version2`; remoto `version2`, `main` (default GitHub) y `version1` (archivo histórico).

---

## 1. Reglas críticas (no romper)

1. **No borrar, resumir ni reescribir** proyectos, publicaciones (`10`, incl. *Earth Science Informatics* y tesis de licenciatura Zaloamati UAM), ponencias (`10`), experiencia (`4` + bloques de 11 TT dirigidos, 36 sinodalías / 29 protocolos y materiales didácticos), educación (`3`), enlaces ni `window.PROJECT_DATA` (`34` Android y `29` web).
2. **Paridad ES / EN:** todo cambio visual o estructural en español debe replicarse en su espejo en inglés (`android-es.html` ↔ `android.html`, `index-es-fullstack.html` ↔ `index-fullstack.html`, `index-es.html` ↔ `index.html`).
3. **Respetar los hooks de JavaScript y los `id` de secciones:** `.sc-*`, `.showcase-media`, `.navbar`, `.navbar-nav .nav-link`, `.project-card`, `.filter-btn`, `.course-repo-toggle`, `.counter`, `.progress-bar`, `#showcase-android`, `#showcase-web`, `#damn-grid`, `#damn-filters`, `#db-grid`, `#db-filters`, `#db262-grid`, `#db261-grid`, `#damn261-grid`, `[data-open-tab]`.
4. **No modificar `assets/js/damn-2027-1.js` ni `window.PROJECT_DATA`** (la línea JSON con todos los proyectos).
5. **No agregar datos sensibles:** nunca incluir cédula, RFC, CURP, NSS, No. económico/empleado, CVU, matrícula, teléfono, extensión, cubículo, horario, fecha de nacimiento, domicilio, oficios internos, promedios numéricos, clientes bajo NDA ni nombres de estudiantes en TT/sinodalías.
6. **`gabriel.html`:** borrador local ya eliminado tras aprobar y publicar el sitio final en `version2`.
7. **Sin frameworks ni build:** HTML, CSS y JS puros, listos para GitHub Pages.

---

## 2. Mapa de archivos

| Archivo | Propósito |
|---|---|
| `android-es.html` / `android.html` | Portafolio principal móvil (Android & iOS) y docencia en ES/EN. Default tab en `#course`: **Apps Móviles · 2027-1**. |
| `index-es-fullstack.html` / `index-fullstack.html` | Versión Full-Stack y académica en ES/EN. Default tab en `#teaching`: **Bases de Datos · 2027-1**. |
| `index-es.html` / `index.html` | Pantallas de entrada en **Azul ESCOM** por defecto (respetan `ea-palette`), avatar `<picture>` WebP, favicon/OG/`canonical`, redirección automática de `3 s` a la versión móvil (pausable al hacer clic en la tarjeta del contador) y 2 botones. |
| `assets/css/eafranco.css` (`?v=31`) | Hoja de estilo principal cargada **al final** después de `android.css` / `style.css` y `stores-research.css` (incl. `@media print` ejecutivo, `.academic-cv-card`, `.open-pkg-card`, `.ea-lang-picker`, `.ea-print-btn`, `.ea-cmd-btn`, `.ea-cmd-modal`, `.ea-tr-modal`, `.ea-skip-link`, `.pub-cite-btn`, `.pub-translate-btn`, `.pub-bib-export-btn`, ajuste de navbar Full-Stack `992px–1420px` y modo oscuro programático de figuras). |
| `assets/css/android.css`, `style.css`, `stores-research.css` | Estilos base heredados (no eliminar; `eafranco.css` los sobreescribe limpiamente). |
| `assets/js/main.js` (`?v=30`) | Menú móvil `.a-nav-toggle`, carruseles `.sc-*`, preview *lazy* de video/YouTube (`data-yt-id`), pestañas `.contrib-tabs`, paginación de 6 tarjetas (`Ver todos / Mostrar menos`), fallback de imágenes rotas (`#damn-grid`), `syncThemeMedia()`, `syncThemeColor()` (`<meta name="theme-color">`), modo oscuro programático en figuras (`pub-gal-diagram`/`pub-gal-natural`), navegación con flechas `←`/`→` en `.pub-gallery`, botones **APA / BibTeX / Exportar `.bib`**, **`PDF2GO_URLS`** en 1 clic (`?remote_url=`) + modal **`.ea-tr-modal`** (respaldo Zaloamati `pub-9`), paleta de comandos **`Ctrl+K` (`.ea-cmd-modal`)** (incluye texto completo de `.academic-cv-card`, `.open-pkg-card` y metadatos de publicaciones), auto-apertura de `<details class="academic-details">` en `beforeprint`/`afterprint` y atajos `[data-open-tab]`. |
| `assets/js/i18n-extra.js` (`?v=4`) | Selector desplegable de **5 idiomas**: **ES / EN / FR** principales + **Más idiomas → DE / ZH** (con persistencia en `?lang=` y `localStorage['ea-lang']`, incl. traducción de `.ea-skip-link` y bloques académicos, sin tocar los HTML estáticos ni `PROJECT_DATA`). |
| `assets/js/damn-2027-1.js` | Catálogo interactivo de **32** proyectos de Apps Móviles Nativas 2027-1 (NO modificar). |
| `assets/js/db-2027-1.js` (`?v=2`) | Catálogo interactivo de **31** equipos de Bases de Datos 2027-1 (`Grupo 3BV1`, `3CV2`, `3CV4`). |
| `assets/js/courses-archive.js` (`?v=5`) | Catálogo interactivo de los 3 repos 2026: **DB 2026-2** (`26`), **DB 2026-1** (`37`) y **DAMN 2026-1** (`31`), con filtros por stack/categoría, demos en vivo, carrusel de capturas y fallback de imagen. |
| `assets/js/publications-figures.js` (`?v=4`) | Catálogo de **67 figuras reales WebP** (`70` referencias, con bandera `noInvert: true` en fotos/gráficos oscuros para el modo oscuro programático) **y citas verificadas `window.PUB_CITATIONS` (`APA` / `BibTeX`)** para las **10 publicaciones** (`pub-1`..`pub-10`, con coautores completos verificados en `pub-3`..`pub-6`) y las 2 tesis UAM (`edu-msc`, `edu-bsc`). |
| `assets/js/student-photos-data.js` (`?v=2`) | Catálogo de **36 fotos reales WebP** en `assets/images/students/` (EXIF eliminado y marca de agua incrustada), renderizadas exclusivamente en `<canvas>` protegido. |
| `assets/images/web/` | **30 capturas WebP reales** de `#web-research`: **13 pares nativos claro/oscuro** (`*-dark.webp`) para los 5 sistemas con doble tema + `4` capturas editoriales de AZCATL. |
| `assets/images/opt/` | **`14` imágenes WebP optimizadas en uso** (tiendas + `agua-mapa1/2.webp` referenciadas por `courses-archive.js`). `14` archivos huérfanos (`975.7 KB`) eliminados. |
| `papers/icokg2024/` | Base **V1 inmutable** (`.docx` originales) de los 2 capítulos publicados en ICOKG 2024 (`v1-originales/`) + `README.md` con verificación contra `libroICOKG2024.pdf` y checklist de erratas para V2 (ES corregido + traducción EN). |
| `assets/images/gabriel-profile.png` + `.webp` | Foto de perfil actual (`768×768`, `object-position: center top`, servida con `<picture>`). |
| `assets/images/PLAYDEVELOPER.png` + `.webp` | Vista previa del perfil de desarrollador en Google Play (servida con `<picture>` y `height: auto`). |
| `assets/images/favicon.svg` | Favicon vectorial `GH.` en Azul ESCOM (`#006699`) con punto cian (`#38bdf8`). |
| `site.webmanifest` | Manifiesto web básico para acceso directo / PWA (`name`, `theme_color`, `icons`). |
| `sitemap.xml` | Mapa del sitio con las 6 URLs de GitHub Pages y relaciones `xhtml:link hreflang` (`es`/`en`/`x-default`). |
| `robots.txt` | Regla `Allow: /` y enlace al `sitemap.xml` público. |

---

## 3. Estilo visual (inspirado en eafranco.com + pulido iOS)

- **Fondos alternados:** `#ffffff` y `#f3f7f5`, padding vertical ~`76 px`, contenedor máximo `1100 px`.
- **Paleta institucional (4 temas, clic en el ícono de Android):** por defecto **Azul ESCOM (`#006699`)** → **Guinda IPN (`#6c1d45`)** → **Rojo UAM AZC (`#cd032e`)** → **Verde Android (`#16a34a`)**, persistida en `localStorage` (`ea-palette`).
- **Modo claro / oscuro y Anti-FOUC:** botón `.ea-theme-toggle` (`data-theme="dark"` guardado en `localStorage` `ea-theme`). Un script síncrono mínimo en `<head>` aplica `ea-theme` y `ea-palette` antes del primer pintado para evitar parpadeo (respetando modo claro por defecto si el usuario no eligió oscuro). `<meta name="theme-color">` se sincroniza dinámicamente (`#0f1722` en oscuro; `#006699` / `#6c1d45` / `#cd032e` / `#16a34a` en claro). En `#web-research`, `syncThemeMedia()` alterna automáticamente entre capturas claras y `*-dark.webp`.
- **Portada oscura:** degradado `#0f1a24` → `#16202b`, resplandor del color de acento activo y foto circular con borde de `4 px` (por defecto **Azul ESCOM `#006699`**).
- **Tipografía:** `Poppins` 700–800 para títulos (punto `::after` en color de acento activo) e `Inter` para cuerpo; cifras tabulares en contadores.
- **Toques iOS:** navbar fija/sticky con efecto frosted-glass, iconos Android + Apple emparejados, pestañas segmentadas `.contrib-tabs`, esquinas de `14 px` y `prefers-reduced-motion` respetado.
- **Nota técnica:** se usa `overflow-x: clip` en `body` para no romper `position: sticky` de `.a-navbar`.

---

## 4. Inventario de apps publicadas (`#stores`, 7 tarjetas)

| # | App | Google Play | App Store | Video / notas |
|---|---|---|---|---|
| 1 | POW: Titulación por Combate | `ovh.gabrielhuav.pow` | `id6840441613` | Capturas locales + App Store; falta link de YouTube si se desea. |
| 2 | AUTECH | `ovh.gabrielhuav.autech` | `id6848864057` | Preview *lazy* de YouTube: `XQe3yH5ynp4` (`https://youtu.be/XQe3yH5ynp4`). |
| 3 | Salones UAM | `ovh.gabrielhuav.salones` | `id6851437845` | 3 capturas oficiales de App Store (Azcapotzalco 3D, Edificio T 2D, Xochimilco 3D). |
| 4 | Five Nights at ESCOM | `ovh.gabrielhuav.fivenightsatescom` | `id6848873532` (en revisión) | Video `.mp4` anterior eliminado; pendiente link de YouTube y confirmar URL final de App Store. |
| 5 | EDU Tycoon | `io.moviles.IPN_Tycoon` | — | Solo Google Play + código. |
| 6 | Freedom Knight | `com.richycm.freedomknight` | — | Solo Google Play + código. |
| 7 | BitBattles | `ovh.gabrielhuav.battlenaval_v2` | — | Solo Google Play + código. |

- **Perfiles de desarrollador:**
  - Google Play: `https://play.google.com/store/apps/developer?id=gabrielhuav`
  - App Store: `https://apps.apple.com/developer/gabriel-hurtado-aviles/id6840441615`
- **Badges oficiales de App Store (HTTP 200):**
  - ES: `https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/es-mx`
  - EN: `https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us`
  *(No usar `tools.applemarketingtools.com`, no resuelve DNS.)*

---

## 5. Repositorios de cursos integrados

### 5 catálogos interactivos (157 proyectos totales en pestañas)
| Pestaña | Repositorio | Proyectos | Datos |
|---|---|---|---|
| Apps Móviles · 2027-1 | `MobileApp-Coursework-2027-1` | 32 | `assets/js/damn-2027-1.js` |
| Bases de Datos · 2027-1 | `DB-Coursework-2027-1` | 31 | `assets/js/db-2027-1.js` (`?v=2`) |
| Bases de Datos · 2026-2 | `DB-Coursework-2026-2` | 26 | `assets/js/courses-archive.js` (`db262`) |
| Bases de Datos · 2026-1 | `DB-Coursework-2026-1` | 37 | `assets/js/courses-archive.js` (`db261`) |
| Apps Móviles · 2026-1 | `MobileApp-Coursework-2026-1` | 31 | `assets/js/courses-archive.js` (`damn261`) |

### 3 repositorios de curso adicionales (enlazados sin tarjetas falsas)
- `https://github.com/gabrielhuav/TC-Coursework-2027-1-` — Teoría de la Computación · 2027-1 (IPN ESCOM)
- `https://github.com/gabrielhuav/MetodosNumericosUAMAzc26O` — Métodos Numéricos · 26-O (UAM Azcapotzalco, `1151039`)
- `https://github.com/gabrielhuav/AdministracionProyectosSoftwareUAMAzc` — Administración de Proyectos de Software · 26-O (UAM Azcapotzalco, `1151055`)

---

## 5.5. Sistemas web e investigación (`#web-research`, 6 tarjetas en grid 2×3)

Capturas reales en vivo (`assets/images/web/*.webp`, **30 archivos únicos**: **13 pares nativos claro + oscuro** `*-dark.webp` para los 5 sistemas con doble tema y `4` capturas editoriales para AZCATL; separadas de las figuras de los papers). `syncThemeMedia()` en `main.js` (`?v=29`) reacciona al instante al selector `data-theme` actualizando preview, miniaturas, *ambient blur* y Lightbox sin perder la miniatura seleccionada ni romper la carga *lazy* inicial.
1. **Agua en la ZMVM — Data Warehouse Extendido (IJCOPI)** (`Data_Warehouse_IJCOPI/ijcopi/mapa-zm.html` + espejo `Data_Warehouse_ZMVM`).
2. **Consumo de Agua en CDMX — Data Warehouse (Springer / ICOKG 2026)** (`Data_Warehouse_static/mapa.html`).
3. **Obras Públicas Federales — Lakehouse (IJCOPI)** (`PublicMunicipalWorks_IJCOPI/`).
4. **Obras Públicas Municipales — DWH (Springer / ICOKG 2026)** (`PublicMunicipalWorks_DWH/mapa/`).
5. **Observatorio Sísmico — Seismic Data Geosciences** (`Seismic_Data_Geosciences/`).
6. **Cuando México tiembla — Atlas Sísmico (AZCATL)** (`Seismic-Data-Visualization-System/`).

### Galerías *lazy* de figuras en Publicaciones y Tesis (`assets/js/publications-figures.js?v=4`)
- Las publicaciones `pub-1`..`pub-9` y **ambas tesis UAM** (`edu-msc` en Maestría, `edu-bsc` en Licenciatura) muestran un carrusel `.pub-gallery` con **67 figuras reales** en `assets/images/papers/`; `pub-10` (*Earth Science Informatics*, enviado dic. 2026) enlaza al Observatorio y DOI Zenodo `25699670`.
- `IntersectionObserver` (`rootMargin: 250px`) garantiza **0 descargas** en la carga inicial; las diapositivas `2..N` solo se descargan al pulsar flecha/punto o al abrir el Lightbox.

---

## 5.6. Galería protegida de fotos con estudiantes (`#student-photos`)

- **Ubicación:** sexta pestaña (`panel-photos`, *Fotos con alumnos 36* / *Student Photos 36*) dentro de `.contrib-tabs` en `#course` (páginas móviles) y `#teaching` (páginas Full-Stack), sin agregar `<section>` extra (se mantiene en `9`).
- **Contenido:** **36 fotos reales** de grupos en IPN ESCOM (2025–2027), convertidas a WebP (`assets/images/students/`, máx. `760 px`, `1.45 MB` total vs `29.76 MB` originales) con metadatos EXIF/GPS eliminados y **marca de agua diagonal + barra de copyright `© Gabriel Hurtado Avilés · IPN ESCOM` incrustadas permanentemente en los píxeles**. Catálogo en `assets/js/student-photos-data.js` (`?v=2`).
- **Protección y rendimiento:** renderizado *lazy* exclusivo en `<canvas>` vía `fetch()` → `blob()` → `createImageBitmap()` (cero `<img>` en el DOM, **0 descargas** hasta abrir la pestaña), `toDataURL()` / `toBlob()` neutralizados, capa `.photo-shield`, bloqueo de `contextmenu` / `dragstart` / `selectstart` / `copy` / `cut` / clic derecho / `Ctrl+S/C/U/P` / `PrintScreen`, exclusión del Lightbox y oculta al imprimir (`@media print`). Incluye filtros por materia y paginación inicial de `8` fotos (`Ver todas (36 fotos)`).
  *(Nota honesta: en la web ningún bloqueo del navegador puede impedir capturas de pantalla del SO o DevTools, pero la marca de agua incrustada en el archivo WebP permanece siempre visible.)*

## 5.7. Mejoras visuales, UX y descargas de publicaciones

- **Barra de progreso de lectura** (`.ea-scroll-progress`) en el borde superior.
- **Hero pulido:** textura sutil de puntos, punto verde pulsante en el chip/badge, anillo doble en foto de perfil y tarjetas de cifras con brillo superior y elevación suave.
- **Publicaciones filtrables** (`.pub-filters`: Todas / Revistas / Congresos / Capítulos / Tesis) con enlaces verificados de descarga PDF y código (`.pub-actions` / `.pub-doi.pub-pdf`), incluyendo los **2 capítulos oficiales del libro ICOKG 2024** (`libroICOKG2024.pdf#page=100` SCARA y `#page=23` Fraude Digital), el **crédito oficial de revisor ICOKG 2026** (`libroICOKG2026.pdf#page=114`), la **tesis/ICR de Maestría** y la **tesis de Licenciatura en Zaloamati UAM** (`c8cf797d-5b07-4ec7-8b21-65ffa02fce84`) en `#education`.
- **Videos *lazy* de robótica en el capítulo SCARA:** `ZHOoTL_wMwc` (*Robot SCARA UAM AZC*) y `YDwFMn0UsAs` (*Robot Antropomórfico UAM AZC*).
- **Flagship Polish v2:** portada aurora-esmeralda con tarjeta de perfil **Bento Glass** (`.ea-profile-card`), franja flotante de **4 métricas Bento** (`.ea-bento-strip`), encuadre **Ambient Blur** estilo Apple en `.store-preview`, badges automáticos **`iOS & Android` / `Android`**, banda oscura para **`#web-research`**, **línea de tiempo vertical** en `.cv-list`, marco tipo navegador en `PLAYDEVELOPER.png`, **visor Lightbox fullscreen** (excluye `#student-photos`) y selector compacto de **modo claro / oscuro** (`.ea-theme-toggle`).
- **Selector de paleta institucional (clic en el ícono de Android):** cicla todo el acento del sitio en orden **Azul ESCOM** (`#006699`, default) → **Guinda IPN** (`#6c1d45`) → **Rojo UAM AZC** (`#cd032e`) → **Verde Android** (`#16a34a`), guardado en `localStorage` (`ea-palette`), con toast interactivo de 4 puntos de color y compatible con modo claro y oscuro.
- **Buscador en vivo** en los 5 paneles de cursos (sincronizado con filtros y paginación), **detección de miniaturas muertas 120×90 de YouTube**, **navegación por teclado** (`←`/`→`) en carruseles `.project-showcase` y botón **Copiar correo** junto al CTA de email.

## 5.8. Habilidades enlazadas y Becas/Distinciones verificadas

- **`#skills` en las 4 páginas:** cada habilidad (`43` chips en Android en 5 categorías; `42` tags + `14` iconos + `6` especialidades en Full-Stack) enlaza directamente a un repositorio público de GitHub (o tienda oficial). Borde **sólido** = repositorio propio de `gabrielhuav`; borde **punteado** (`.student-ref`) = proyecto de curso de alumnos (`SQLite / Room`, `React`, `Node.js / Express`, `Supabase`, `Laravel`).
- **`Becas y distinciones` y `Certificaciones` en las 4 páginas** (en `#extra` en Android y `#education` en Full-Stack, manteniendo `9` `<section>`):
  - Diploma al Mérito Universitario / segundo mejor promedio UAM Azcapotzalco (`Acta_Sesion_500.pdf#page=34`).
  - Portales oficiales de Becas UAM (`exc/convocatoria/`, `ce/convocatoria/`, `ss/`, `ti/`).
  - Beca nacional de posgrado Conacyt–Secihti (`secihti.mx/becas-nacionales/` + `ICR.pdf`).
  - Concurso de Evaluación Curricular DCBI UAM Azcapotzalco (`Resultados_Convocatorias_15062026.pdf`, `EC.A.CBI.e.021.26`).
  - Samsung Innovation Campus / Código IoT (Factor.mx, `codigoiot.com`, `ProyectoCapstone`) e Inglés C1 (`becas.uam.mx`).

## 5.9. Papers ICOKG 2024 — Base V1 original y plan V2

- Los dos `.docx` originales proporcionados por Gabriel están archivados de forma **inmutable** en `papers/icokg2024/v1-originales/`:
  - `cap02-fraude-digital-icokg2024-v1.docx` — **97.8%** similar al libro BUAP (`PDF pp. 23–35` / libro `pp. 14–26`); copia de revisión doble ciego (sin bloque de autores en p. 1).
  - `cap08-robot-scara-icokg2024-v1.docx` — **99.7%** similar al libro BUAP (`PDF pp. 100–112` / libro `pp. 91–103`); versión camera-ready completa con los 5 autores.
- **Regla de trabajo para V2 (fuente única → XeLaTeX):** no modificar `v1-originales/`. Se usará una sola fuente corregida (`v2-src/`) compilada con **XeLaTeX** (MiKTeX ya está instalado en esta PC) para generar PDFs con formato editorial uniforme en **ES**, **EN**, **FR** y futuro **ZH** (`xeCJK`).
- **Matriz de licencias verificada (orientativa, no asesoría legal):**
  - **MDPI (`Informatics`, 13(6), 83):** **`CC BY 4.0`** — traducir, corregir y redistribuir es legal con atribución completa, enlace al DOI y aviso de cambios (no sugerir aval de MDPI).
  - **AZCATL (UAM):** **`CC BY-NC-ND 4.0`** + *«Derechos de autor 2026 Universidad Autónoma Metropolitana»* — permite compartir el PDF original sin fines comerciales; **no** publicar traducciones/obras derivadas ni modificar el PDF sin permiso expreso.
  - **ICOKG 2024 (BUAP, ISBN `978-607-5914-56-5`):** **`DR © BUAP`** — verificar contrato/carta de cesión antes de redistribuir públicamente la V2 traducida; seguro mantener la V2 en el repo como *Author's Corrected / Translated Version* con cita al libro.
  - **Springer Nature (ACSAR, ICOKG 2026):** permite autoarchivar el **Accepted Manuscript (AM)** (no el PDF maquetado de Springer) en web personal (inmediato en *proceedings*, con embargo típico en libros) con enlace al DOI. Los **derechos de traducción** suelen ser exclusivos del editor; el equipo oficial solo suele licenciar traducciones a editoriales/instituciones (`booktranslations@springernature.com`).
  - **IJCOPI:** revisar acuerdo de transferencia/licencia antes de subir versiones derivadas; usar preprints permitidos por la revista.
- **Metodología legal de 4 capas implementada para acceso multilingüe:**
  1. Enlazar siempre al **DOI / PDF oficial** sin alterar los PDFs de editoriales restrictivas.
  2. Botón **`.pub-translate-btn` («Traducir»)** en las 9 publicaciones sin alojar PDFs derivados: **`pub-1` (MDPI, HTML público)** abre directamente **Google Translate URL** en 1 clic; **`pub-2` (AZCATL) a `pub-8` (PDFs)** abren en 1 clic **PDF2Go AI PDF Translator (`?remote_url=<rawPdfUrl>`)** con ruta localizada por **idioma destino** (`ES / EN / FR / DE / ZH`) para cargar el PDF y preseleccionar el idioma automáticamente (los repos GitHub usan `raw.githubusercontent.com` y BUAP quita `#page=...` mostrando el rango en `title`); **`pub-9` (Zaloamati UAM)** usa el asistente **`.ea-tr-modal`** en 2 pasos (**PDF2Go** + **Google Translate Documentos**) porque Zaloamati limita descargas automáticas de terceros (`HTTP 429`).
  3. Mantener resúmenes / notas de erratas propios en varios idiomas (sin reproducir el texto literal).
  4. Generar **PDFs V2 en XeLaTeX** únicamente donde la licencia o el permiso del editor lo permita (MDPI `CC BY 4.0`, tesis propias y borrador repo de ICOKG 2024).
- **Modo oscuro programático de figuras (`papers/`):** las **67 figuras** (`.pub-gal-img` y `.ea-lb-img`) se adaptan en código puro (`filter: invert(0.91) hue-rotate(180deg) contrast(1.06) brightness(0.97)` sobre escenario `#0f1722`) con **0 KB extra** y **0 imágenes regeneradas por IA**; las fotos reales y gráficos oscuros marcados con `noInvert: true` (satélite, robot SCARA, flujo oscuro Cap. 2, campus UAM) conservan sus colores naturales.

## 6. Migración a otra PC y comandos de verificación

```bash
git clone https://github.com/gabrielhuav/web.git
cd web
git checkout version2
python -m http.server 8000
```

**URLs en producción (GitHub Pages):**
- https://gabrielhuav.github.io/web/android-es.html
- https://gabrielhuav.github.io/web/android.html
- https://gabrielhuav.github.io/web/index-es-fullstack.html
- https://gabrielhuav.github.io/web/index-fullstack.html
- https://gabrielhuav.github.io/web/index-es.html

**URLs locales de prueba:**
- http://localhost:8000/android-es.html
- http://localhost:8000/android.html
- http://localhost:8000/index-es-fullstack.html
- http://localhost:8000/index-fullstack.html
- http://localhost:8000/index-es.html

**Verificación rápida de caché e integridad:**
- Si cambias `assets/css/eafranco.css` o `assets/js/*.js`, incrementa `?v=N` en los `<link>` / `<script>` de las 4 páginas principales para evitar caché del navegador.
- Valida sintaxis JS con `node --check assets/js/main.js`, `node --check assets/js/i18n-extra.js`, `node --check assets/js/courses-archive.js`, `node --check assets/js/publications-figures.js` y `node --check assets/js/student-photos-data.js`.
- Comprueba en las 4 páginas principales: `9` `<section>`, `34` Android / `29` web en `PROJECT_DATA`, `7` `.store-card`, `6` `.web-paper-card` (`30` WebP: `13` pares claro/oscuro + `4` AZCATL), `10` publicaciones con anclas `id="pub-1"`..`id="pub-10"` (`+ 2` galerías de tesis UAM en `#education`, `67` figuras *lazy*), `10` ponencias, `4` experiencia (incl. 3 referencias públicas verificadas: LinkedIn Ford/Weldmation, Prezi Weldmation y caso TTEC en México; omitido enlace LinkedIn con cliente bajo NDA) (+ `3` `.academic-cv-card`: 11 TT dirigidos, 36 sinodalías / 29 protocolos, materiales didácticos), `4` `.open-pkg-card`, `3` educación, `157` proyectos entre las 5 pestañas (`32+31+26+37+31`), `36` fotos protegidas (`0` `<img>` dentro de `#student-photos`), `0` enlaces `target="_blank"` sin `rel="noopener"`, ORCID en `.a-social` y footer, JSON-LD válido (`6` nodos, ORCID `0009-0002-5686-1822`), `favicon.svg`, `site.webmanifest`, `sitemap.xml`, `robots.txt`, paleta `Ctrl+K` (`.ea-cmd-modal`), botón `.pub-bib-export-btn`, enlaces `PDF2Go` en `pub-2`..`pub-8` (respaldo modal en `pub-9`), `.ea-skip-link` y navbar en una sola línea en `1280px` (`navRightClip = 0`).
- Verifica en carga inicial (`scrollY = 0`, sin caché): **`0` peticiones** a `assets/images/papers/` y **`0` peticiones** a `assets/images/web/`.

---

## 7. Pendientes conocidos

- **Videos de YouTube faltantes:** *Five Nights at ESCOM* y *POW: Titulación por Combate* (agregar `data-yt-id` igual que en AUTECH cuando Gabriel proporcione los enlaces).
- **Five Nights at ESCOM en App Store:** confirmar la URL final si cambia de `id6848873532` al publicarse.
- **Miniatura externa rota en `damn-2027-1.js` (resuelto visualmente):** `https://img.youtube.com/vi/FkVBnXNqU3s/hqdefault.jpg` (*Ritmo Descontrolado*) devuelve `404` porque el video fue puesto en privado o eliminado; `guardImages()` en `main.js` la reemplaza automáticamente por una portada `.damn-cover` (igual que las URLs muertas en `damn261`).
- **Desbordamiento horizontal (`~44 px`) y AOS móvil (resuelto):** corregido en `eafranco.css` (`0px` overflow en escritorio y `390×844`).
- **Enlaces entre vistas e idioma corregidos:** `Sitio clásico` / `Classic site` enlazan directo a `index-es-fullstack.html` / `index-fullstack.html`, y el botón de idioma en las páginas Full-Stack enlaza directo a su contraparte (`index-fullstack.html` ↔ `index-es-fullstack.html`) sin pasar por la pantalla de redirección de `3 s`.
- **Publicación y limpieza de ramas:** `rediseno-eafranco`, `optimizacion-rendimiento`, `fotos-estudiantes`, `multi-idioma` y `origin/improve-android-2027-1` ya fueron integradas/superadas y eliminadas. En local solo se conserva `version2` (producción / GitHub Pages). En remoto solo quedan `version2` (GitHub Pages), `main` (rama default de GitHub) y `version1` (archivo histórico previo).

---

## 8. Mejoras propuestas (Roadmap)

**Completadas (30 de diciembre de 2026):**
- ✅ **#1 Navbar Android (`1280px`):** selector de idioma convertido en pill limpio `.a-lang` (`EN` / `ES`) con ícono de globo y botón de impresión `.ea-print-btn`, sin texto `us` pegado a `← Sitio clásico`.
- ✅ **#2 Copiar cita (`APA` / `BibTeX`) en 1 clic:** botones `.pub-cite-btn` generados desde `window.PUB_CITATIONS` en las 9 publicaciones y 2 tesis UAM.
- ✅ **#3 Coautores verificados en ICOKG 2024:** completados según `libroICOKG2024.pdf` en Cap. 8 (*Robot SCARA*) y Cap. 2 (*Fraude Digital*) en las 4 páginas.
- ✅ **#5 Versión imprimible ejecutiva (`@media print`):** oculta controles/carruseles/`#student-photos`, fuerza modo claro y desactiva `content-visibility: auto` para generar un CV limpio en PDF.
- ✅ **#7 Limpieza de `assets/images/opt/`:** eliminados `14` archivos huérfanos (`975.7 KB`), conservando los `14` en uso.

**Completadas (30 de diciembre de 2026 — publicadas en `version2`):**
- ✅ **#4 SEO académico y vistas previas sociales:** etiquetas Open Graph / Twitter Card, `canonical` + `hreflang` (`es`/`en`/`x-default`), datos estructurados JSON-LD (`Person` + `ScholarlyArticle` + `Thesis`), `sitemap.xml` y `robots.txt`.
- ✅ **Favicon SVG (`assets/images/favicon.svg`), `site.webmanifest` y `<meta name="theme-color">` dinámico** (sincronizado con `data-theme` y la paleta institucional activa).
- ✅ **Anti-FOUC síncrono en `<head>`** para aplicar `ea-theme` y `ea-palette` antes del primer pintado.
- ✅ **Exportación BibTeX en 1 clic (`.pub-bib-export-btn`):** descarga `gabriel-hurtado-publications.bib` con todas las entradas de `window.PUB_CITATIONS`.
- ✅ **Paleta de comandos / buscador global Spotlight (`Ctrl+K` / `/`):** `.ea-cmd-modal` + botón compacto `.ea-cmd-btn`, índice *lazy* sobre secciones, apps, sistemas web, publicaciones, ponencias, habilidades y acciones rápidas, búsqueda sin acentos (NFD) y UI en 5 idiomas.
- ✅ **Portadas de entrada alineadas a Azul ESCOM (`index.html` / `index-es.html`):** respetan `ea-palette`, usan `<picture>` WebP, favicon/OG y permiten pausar la redirección de 3 s al hacer clic.
- ✅ **Accesibilidad WCAG:** enlace `.ea-skip-link` (Saltar al contenido, traducido en `i18n-extra.js`) y navegación con flechas `←`/`→` en `.pub-gallery`.

**Pendientes:**
1. **#6 Extender capturas reactivas claro/oscuro (`data-light` / `data-dark`):** reutilizar `syncThemeMedia()` en `#stores` (cuando haya capturas en ambos temas) y en el Atlas AZCATL si se incorpora modo oscuro nativo.
