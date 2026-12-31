import { describe, expect, it } from 'vitest'
import { calculate } from './calculator'

describe('calculate', () => {
  it.each([
    [7, 3, '+', 10],
    [7, 3, '-', 4],
    [7, 3, '*', 21],
    [7, 2, '/', 3.5],
  ] as const)('%i %s %i returns %i', (left, right, operator, expected) => {
    expect(calculate(left, right, operator)).toBe(expected)
  })

  it('rounds common floating-point artifacts for display', () => {
    expect(calculate(0.1, 0.2, '+')).toBe(0.3)
  })

  it('rejects division by zero', () => {
    expect(() => calculate(10, 0, '/')).toThrow('Cannot divide by zero')
  })

  it('rejects non-finite input and results', () => {
    expect(() => calculate(Number.NaN, 1, '+')).toThrow('Enter a valid number')
    expect(() => calculate(Number.MAX_VALUE, 2, '*')).toThrow(
      'Result is outside the supported range',
    )
  })
})
