import assert from 'node:assert/strict'
import test from 'node:test'
import {
  FILTER, FILTER_COMPONENTS, acousticPressure, filterDecibels,
  filterMagnitude, logarithmicFrequencies, periodSeconds,
} from '../src/model/detector.ts'

function near(actual, expected, tolerance) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} no coincide con ${expected} ± ${tolerance}`)
}

test('Los componentes comerciales reproducen los parámetros del documento, p. 7', () => {
  near(FILTER.centerHz, 2051.67, 0.005)
  near(FILTER.lowerHz, 1810.96, 0.005)
  near(FILTER.upperHz, 2324.36, 0.005)
  near(FILTER.bandwidthHz, 513.40, 0.005)
  near(FILTER.qualityFactor, 3.996, 0.0005)
  near(FILTER.peakGain, 0.9394, 0.00005)
})

test('Los cortes son de media potencia relativa al máximo, no a 0 dB', () => {
  for (const frequency of [FILTER.lowerHz, FILTER.upperHz]) {
    near(filterMagnitude(frequency), FILTER.peakGain / Math.sqrt(2), 1e-12)
    near(filterDecibels(frequency) - filterDecibels(FILTER.centerHz), -10 * Math.log10(2), 1e-10)
  }
  near(FILTER.upperHz - FILTER.lowerHz, FILTER.bandwidthHz, 1e-10)
  near(Math.sqrt(FILTER.lowerHz * FILTER.upperHz), FILTER.centerHz, 1e-10)
})

test('El módulo coincide con H(s) calculada directamente desde R5–R7 y C', () => {
  const { r5Ohms: r5, r6Ohms: r6, r7Ohms: r7, capacitanceFarads: c } = FILTER_COMPONENTS
  for (const frequency of [100, 500, 1000, 1810.96, FILTER.centerHz, 2324.36, 5000, 20000]) {
    const omega = 2 * Math.PI * frequency
    const numerator = omega / (r5 * c)
    const realDenominator = -(omega ** 2) + (1 / r5 + 1 / r6) / (r7 * c ** 2)
    const imaginaryDenominator = 2 * omega / (r7 * c)
    near(filterMagnitude(frequency), numerator / Math.hypot(realDenominator, imaginaryDenominator), 1e-12)
  }
})

test('La curva reproduce la tabla teórica de la página 8', () => {
  for (const [hz, db] of [[250, -30.73], [500, -24.33], [1000, -16.57], [2000, -0.72], [3000, -10.83], [5000, -18.78]]) {
    near(filterDecibels(hz), db, 0.015)
  }
})

test('La respuesta tiene su máximo en f₀ y simetría en escala logarítmica', () => {
  near(filterMagnitude(FILTER.centerHz), FILTER.peakGain, 1e-14)
  for (const ratio of [0.05, 0.2, 0.5, 0.9, 1, 2, 5, 10]) {
    assert.ok(filterMagnitude(FILTER.centerHz * ratio) <= FILTER.peakGain)
    near(filterMagnitude(FILTER.centerHz * ratio), filterMagnitude(FILTER.centerHz / ratio), 1e-12)
  }
})

test('La presión conserva unidades, fase y período para todas las frecuencias del control', () => {
  for (const frequency of [250, 500, 1000, 2050, 2500]) {
    const period = periodSeconds(frequency)
    near(period * frequency, 1, 1e-14)
    near(acousticPressure(period / 4, frequency, 2), 2, 1e-12)
    near(acousticPressure(period, frequency), 0, 1e-12)
    near(acousticPressure(0, frequency, 1, Math.PI / 2), 1, 1e-12)
    near(acousticPressure(0.00013 + period, frequency), acousticPressure(0.00013, frequency), 1e-12)
  }
})

test('El muestreo es logarítmico y conserva los extremos', () => {
  const frequencies = logarithmicFrequencies(100, 20000, 501)
  near(frequencies[0], 100, 1e-12)
  near(frequencies.at(-1), 20000, 1e-8)
  near(frequencies[100] / frequencies[99], frequencies[400] / frequencies[399], 1e-12)
})

test('Se rechazan frecuencias y parámetros fuera del dominio físico', () => {
  for (const bad of [0, -1, NaN, Infinity]) {
    assert.throws(() => periodSeconds(bad), RangeError)
    assert.throws(() => filterMagnitude(bad), RangeError)
    assert.throws(() => acousticPressure(0, bad), RangeError)
  }
  assert.throws(() => acousticPressure(0, 1000, -1), RangeError)
  assert.throws(() => acousticPressure(Infinity, 1000), RangeError)
  assert.throws(() => logarithmicFrequencies(1000, 100, 10), RangeError)
  assert.throws(() => logarithmicFrequencies(100, 1000, 1), RangeError)
})
