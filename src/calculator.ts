export type Operator = '+' | '-' | '*' | '/'

export function calculate(
  left: number,
  right: number,
  operator: Operator,
): number {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new RangeError('Enter a valid number')
  }

  if (operator === '/' && right === 0) {
    throw new RangeError('Cannot divide by zero')
  }

  let result: number

  switch (operator) {
    case '+':
      result = left + right
      break
    case '-':
      result = left - right
      break
    case '*':
      result = left * right
      break
    case '/':
      result = left / right
      break
  }

  if (!Number.isFinite(result)) {
    throw new RangeError('Result is outside the supported range')
  }

  // Hides common binary floating-point artifacts, such as 0.1 + 0.2.
  return Number(result.toPrecision(12))
}
