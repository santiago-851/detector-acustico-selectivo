import assert from 'node:assert/strict'
import test from 'node:test'
import { acousticPressure, angularFrequencyRadiansPerSecond, periodSeconds, radiansFromDegrees, wavelengthMeters } from '../src/model/detector.ts'
import { frequencyInputValue, parseFrequencyHz } from '../src/lib/frequencyInput.ts'

const near = (a,b,tolerance=1e-11) => assert.ok(Math.abs(a-b)<=tolerance, `${a} ≠ ${b}`)

test('ω = 2πf conserva rad/s y satisface ωT = 2π', () => {
  for (const hz of [250,500,1000,2051.67,2500]) {
    near(angularFrequencyRadiansPerSecond(hz),2*Math.PI*hz)
    near(angularFrequencyRadiansPerSecond(hz)*periodSeconds(hz),2*Math.PI)
  }
})

test('λ = v/f usa 343 m/s por defecto y conserva dimensiones', () => {
  near(wavelengthMeters(1000),0.343)
  near(wavelengthMeters(500),0.686)
  near(wavelengthMeters(2500),0.1372)
  near(wavelengthMeters(1000,340),0.340)
  near(wavelengthMeters(1000)*1000,343)
})

test('La fase en grados se convierte a radianes y desplaza la presión', () => {
  near(radiansFromDegrees(90),Math.PI/2)
  near(radiansFromDegrees(180),Math.PI)
  near(radiansFromDegrees(360),2*Math.PI)
  near(radiansFromDegrees(-90),-Math.PI/2)
  near(acousticPressure(0,1000,1.5,radiansFromDegrees(90)),1.5)
  near(acousticPressure(0,1000,1.5,radiansFromDegrees(270)),-1.5)
  near(acousticPressure(0.00017,1000,1,radiansFromDegrees(360)),acousticPressure(0.00017,1000,1,0))
})

test('Amplitud y fase cambian la presión sin cambiar periodo ni velocidad', () => {
  const t=0.00025
  near(acousticPressure(t,1000,2),2*acousticPressure(t,1000,1))
  near(acousticPressure(t,1000,0,radiansFromDegrees(45)),0)
  near(acousticPressure(t+periodSeconds(1000),1000,1.5,radiansFromDegrees(45)),acousticPressure(t,1000,1.5,radiansFromDegrees(45)))
})

test('Los nuevos cálculos rechazan valores no físicos o no finitos', () => {
  for (const value of [0,-1,NaN,Infinity]) {
    assert.throws(()=>angularFrequencyRadiansPerSecond(value),RangeError)
    assert.throws(()=>wavelengthMeters(value),RangeError)
    assert.throws(()=>wavelengthMeters(1000,value),RangeError)
  }
  for (const value of [NaN,Infinity,-Infinity]) assert.throws(()=>radiansFromDegrees(value),RangeError)
})

test('La entrada de frecuencia acepta coma decimal sin confundir miles', () => {
  for (const [text,expected] of [['2051,67',2051.67],['2750,125',2750.125],['2051.67',2051.67],[' 500 ',500],['100',100],['20000',20000]]) assert.equal(parseFrequencyHz(text),expected)
  for (const text of ['', '0', '-100', '99,9', '20000,01', '2.051,67', '1 000', '1000 Hz', '1e3', 'NaN', 'Infinity', '1,2,3']) assert.equal(parseFrequencyHz(text),null)
})

test('La edición conserva la precisión interna mediante una conversión reversible', () => {
  for (const hz of [2051.67123456789,1810.96123456789,2750.125]) {
    const formatted=frequencyInputValue(hz)
    assert.ok(formatted.includes(','))
    assert.ok(!formatted.includes('.'))
    assert.equal(parseFrequencyHz(formatted),hz)
  }
})
