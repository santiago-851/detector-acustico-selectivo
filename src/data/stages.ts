export interface CircuitStage {
  id: string
  name: string
  shortName: string
  color: 'cyan' | 'green' | 'yellow' | 'red'
  function: string
  components: string
  input: string
  output: string
  testPoint: string
  sourcePage: number
}

/** Identificadores y nodos del diseño y del plano; no asigna TP nuevos al montaje. */
export const CIRCUIT_STAGES: readonly CircuitStage[] = [
  {
    id: 'captacion', name: 'Captación acústica', shortName: 'Captación', color: 'cyan',
    function: 'La presión sonora desplaza la membrana del electret. Su JFET interno convierte esa variación en una señal eléctrica que necesita polarización.',
    components: 'MIC1 · electret; R0, R1 y C0 · polarización y desacoplo',
    input: 'Variación de presión acústica, p(t)', output: 'Pequeña señal de tensión con polarización continua',
    testPoint: 'Nodo M · terminal positivo de MIC1', sourcePage: 6,
  },
  {
    id: 'preamplificacion', name: 'Preamplificación ajustable', shortName: 'Preamplificación', color: 'cyan',
    function: 'Amplifica la señal del micrófono. P1 ajusta la sensibilidad; C1 elimina la polarización continua y C2 limita la ganancia en continua.',
    components: 'U1A · TL074CN; P1 · 100 kΩ; R2–R4; C1 y C2',
    input: 'Señal de MIC1 acoplada por C1', output: 'Señal amplificada; ganancia aproximada de 11 a 56,5 a 2 kHz',
    testPoint: 'TP1 · U1A, pin 1', sourcePage: 6,
  },
  {
    id: 'filtro', name: 'Filtro activo pasabanda MFB', shortName: 'Filtro MFB', color: 'green',
    function: 'La realimentación múltiple selecciona una banda próxima a 2,052 kHz y atenúa frecuencias inferiores y superiores. En el centro, la señal se invierte.',
    components: 'U1B · TL074CN; R5 · 33 kΩ; R6 · 1 kΩ; R7 · 62 kΩ; C3 = C4 · 10 nF',
    input: 'TP1 · señal preamplificada', output: 'Señal filtrada; ganancia máxima ideal de 0,9394 V/V',
    testPoint: 'TP2 · U1B, pin 7', sourcePage: 7,
  },
  {
    id: 'rectificacion', name: 'Rectificación de precisión', shortName: 'Rectificación', color: 'yellow',
    function: 'El rectificador inversor de media onda produce pulsos positivos a partir del semiciclo negativo de TP2. La realimentación reduce el efecto de la caída de los diodos.',
    components: 'U1C · TL074CN; D1 y D2 · 1N4148; R8 = R9 · 10 kΩ',
    input: 'TP2 · señal alterna filtrada', output: 'TP3 ≈ máx(0, −TP2), en el modelo ideal',
    testPoint: 'TP3 · cátodo de D1', sourcePage: 9,
  },
  {
    id: 'seguidor', name: 'Seguidor de tensión', shortName: 'Seguidor', color: 'yellow',
    function: 'Aísla el rectificador de la red RC para evitar que su carga altere la señal. La realimentación directa mantiene ganancia de tensión unitaria.',
    components: 'U1D · TL074CN; pin 13 unido al pin 14',
    input: 'TP3 · media onda positiva', output: 'Réplica de TP3 con menor impedancia de salida',
    testPoint: 'TP4 · U1D, pin 14', sourcePage: 9,
  },
  {
    id: 'envolvente', name: 'Detector de valor medio rectificado', shortName: 'Envolvente', color: 'yellow',
    function: 'La red RC promedia los pulsos para obtener una tensión lenta. No mide el pico ni el valor RMS. La constante de tiempo nominal es aproximadamente 99 ms.',
    components: 'R10 · 10 kΩ; R11 · 1 MΩ; C5 · 10 µF',
    input: 'TP4 · señal rectificada', output: 'ENV ≈ 0,9901 A/π + 0,0891 V, con A en V pico',
    testPoint: 'TP5 / ENV · entrada U2A, pin 2', sourcePage: 10,
  },
  {
    id: 'comparador', name: 'Comparador con histéresis', shortName: 'Comparación', color: 'yellow',
    function: 'Compara ENV con una referencia ajustable. La realimentación positiva establece umbrales distintos para encender y apagar, reduciendo el parpadeo cerca de la referencia.',
    components: 'U2A · LM393P; P2 · 10 kΩ; R12–R15',
    input: 'ENV y referencia ajustable en REF', output: 'OUT bajo al superar el umbral alto; salida de colector abierto',
    testPoint: 'Nodo OUT · U2A, pin 1', sourcePage: 11,
  },
  {
    id: 'transistor', name: 'Transistor de salida', shortName: 'Conmutación', color: 'red',
    function: 'El PNP suministra corriente al indicador cuando el comparador lleva OUT a nivel bajo. R16 limita la corriente de base y R17 favorece el apagado.',
    components: 'Q1 · 2N3906; R16 · 10 kΩ; R17 · 100 kΩ',
    input: 'OUT · decisión del comparador', output: 'Corriente de colector hacia R18 y D3',
    testPoint: 'Nodo COL · colector de Q1', sourcePage: 11,
  },
  {
    id: 'indicador', name: 'Indicador luminoso', shortName: 'Indicador LED', color: 'red',
    function: 'Convierte la decisión electrónica en una alerta visual. La activación depende de la amplitud, la ganancia, la respuesta del filtro, el umbral y el estado de histéresis.',
    components: 'D3 · LED rojo; R18 · 1 kΩ',
    input: 'Corriente procedente de Q1', output: 'Emisión de luz; corriente de diseño aproximada de 6,8 mA',
    testPoint: 'Nodo LED A · ánodo de D3; referencia GND', sourcePage: 11,
  },
]
