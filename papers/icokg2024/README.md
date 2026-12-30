# Papers ICOKG 2024 — Base V1 original y plan V2

Este directorio conserva como **base inmutable (`v1-originales/`)** los dos manuscritos `.docx` originales publicados en el libro de **ICOKG 2024**, verificados directamente contra el PDF oficial publicado por la BUAP:

> Tovar Vidal, M., Lezama Sánchez, A. L., & Contreras González, M. (Eds.). (2024). *Avances recientes en procesamiento de lenguaje natural y otras áreas afines*. Benemérita Universidad Autónoma de Puebla (BUAP). **ISBN:** `978-607-5914-56-5`.  
> **Libro oficial:** https://ontologica.cs.buap.mx/icokg2024/libroICOKG2024.pdf

---

## Verificación de los `.docx` V1 contra el libro publicado

| Archivo V1 (`v1-originales/`) | Ubicación en libro / PDF | Similitud textual vs PDF | Estado |
|---|---|---:|---|
| `cap02-fraude-digital-icokg2024-v1.docx` | Cap. 2 · libro pp. 14–26 (PDF pp. 23–35) | **97.8%** | Copia de revisión doble ciego (sin bloque de autores en p. 1). En el libro publicado sí figuran: *Gabriel Hurtado Avilés, Román Anselmo Mora Gutiérrez, José Alejandro Reyes Ortiz* (UAM Azcapotzalco). |
| `cap08-robot-scara-icokg2024-v1.docx` | Cap. 8 · libro pp. 91–103 (PDF pp. 100–112) | **99.7%** | Prácticamente idéntico al camera-ready publicado (incluye los 5 autores y afiliación UAM Azcapotzalco). |

---

## Estructura y convención de versiones

- `v1-originales/` — **INMUTABLE.** No sobrescribir ni editar estos archivos; sirven como línea base histórica.
- `v2-es/` *(próxima)* — Edición V2 corregida y mejorada en español (con erratas resueltas y control de cambios).
- `v2-en/` *(próxima)* — Traducción técnica al inglés de la edición V2 corregida.

---

## Checklist de erratas detectadas para la V2

### Cap. 2 — *Calibración de hiper-parámetros en algoritmos metaheurísticos para la detección de fraude digital*
- [ ] Restaurar bloque completo de autores, correos y afiliación en la portada (omitido en la copia doble ciego).
- [ ] Corregir erratas tipográficas y de puntuación: `"psicológicas. en casos"`, `"Facebbok"`, punto faltante en `"predicción de fraudes El fraude laboral"`.
- [ ] Unificar estilo de citación (eliminar mezcla IEEE `[9]`, `[5]`, `Referencia 20` dentro de formato APA).
- [ ] Corregir la atribución cruzada de autores y citas entre el corpus #2 (*Spanish Fake and Real News*, Fabricio A. Zules) y el corpus #3 (*ColombiaCheck*, Enrique Manzano).
- [ ] Corregir **Tabla 6**: fórmulas recortadas en los encabezados de *Exactitud* y *F1*, encabezado faltante en `Recall #3` y punto suelto en `MSA #1`.

### Cap. 8 — *Representación ontológica de la arquitectura de control de un robot SCARA utilizando IoT y MATLAB*
- [ ] Corregir cortes de palabra en tablas y diagramas (`SistemaOperativ/o`, `BrokerMensajeri/a`, `Microcontrolado/r`, `CinematicaInvers/a`, coma sobrante en `Computadora,`).
- [ ] Corregir la relación invertida en **Tabla 3** (`Computadora` listada como subclase de `Windows10`).
- [ ] Unificar el nombre de propiedad de objeto (`hasOS` en Tabla 4 vs `hasOperatingSystem` en el texto de p. 10).
- [ ] Renumerar figuras (salta de **Figura 5** a **Figura 7** — falta Figura 6).
- [ ] Revisar referencias: agregar `Gruber (1993)` (citada en p. 2), confirmar ortografía de `Albarez` y verificar la inclusión/cita en texto de `Bhatia et al. (2020)`.
