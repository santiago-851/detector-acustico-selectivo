# Detector acústico selectivo

Experiencia web de Ingeniería Física para presentar el diseño, construcción y caracterización de un detector acústico selectivo de frecuencias.

Universidad Nacional de Colombia, Sede Medellín. Taller IV — Electrónica analógica y microelectrónica. Autor: Santiago Roberto Saiz.

## Desarrollo local

Requiere Node.js 24 y npm. Desde la raíz del proyecto, en PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abrir la URL indicada por Vite, normalmente:

```text
http://localhost:5173/detector-acustico-selectivo/
```

`npm.cmd` permite ejecutar npm incluso si PowerShell restringe los archivos `.ps1`.

## Fase 1.1

- Identidad visual, navegación responsive y portada con el montaje real.
- Exploración independiente de frecuencia, presión y fase de una onda acústica ideal, con periodo, frecuencia angular y longitud de onda para v = 343 m/s.
- Reproducción de tonos con Web Audio API, inicialmente desactivada, volumen digital bajo e independiente de la presión del modelo, parada y restablecimiento.
- Arquitectura seleccionable de nueve etapas con referencias y puntos de prueba documentados.
- Respuesta ideal del filtro MFB con escala logarítmica, frecuencias características del modelo, seis selecciones exactas y entrada numérica con coma decimal.
- Galería de cinco fotografías con visor, teclado, ampliación y pantalla completa cuando el navegador lo admite.
- Visualización en navegador y descarga de los dos PDF existentes.
- Estados pendientes para explorador del circuito, simulador electrónico, modo presentación y comparación experimental.

React, TypeScript estricto, Vite, CSS personalizado, SVG y MathML nativo. Las tres familias tipográficas se alojan localmente mediante Fontsource. No utiliza backend, dependencias 3D ni servicios de fuentes externos.

## Rigor científico

La curva es un modelo teórico de segundo orden calculado con componentes nominales; no es una simulación SPICE ni una medición. Los originales electrónicos y fotográficos están en `docs/`. Las aproximaciones, fuentes y diferencias de alcance se describen en [las notas de implementación](docs/implementation/fase-1.md).

Los resultados experimentales están pendientes de incorporar. El LED no se simula solo a partir de la frecuencia: el circuito completo también requiere amplitud, ganancia, umbrales, histéresis y dinámica temporal.

La presión acústica representada en Pa es una variable teórica. El volumen digital del audio no se interpreta como presión sonora o nivel SPL sin calibración. La gráfica conserva una ventana de 4 ms y escala vertical de −2 a +2 Pa.

## Arquitectura aprobada del explorador

[Arquitectura del Explorador del circuito](docs/implementation/arquitectura-explorador.md) documenta la solución híbrida Blender/Python/GLB con Three.js y React Three Fiber, normalización de JSON, validación eléctrica, identificadores y subunidades compartidos, cuatro vistas sincronizadas y 14 pasos de montaje. Incluye condiciones de conectividad, limitaciones fotográficas y medidas físicas pendientes.

El explorador y el modelo 3D aún no están implementados. Los datos originales de `data/` y las referencias permanecen conservados.

## Validación

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Las pruebas matemáticas utilizan el ejecutor nativo de Node.js. El modelo independiente de la interfaz se encuentra en `src/model/detector.ts`.

Para regenerar las copias WebP y los PDF públicos, ejecutar `python scripts/prepare-assets.py`, con Pillow disponible. El proceso conserva intactos los originales de `docs/`.

## Publicación

Se conserva la ruta base `/detector-acustico-selectivo/`. Los recursos de `public/` se resuelven con `import.meta.env.BASE_URL`.

El workflow `.github/workflows/deploy.yml` compila con Node 24 y publica `dist` en GitHub Pages cuando se actualiza `main` o se ejecuta manualmente.

[Repositorio](https://github.com/santiago-851/detector-acustico-selectivo) · [GitHub Pages](https://santiago-851.github.io/detector-acustico-selectivo/)
