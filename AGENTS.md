# Detector acústico selectivo

## Contexto del proyecto

Proyecto académico de Ingeniería Física de la Universidad
Nacional de Colombia, Sede Medellín.

Asignatura: Taller IV — Electrónica analógica y microelectrónica.

Autor: Santiago Roberto Saiz.

El objetivo es desarrollar una experiencia web interactiva
para presentar el diseño, construcción, funcionamiento,
simulación y caracterización experimental de un detector
acústico selectivo de frecuencias.

La página será utilizada durante una sustentación académica
y posteriormente como proyecto de portafolio profesional.

## Idioma

- Todo el contenido visible debe estar en español.
- Utilizar terminología científica y electrónica rigurosa.
- Los nombres de variables y componentes de programación
  pueden estar en inglés.
- Los comentarios explicativos deben estar en español.

## Entorno de desarrollo

- Windows 11.
- Visual Studio Code.
- Node.js 24.
- npm.
- React.
- TypeScript.
- Vite.
- Oxlint.
- GitHub Pages.
- GitHub Actions.

## Repositorio

https://github.com/santiago-851/detector-acustico-selectivo

## Publicación

https://santiago-851.github.io/detector-acustico-selectivo/

Mantener la ruta base de Vite:

/detector-acustico-selectivo/

Utilizar import.meta.env.BASE_URL para cargar recursos
estáticos desde public cuando corresponda.

La aplicación debe funcionar íntegramente en GitHub Pages,
sin depender de un servidor backend.

## Documentación

Consultar antes de implementar funcionalidades electrónicas:

- docs/theory/
- docs/schematics/
- docs/references/
- docs/measurements/
- docs/simulations/
- docs/photos/

Si existen diferencias entre el diseño teórico y el montaje
experimental, documentarlas explícitamente.

## Especificaciones electrónicas nominales

- Frecuencia central: 2051.67 Hz.
- Frecuencia inferior: 1810.96 Hz.
- Frecuencia superior: 2324.36 Hz.
- Ancho de banda: 513.40 Hz.
- Factor de calidad: 3.996.
- Ganancia máxima del filtro: 0.9394.
- Alimentación simétrica: ±9 V.

## Componentes principales

- Micrófono electret.
- TL074CN.
- LM393P.
- Transistor PNP 2N3906.
- Diodos 1N4148.
- LED rojo.
- Potenciómetros de ganancia y umbral.

## Arquitectura electrónica

1. Captación acústica.
2. Preamplificación ajustable.
3. Filtro activo pasabanda MFB.
4. Rectificación de precisión.
5. Seguidor de tensión.
6. Detector de envolvente.
7. Comparador con histéresis.
8. Transistor de salida.
9. Indicador LED.

## Rigor científico

- No inventar mediciones experimentales.
- No inventar simulaciones SPICE.
- Identificar claramente los valores teóricos.
- Diferenciar teoría, simulación y experimentación.
- Mantener las unidades físicas en los cálculos.
- Documentar las aproximaciones matemáticas.
- Verificar las ecuaciones con pruebas automatizadas.
- Separar el modelo matemático de la interfaz gráfica.
- Considerar amplitud, frecuencia, ganancia, umbral
  e histéresis en la activación del LED.

## Identidad visual

Desarrollar una interfaz científica moderna, elegante,
inmersiva y visualmente diferenciada.

Inspiración visual:

- Instrumentación electrónica.
- Osciloscopios digitales.
- Visualización científica.
- Laboratorios virtuales.
- Presentaciones tecnológicas interactivas.

Paleta inicial:

- Fondo principal: #070B14
- Fondo secundario: #101827
- Señal de entrada: #22D3EE
- Señal filtrada: #34D399
- Rectificación: #FBBF24
- LED: #FF4545
- Texto principal: #F1F5F9

Tipografías propuestas:

- Space Grotesk.
- Inter.
- JetBrains Mono.

Evitar:

- Apariencia genérica de plantillas.
- Exceso de tarjetas.
- Emojis decorativos.
- Animaciones innecesarias.
- Gradientes excesivos.
- Información científica ficticia.

## Funcionalidades previstas

- Portada interactiva.
- Arquitectura electrónica seleccionable.
- Esquemático interactivo.
- Modelo tridimensional de la protoboard.
- Generador de señales.
- Osciloscopio virtual.
- Diagrama de Bode interactivo.
- Análisis espectral FFT.
- Procesamiento mediante Web Audio API.
- Comparación de resultados experimentales.
- Galería del montaje físico.
- Documentación descargable.
- Modo presentación.

## Modelo tridimensional

Utilizar Blender y Python para generar geometrías
paramétricas de los componentes electrónicos.

Exportar el modelo en formato GLB.

Integrarlo mediante Three.js y React Three Fiber.

Cada componente debe conservar su identificador
correspondiente al esquemático.

La geometría del montaje debe basarse en fotografías
y conexiones verificadas.

## Desarrollo

- Utilizar componentes reutilizables.
- Mantener TypeScript estricto.
- Garantizar diseño responsive.
- Considerar accesibilidad y movimiento reducido.
- Optimizar la carga de modelos tridimensionales.
- Evitar dependencias innecesarias.
- Conservar la configuración de GitHub Pages.
- Trabajar en fases independientes.
- Ejecutar npm run build después de cambios relevantes.
- Ejecutar npm run lint cuando esté disponible.
- No realizar commits ni push sin solicitud del usuario.

## Decisiones aprobadas del Explorador del circuito

- Consultar `docs/implementation/arquitectura-explorador.md` antes de implementar el explorador. Contiene el análisis, la arquitectura aprobada, las condiciones de validación y las medidas pendientes.
- Utilizar arquitectura híbrida: Blender y Python generan una biblioteca paramétrica GLB; Three.js y React Three Fiber colocan y controlan sus instancias desde un modelo JSON común. Todo debe publicarse como recursos estáticos en GitHub Pages.
- Conservar los originales de `docs/references/claude-artifact/` y `data/`. Normalizar tipos, unidades, referencias, pines y alias; derivar y validar la conectividad sin mantener dos autoridades editadas manualmente.
- Calcular la conectividad desde terminales, puentes y contactos internos de las protoboards. Definir los segmentos reales de los rieles. El análisis coherente con rieles continuos no sustituye la comprobación física.
- Mantener separados el diseño eléctrico, la distribución del artefacto y la geometría física verificada. Las 54 columnas del dibujo no deben asumirse como dimensiones del montaje fotografiado.
- Conservar identificadores estables para piezas, cables y conexiones externas en las cuatro vistas: esquemático, protoboard 2D, protoboard 3D y fotografías. Utilizar BB1/BB2 como identificadores internos de las placas, sin confundirlos con P1/P2.
- U1A–U1D son subunidades de U1; U2A/U2B son subunidades de U2. Relacionar encapsulado, subunidad y pines, sin duplicar integrados físicos.
- Compartir selección, redes, controles y los 14 pasos entre vistas. El LED debe ser una salida del modelo matemático, considerando amplitud, frecuencia, ganancia, umbral, histéresis y dinámica temporal.
- Preservar las funciones interactivas del artefacto mediante una adaptación alimentada desde los datos comunes. Los escenarios predefinidos del original son ilustrativos y no constituyen una simulación continua.
- Confirmar dimensiones, orientaciones, agujeros, recorridos, fabricante de componentes y continuidad antes de presentar el modelo como réplica físicamente verificada.
- Implementar en fases independientes. La fase 1.1 refina la interfaz actual y documenta estas decisiones; no implementa todavía el explorador ni el modelo 3D y no modifica los datos originales.
