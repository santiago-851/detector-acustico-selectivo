/** Acepta coma decimal o un punto pegado desde otra aplicación, sin separadores de miles. */
export function parseFrequencyHz(value: string, minHz = 100, maxHz = 20000): number | null {
  const trimmed = value.trim()
  if (!/^(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(trimmed)) return null
  const parsed = Number(trimmed.replace(',', '.'))
  return Number.isFinite(parsed) && parsed >= minHz && parsed <= maxHz ? parsed : null
}

/** Conserva todos los dígitos del número representable al editar la frecuencia. */
export function frequencyInputValue(frequencyHz: number): string {
  return String(frequencyHz).replace('.', ',')
}
