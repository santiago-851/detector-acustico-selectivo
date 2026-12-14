/**
 * Modelo ideal del diseño, secciones 5 y 6 (páginas 7–8).
 * Operacional ideal, régimen lineal y C3 = C4. No es una simulación SPICE.
 * Resistencias en ohmios, capacitancia en faradios y frecuencia en hercios.
 */
export const FILTER_COMPONENTS = Object.freeze({
  r5Ohms: 33_000,
  r6Ohms: 1_000,
  r7Ohms: 62_000,
  capacitanceFarads: 10e-9,
})

const { r5Ohms, r6Ohms, r7Ohms, capacitanceFarads } = FILTER_COMPONENTS
const angularFrequency = Math.sqrt(
  (1 / r5Ohms + 1 / r6Ohms) / (r7Ohms * capacitanceFarads ** 2),
)
const centerHz = angularFrequency / (2 * Math.PI)
const qualityFactor = (angularFrequency * r7Ohms * capacitanceFarads) / 2
const bandwidthHz = centerHz / qualityFactor
const halfBandwidthHz = bandwidthHz / 2
const cutCenterHz = Math.hypot(centerHz, halfBandwidthHz)

export const FILTER = Object.freeze({
  centerHz,
  qualityFactor,
  bandwidthHz,
  lowerHz: cutCenterHz - halfBandwidthHz,
  upperHz: cutCenterHz + halfBandwidthHz,
  peakGain: r7Ohms / (2 * r5Ohms),
})

function positiveFrequency(frequencyHz: number): void {
  if (!Number.isFinite(frequencyHz) || frequencyHz <= 0) {
    throw new RangeError('La frecuencia debe ser finita y mayor que cero, en Hz.')
  }
}

/** Módulo de H(j2πf), en V/V. Conserva los valores sin redondear. */
export function filterMagnitude(frequencyHz: number): number {
  positiveFrequency(frequencyHz)
  const ratio = frequencyHz / FILTER.centerHz
  return FILTER.peakGain / Math.hypot(1, FILTER.qualityFactor * (ratio - 1 / ratio))
}

/** Ganancia absoluta: los cortes están a −3,0103 dB respecto al máximo. */
export function filterDecibels(frequencyHz: number): number {
  return 20 * Math.log10(filterMagnitude(frequencyHz))
}

export function periodSeconds(frequencyHz: number): number {
  positiveFrequency(frequencyHz)
  return 1 / frequencyHz
}

/** Aproximación constante para el aire; no representa una velocidad medida. */
export const SOUND_SPEED_METERS_PER_SECOND = 343

/** Frecuencia angular en rad/s, con frecuencia de entrada en Hz. */
export function angularFrequencyRadiansPerSecond(frequencyHz: number): number {
  positiveFrequency(frequencyHz)
  return 2 * Math.PI * frequencyHz
}

/** Longitud de onda en m: λ = v/f; velocidad en m/s. */
export function wavelengthMeters(
  frequencyHz: number,
  speedMetersPerSecond = SOUND_SPEED_METERS_PER_SECOND,
): number {
  positiveFrequency(frequencyHz)
  if (!Number.isFinite(speedMetersPerSecond) || speedMetersPerSecond <= 0) {
    throw new RangeError('La velocidad de propagación debe ser finita y positiva, en m/s.')
  }
  return speedMetersPerSecond / frequencyHz
}

export function radiansFromDegrees(degrees: number): number {
  if (!Number.isFinite(degrees)) throw new RangeError('El ángulo debe ser finito, en grados.')
  return degrees * Math.PI / 180
}

/** Presión acústica instantánea en Pa; amplitud pico en Pa y fase en radianes. */
export function acousticPressure(
  timeSeconds: number,
  frequencyHz: number,
  peakPascals = 1,
  phaseRadians = 0,
): number {
  positiveFrequency(frequencyHz)
  if (![timeSeconds, peakPascals, phaseRadians].every(Number.isFinite) || peakPascals < 0) {
    throw new RangeError('El tiempo, la amplitud y la fase deben ser finitos; P₀ ≥ 0 Pa.')
  }
  return peakPascals * Math.sin(2 * Math.PI * frequencyHz * timeSeconds + phaseRadians)
}

/** Muestreo uniforme en log(f) para representar la curva, sin procesar audio. */
export function logarithmicFrequencies(minHz: number, maxHz: number, count: number): number[] {
  positiveFrequency(minHz)
  positiveFrequency(maxHz)
  if (maxHz <= minHz || !Number.isInteger(count) || count < 2) {
    throw new RangeError('Se requiere f máxima > f mínima y al menos dos muestras.')
  }
  return Array.from({ length: count }, (_, i) => minHz * (maxHz / minHz) ** (i / (count - 1)))
}
