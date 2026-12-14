# Arquitectura aprobada del Explorador del circuito

## Estado y alcance

Decisión aprobada por Santiago Roberto Saiz: arquitectura híbrida con Blender, Python, biblioteca de componentes GLB, Three.js, React Three Fiber y datos comunes en JSON. Este documento registra las decisiones del análisis técnico; no constituye una implementación del explorador ni una validación experimental del circuito.

La sección futura permitirá alternar entre esquemático electrónico, protoboard interactiva 2D, protoboard interactiva 3D y fotografías del montaje experimental. Compartirá selección, referencias, redes y progreso de construcción. Se integrará en la identidad visual existente.

## Fuentes y resultados del análisis

- `docs/theory/Detector_acustico_selectivo_Taller_IV.pdf`: diseño, ecuaciones, componentes y mapa de nodos; especialmente páginas 6–13.
- `docs/schematics/Detector_Taller_IV.pdf`: plano de conexiones.
- `docs/references/claude-artifact/detector_acustico.html` y su `README.md`: referencia interactiva de construcción.
- `data/circuit.json`, `data/connections.json` y `data/steps.json`: extracción estructurada.
- Cinco fotografías originales en `docs/photos/`.

La comparación en memoria confirmó igualdad exacta entre CONFIG, PARTS y STEPS del HTML y sus correspondientes JSON. Hay 90 identificadores únicos: 38 componentes y 52 cables. Los componentes se distribuyen en 23 en la primera placa y 15 en la segunda. MIC1 y la alimentación se describen mediante seis alias externos, fuera de los cuerpos de PARTS.

Las 201 entradas de terminales y extremos de `connections.json` coinciden con las derivadas de las piezas. Se revisaron todas las coordenadas y los 14 pasos, sin identificadores duplicados, agujeros inexistentes ni ocupaciones duplicadas de un mismo agujero entre los terminales representados.

## Coordenadas del artefacto

Las posiciones son `[columna, fila, placa]`; placa omitida significa 1. En unidades SVG:

```text
x = 134 + 18 × (columna − 1)
y = ROW[fila] + 372 × (placa − 1)
ROW: T−=108, T+=126; a–e=162…234; f–j=288…360; B−=396, B+=414
```

Cada placa dibuja 54 columnas. Los rieles omiten agujeros en las columnas múltiplo de seis. Esta separación gráfica no demuestra una interrupción del conductor interno. Los números y dimensiones dibujados no son mediciones físicas.

La placa debe resolverse por terminal: resistencias y condensadores pueden llevar la tercera coordenada en sus extremos sin tener `part.tab`. Los DIP, potenciómetros y transistor utilizan campos propios. El campo `r` es fila en unas piezas y radio gráfico en electrolíticos; el normalizador distinguirá ambos significados.

Para DIP, `dipHole` numera por la fila f de izquierda a derecha y regresa por e de derecha a izquierda, con muesca a la izquierda. U1 ocupa columnas 24–30 de la placa 1, pin 1 en 24f. U2 ocupa 22–25 de la placa 2, pin 1 en 22f. P1 conecta 14d/15d/16d de la primera placa; P2, 32e/33e/34e de la segunda. Q1 declara E/B/C en 46g/47g/48g; D3 declara A/K en 52g/53g de la segunda.

Los identificadores internos de las placas serán BB1 y BB2, conservando los alias de coordenadas del artefacto. Esto evita confundir la placa P1 con el potenciómetro P1.

## Validación eléctrica y sus condiciones

El validador futuro construirá conectividad desde los terminales, las uniones internas de la protoboard y los puentes, sin inferirla únicamente de las etiquetas de red. En cada columna, a–e comparten contacto y f–j comparten otro; la canaleta separa ambos. Solo los cables y los contactos internos se unen directamente. Resistencias, condensadores, fuentes y semiconductores conservarán sus terminales separados.

Con rieles longitudinales continuos, el análisis produjo 26 grupos, incluido NC, sin cortocircuitos entre etiquetas distintas ni redes declaradas partidas. Coinciden las conexiones de los integrados, diodos, electrolíticos, potenciómetros, PNP y LED con el diseño y el esquemático. Los códigos de bandas de las 19 resistencias corresponden a sus valores declarados.

Un ensayo de conectividad con un corte hipotético entre columnas 27 y 28 fragmentó −9 V, GND y +9 V. No es un hallazgo de discontinuidad real ni una simulación SPICE: demuestra que deben documentarse los segmentos reales de los rieles y sus puentes.

Se preservará el mapa de potenciales de `config.rieles`; el signo impreso o el color de un riel no determina su tensión. U1 recibe +9 V en pin 4 y −9 V en pin 11. U2 recibe +9 V en pin 8 y GND en pin 4; su sección no utilizada tiene pin 5 a GND, 6 a REFMAX y 7 libre. El orden físico de Q1 requiere confirmar el fabricante de la unidad montada.

Observaciones editoriales que deberán revisarse al preparar el contenido integrado:

- El paso 1 dice cuatro cables entre placas; PARTS contiene tres: TP4, GND y +9 V.
- El paso 10 indica R10·C5 ≈ 99 ms; ese producto es 100 ms. Los aproximadamente 99 ms corresponden a (R10 ∥ R11)·C5.
- El valor ideal de R6 depende de las resistencias asumidas: aproximadamente 1,027 kΩ con el diseño ideal de 2 kHz, Q=4 y G=1, o 1,054 kΩ manteniendo R5=33 kΩ y R7=62 kΩ a 2 kHz. El valor comercial común es 1 kΩ.

## Fuente común y normalización

Los JSON originales serán fuentes de entrada conservadas, con procedencia y versión. Una capa normalizada ofrecerá referencias, tipos, valores numéricos en SI, pines, polaridades, terminales, redes, pasos, colocaciones y asociaciones visuales.

- Mantener los identificadores existentes, incluidos los de cables.
- Añadir representación explícita de MIC1 y de conexiones externas sin fingir que ya forman parte de los 90 cuerpos originales.
- Normalizar los alias ENV/TP5, INA/IN A, FBA/FB A, FBB/FB B y LEDA/LED A.
- Separar topología eléctrica, colocación geométrica y apariencia.
- Registrar unidades y procedencia; distinguir nominal, derivado, aproximado y medido. No completar medidas desconocidas con valores presentados como verificados.
- Mantener `connections.json` como índice derivado y comprobar que no diverja de las piezas; evitar dos listas editadas manualmente como autoridades independientes.
- Definir explícitamente la topología de contactos y segmentos de rieles.
- Conservar dos distribuciones: referencia del artefacto y montaje físico verificado. Una diferencia de geometría no cambia por sí sola la red eléctrica.

Se validarán identificadores, tipos, valores y unidades, pinouts, polaridades, dominio de agujeros, colisiones de terminales, cortocircuitos, redes partidas, alias y consistencia de pasos. La validación lógica no sustituye una prueba física de continuidad.

## Diagrama de arquitectura

```mermaid
flowchart TD
    A["JSON existentes + medidas y anotaciones verificadas"] --> B["Normalizador y validador eléctrico"]
    B --> C["Modelo común: piezas, pines, redes, pasos y colocaciones"]
    C --> D["Estado compartido: vista, selección, paso y controles"]
    D --> E["Esquemático SVG"]
    D --> F["Protoboard 2D SVG"]
    D --> G["Protoboard 3D · React Three Fiber"]
    D --> H["Fotografías y zonas identificadas"]
    C --> I["Python + Blender · biblioteca GLB"]
    I --> G
    D <--> J["Modelo matemático · envolvente e histéresis"]
```

## Arquitectura híbrida y comparación de alternativas

Blender y Python crearán cuerpos paramétricos, terminales, materiales y pivotes de una biblioteca reutilizable. Three.js y React Three Fiber colocarán las instancias desde los JSON normalizados. Los cables se generarán desde sus terminales y recorridos, con alturas y dobleces comprobados cuando estén disponibles.

Los datos geométricos se expresarán con unidades explícitas, preferiblemente mm en la documentación mecánica, y se convertirán a metros al exportar o colocar recursos glTF. Los adaptadores de ejes de Blender y Three.js deberán probarse. El SVG no define por sí solo la escala real de los cuerpos.

| Criterio | Escena completa Blender/Python/GLB | Procedural en Three.js | Híbrida aprobada |
|---|---|---|---|
| Fidelidad visual | Buen control de detalles y materiales | Requiere programar la geometría | Biblioteca detallada y colocación adaptable |
| Precisión | Depende de medidas verificadas | Depende de medidas verificadas | Depende de medidas y anclajes verificados |
| Automatización JSON | Generación previa a exportación | Generación en navegador | Biblioteca preparada y ensamblaje desde datos |
| Cambios de conexiones | Regenerar escena | Actualizar parámetros | Reutilizar cuerpos y actualizar recorridos |
| Sincronización | Conservar IDs al exportar | IDs directos | IDs de instancia sobre plantillas compartidas |
| Rendimiento de escritorio | Depende de mallas y materiales | Incluye coste de generación | Reutilización y carga diferida |
| Rendimiento móvil | Necesita optimización del GLB | Limitar generación y complejidad | Combinar reutilización y render bajo demanda |
| Tamaño | Riesgo de duplicar geometría | Más código; menos geometría descargada | Biblioteca compartida y datos de colocación |
| GitHub Pages | Recursos estáticos | Código en navegador | Recursos estáticos y código en navegador |
| Pasos | Conservar nodos separados | Estado de montaje | Estado común por instancia |
| Potenciómetros | Pivotes exportados y JavaScript | Rotación parametrizada | Ejes GLB independientes y JavaScript |
| LED | Material controlado por el modelo | Material controlado por el modelo | Material controlado por el modelo |
| Selección | Grupos identificados | Objetos o instancias | Instancias identificadas |
| Mantenimiento | Regeneración de conjuntos | Más código geométrico | Separación de geometría y comportamiento |

La tabla es una evaluación arquitectónica, no una medición de tamaño o FPS. Las tres opciones pueden ser precisas. La híbrida facilita cambios de conexiones y controles sin reconstruir el conjunto y mantiene Blender/Python/GLB según AGENTS.md.

## Identificadores y sincronización de vistas

Cada pieza conservará un `componentId` estable. El SVG tendrá atributos asociados; Three.js utilizará metadatos de instancia u `Object3D.userData`. Si se exporta una pieza colocada, GLB conservará propiedades mediante `extras`. No utilizar UUID generados por el motor como identidad de dominio. Si se usa instanciación, una tabla traducirá `instanceId` al identificador de la pieza.

U1A–U1D son subunidades del encapsulado físico U1 y U2A/U2B pertenecen a U2. Las selecciones conservarán encapsulado, subunidad y pines; un triángulo del esquemático no generará un integrado físico adicional.

El estado común mantendrá vista activa, pieza/red seleccionada, paso, reproducción y controles físicos. El LED será una salida derivada del modelo. Las vistas no tendrán copias independientes del estado eléctrico. Cambiar de vista conservará selección y progreso; se pausarán render y reproducción no visibles.

El esquemático necesitará SVG con referencias o zonas seleccionables. Convertir un PDF a vectores no recupera automáticamente su significado eléctrico. Los PDF originales seguirán disponibles. Las fotografías utilizarán anotaciones por imagen, con componente, zona y nivel de verificación; no se asignarán referencias ocultas sin evidencia.

## Los 14 pasos

| Paso | Contenido |
|---|---|
| 1 | Orientación de las protoboards; sin piezas de PARTS añadidas |
| 2 | Rieles y condensadores de reserva |
| 3 | TL074 y alimentación |
| 4 | Polarización y conexiones del micrófono |
| 5 | Preamplificador U1A |
| 6 | Filtro MFB U1B |
| 7 | Rectificador U1C |
| 8 | Seguidor U1D y enlaces entre placas |
| 9 | LM393 y alimentación |
| 10 | Detector de valor medio rectificado |
| 11 | Umbral e histéresis |
| 12 | Transistor y LED |
| 13 | Conexión de la fuente |
| 14 | Prueba; sin piezas nuevas |

La visibilidad seguirá `pieza.step <= pasoActual`. Se conservarán avance, retroceso, reproducción, pausa, repetición, etiquetas, fichas, pines y navegación por teclado, respetando movimiento reducido. Las conexiones de alimentación aparecen en el paso 13; el montaje anterior no se presentará como energizado.

## Integración del artefacto original

El HTML original permanecerá como referencia conservada. Un iframe puede servir como integración transitoria y aislar CSS, eventos globales y fragmentos URL. Actualmente no existe protocolo postMessage; los parámetros URL inicializan estados, pero no sincronizan las cuatro vistas.

La integración definitiva adaptará su motor SVG a un módulo con operaciones de selección, paso, etiquetas y escenario, alimentado desde los datos comunes. No se mantendrán copias divergentes de CONFIG/PARTS/STEPS. Si se utiliza una copia adaptada en iframe, tendrá un puente de eventos explícito. Las fuentes de Google del original se sustituirán por fuentes locales en la versión integrada. El texto HTML de los pasos se transformará a contenido estructurado o etiquetas restringidas.

Los tres escenarios del LED son tablas ilustrativas, no una simulación continua. No hay controles actuales de giro de P1/P2 ni recorridos de corriente configurados para esos escenarios. Se conservarán las demostraciones identificadas como tales. El modelo dinámico futuro incluirá amplitud, frecuencia, ganancia, filtrado, rectificación, promedio RC, umbrales e histéresis.

Los potenciómetros tendrán eje y pivote independientes y controles accesibles equivalentes. El LED cambiará su emisión según la salida calculada. La apariencia tridimensional no determinará el estado eléctrico.

## Fidelidad física y medidas pendientes

Las fotografías muestran numeración hasta 60 y agujeros adicionales, mientras el artefacto dibuja 54 columnas. Los potenciómetros metálicos con ejes largos difieren de los trimmers dibujados; también cambian cuerpos de condensadores, colores y recorridos de cables. Las fotos no permiten verificar todos los agujeros, códigos ni polaridades.

Se deben registrar:

1. Número de columnas, dimensiones de las placas, paso de agujeros, separación, orientación relativa y segmentos eléctricos de rieles.
2. Fabricante y dimensiones de los DIP, indicador de pin 1, altura de inserción y geometría de patillas.
3. Longitud y diámetro de resistencias; cuerpos, paso y altura de condensadores; polaridades de diodos y electrolíticos.
4. Diámetro y altura de potenciómetros, ejes, terminales doblados, recorrido angular y posición mecánica de referencia.
5. MIC1: cuerpo, ubicación, terminales y cables externos; puntos reales de alimentación.
6. Diámetro, color, trayectoria y altura de los cables y patillas visibles.
7. Vista superior perpendicular con escala, vistas laterales y macrofotografías de referencias, agujeros ocupados, bandas y marcas.
8. Registro de continuidad y verificación de conexiones ocultas con el circuito sin alimentación.

El paso nominal de 2,54 mm sugerido por la representación debe confirmarse sobre la placa; no convierte automáticamente todos los tamaños gráficos en dimensiones reales. El diámetro nominal de D3 y los valores de componentes no sustituyen sus medidas geométricas.

## Rendimiento y publicación

Reutilizar geometrías y materiales, reducir submallas y texturas innecesarias, emplear instancias cuando resulte apropiado y ajustar detalle y resolución en móviles. La geometría detallada de agujeros no necesita un objeto interactivo independiente por agujero. El raycasting debe conservar la identidad de cada pieza.

Cargar el módulo 3D bajo demanda, renderizar cuando cambien controles o cámara y detener el trabajo oculto. Todas las bibliotecas GLB, datos y decodificadores necesarios se servirán como recursos estáticos compatibles con `import.meta.env.BASE_URL`. Python y Blender pertenecen al proceso de preparación; GitHub Pages no ejecutará Python ni necesitará backend.

## Estrategia y criterios de aceptación

1. Normalizar y validar los datos conservando las fuentes originales y documentando las condiciones de rieles y procedencia.
2. Integrar el explorador 2D y el esquemático con paridad de funcionalidades, IDs, pasos y selección; añadir anotaciones fotográficas verificadas.
3. Recoger medidas, resolver la distribución física y crear la biblioteca paramétrica Blender/Python con pruebas de escala, ejes y anclajes.
4. Integrar React Three Fiber, selección, construcción por pasos, controles mecánicos y modelo eléctrico compartido. Verificar sincronización, teclado, movimiento reducido, móviles, recursos y errores de consola.

Las pruebas deben comprobar estructura de datos, conectividad derivada, pinouts, cortes de rieles, referencias compartidas, subunidades, pasos y conservación del estado entre vistas. No se dará por validado el montaje real por el aspecto de una animación.

La fase 1.1 solo refina la interfaz existente y documenta esta arquitectura. No implementa todavía el explorador, el simulador completo ni el modelo 3D; no modifica los JSON originales.
