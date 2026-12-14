# Fase 1: identidad visual e interacciones teóricas

## Fuentes revisadas

- `docs/theory/Detector_acustico_selectivo_Taller_IV.pdf`: 17 páginas, documento de diseño del 6 de diciembre de 2026. Se leyó el texto completo. Las ecuaciones del filtro proceden de las páginas 7–8; las funciones, componentes y nodos de las páginas 6–13.
- `docs/schematics/Detector_Taller_IV.pdf`: plano de una página, inspeccionado como texto y como imagen.
- Las cinco fotografías PNG de `docs/photos/`, inspeccionadas visualmente.

Los dos PDF son legibles. No se encontraron mediciones ni simulaciones en las carpetas correspondientes. El texto del diseño señala que su validación física y SPICE está pendiente; las fotografías posteriores aportan evidencia de un montaje y un LED encendido, pero no una caracterización cuantitativa.

En la revisión final también se identificaron `docs/references/claude-artifact/` y los tres JSON de `data/`. Se revisaron sus instrucciones de interpretación y estructura. Son material de referencia para una futura representación del montaje: su README indica que las redes no tienen continuidad física comprobada, la geometría requiere medición y los escenarios son ilustrativos. No se ejecutó el HTML ni se integraron esos datos como resultados experimentales; se conservaron sin cambios.

## Identidad visual

Aplicación explícita de `.agents/skills/frontend-design/SKILL.md`, subordinada a `AGENTS.md` y al brief. Fondo #070B14 y superficie #101827; cian #22D3EE para entrada, verde #34D399 para filtrado, amarillo #FBBF24 para promedio e instrumentación y rojo #FF4545 para la salida luminosa. Texto principal #F1F5F9 y secundario #94A3B8.

Portada asimétrica con título de gran formato y fotografía real, sin generar ni reconstruir componentes. Se eligió `protoboard-encendido-01.png` por su orientación, visibilidad general y registro del LED encendido. El componente `MontageVisual` aísla el área que podrá albergar una escena tridimensional en una fase posterior.

Space Grotesk para títulos, Inter para texto y JetBrains Mono para números. Las fuentes se incluyen en la compilación y se sirven desde el mismo origen. La única animación continua es una senoide ilustrativa; dispone de pausa y se desactiva con movimiento reducido.

## Modelo matemático

`src/model/detector.ts` no depende de React ni del DOM. Utiliza R5 = 33 kΩ, R6 = 1 kΩ, R7 = 62 kΩ y C3 = C4 = 10 nF. Calcula f₀, Q, G y los cortes sin redondear los resultados intermedios. El redondeo se realiza únicamente al presentar los valores.

La respuesta es el módulo de la función de transferencia MFB de segundo orden del documento: `G / sqrt(1 + Q² (f/f₀ − f₀/f)²)`. Se supone operacional ideal, componentes nominales, pequeña señal y régimen lineal. No se representan tolerancias, ancho de banda finito del operacional, ruido, transitorios ni saturación.

Los cortes corresponden a G/√2; en la gráfica absoluta están aproximadamente a −3,55 dB, es decir, −3,0103 dB respecto al pico de aproximadamente −0,54 dB. La banda no se calcula respecto a 0 dB. El eje de frecuencia y su deslizador son logarítmicos, de 100 a 20000 Hz.

La exploración del sonido usa `p(t) = P₀ sin(2πft + φ)` y `T = 1/f`, con frecuencia en Hz, tiempo en s, P₀ = 1 Pa y φ = 0 rad. La presión es ilustrativa y no representa una medición ni un nivel SPL calibrado. La ventana temporal siempre es de 0 a 4 ms; el control abarca de 250 a 2500 Hz. La interfaz convierte segundos a milisegundos para mostrar el periodo.

Las fórmulas se representan con MathML nativo y etiquetas accesibles. Los gráficos SVG incluyen títulos, descripciones, unidades y lectura numérica de las magnitudes.

## Alcance y limitaciones del montaje

- Las nueve etapas conservan las referencias de los documentos. Solo existen cinco TP numerados. Para el micrófono, comparador, transistor y LED se muestran los nodos M, OUT, COL y LED A, sin inventar TP adicionales.
- La etapa RC es un detector de valor medio rectificado; no es un detector de pico ni RMS. Se conserva la denominación funcional «envolvente» con esta aclaración.
- Los valores, la continuidad y la correspondencia completa del montaje con el esquemático no pueden verificarse únicamente mediante fotografías. Por eso la arquitectura es la del diseño documentado.
- El estado encendido del LED en una fotografía no se utiliza como prueba de selectividad. El explorador del filtro no simula el encendido del LED; el circuito completo requiere amplitud, ganancia, umbrales, histéresis y dinámica temporal.
- Laboratorio completo, modelo 3D y comparación experimental tienen estado pendiente explícito, sin controles inactivos que aparenten funcionar.

## Recursos estáticos y reproducción

`scripts/prepare-assets.py` utiliza Pillow para orientar y comprimir copias a WebP, en anchos máximos de 640 y 1280 píxeles. Verifica mediante SHA-256 que cada PNG original permanece intacto. También copia los dos PDF a `public/documents/` sin alterar su contenido. Para regenerar: `python scripts/prepare-assets.py`, con Pillow disponible.

Las rutas de `public/` se resuelven con `import.meta.env.BASE_URL`; el favicon utiliza `%BASE_URL%`. Se conserva `/detector-acustico-selectivo/` en Vite y se mantiene el workflow de GitHub Pages.

## Verificación

- `npm.cmd test`: pruebas nativas de Node, sin dependencias adicionales. Contrastan los parámetros nominales, media potencia, tabla del PDF, función de transferencia directa, periodicidad, fase, muestreo logarítmico y dominio válido.
- `npm.cmd run lint`: Oxlint.
- `npm.cmd run build`: TypeScript estricto y compilación Vite.
- Capturas y verificaciones temporales de navegador en `tmp/qa/`, excluidas de Git. Las herramientas Python de inspección PDF y Playwright también quedan en `tmp/`, fuera de las dependencias y de la publicación.

No se instalaron Blender ni dependencias tridimensionales. No se ejecutaron commits, push ni publicación remota.

### Resultado de las comprobaciones

Las ocho pruebas matemáticas, Oxlint y la compilación de producción finalizaron correctamente. Se comprobó la interfaz con Edge en 1440×1000, 1366×768, 1024×768, 768×1024, 390×844 y 320×812. Sin desbordamiento horizontal, errores de consola ni respuestas HTTP fallidas. Se verificaron teclado, navegación móvil y Escape, las nueve etapas, controles de frecuencia, cortes de media potencia, galería, PDF, MathML y movimiento reducido.

También se verificó la compilación mediante Vite Preview en escritorio y móvil bajo `/detector-acustico-selectivo/`, con las fuentes, imágenes y documentos servidos desde el mismo origen. Las copias públicas de los PDF coinciden byte a byte con sus fuentes.

## Inventario de cambios

Archivos modificados:

- `.gitignore`, `README.md`, `index.html`.
- `package.json`, `package-lock.json`.
- `tsconfig.app.json`, `tsconfig.node.json`.
- `src/App.tsx`, `src/App.css`, `src/index.css`, `src/main.tsx`.
- `public/favicon.svg`.

Archivos creados:

- `src/components/Icon.tsx`, `Navigation.tsx`, `Hero.tsx`, `MontageVisual.tsx`, `SoundExplorer.tsx`, `CircuitArchitecture.tsx`, `FilterExplorer.tsx`, `ProjectEvidence.tsx`.
- `src/data/stages.ts`, `src/model/detector.ts`, `src/hooks/usePlotWidth.ts`, `src/lib/format.ts`, `src/types/mathml.d.ts`.
- `tests/detector.test.mjs`, `scripts/prepare-assets.py` y este documento.
- Diez WebP en `public/media/` y dos copias PDF en `public/documents/`.

Se retiraron los recursos de demostración `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg` y `public/icons.svg`. Los originales aportados en `docs/` y `data/` permanecen intactos. Vite y el workflow de GitHub Pages no tienen cambios.

Dependencias de la aplicación añadidas: `@fontsource/space-grotesk`, `@fontsource/inter` y `@fontsource/jetbrains-mono`. PyMuPDF y Playwright se descargaron únicamente como herramientas temporales de revisión, en `tmp/python-tools/`; no aparecen en `package.json` ni en la aplicación compilada.
