import { useState } from 'react'
import { Box, Button, Paper, Typography } from '@mui/material'
import { calculate, type Operator } from './calculator'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [storedValue, setStoredValue] = useState<number | null>(null)
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(
    null,
  )
  const [waitingForOperand, setWaitingForOperand] = useState(false)
  const [error, setError] = useState('')

  function enterDigit(digit: string) {
    if (error || waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
      setError('')
      return
    }

    setDisplay(display === '0' ? digit : display + digit)
  }

  function enterDecimal() {
    if (error || waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
      setError('')
      return
    }

    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  function chooseOperator(operator: Operator) {
    if (error) return

    const currentValue = Number(display)

    if (selectedOperator && storedValue !== null && !waitingForOperand) {
      try {
        const result = calculate(storedValue, currentValue, selectedOperator)
        setDisplay(String(result))
        setStoredValue(result)
      } catch (caughtError) {
        showError(caughtError)
        return
      }
    } else {
      setStoredValue(currentValue)
    }

    setSelectedOperator(operator)
    setWaitingForOperand(true)
  }

  function showResult() {
    if (error || selectedOperator === null || storedValue === null) return

    try {
      const result = calculate(storedValue, Number(display), selectedOperator)
      setDisplay(String(result))
      setStoredValue(null)
      setSelectedOperator(null)
      setWaitingForOperand(true)
    } catch (caughtError) {
      showError(caughtError)
    }
  }

  function showError(caughtError: unknown) {
    setError(
      caughtError instanceof Error ? caughtError.message : 'Something went wrong',
    )
    setStoredValue(null)
    setSelectedOperator(null)
    setWaitingForOperand(true)
  }

  function clear() {
    setDisplay('0')
    setStoredValue(null)
    setSelectedOperator(null)
    setWaitingForOperand(false)
    setError('')
  }

  const keys = [
    { label: '7', action: () => enterDigit('7') },
    { label: '8', action: () => enterDigit('8') },
    { label: '9', action: () => enterDigit('9') },
    { label: '/', operator: '/', name: 'Divide' },
    { label: '4', action: () => enterDigit('4') },
    { label: '5', action: () => enterDigit('5') },
    { label: '6', action: () => enterDigit('6') },
    { label: '*', operator: '*', name: 'Multiply' },
    { label: '1', action: () => enterDigit('1') },
    { label: '2', action: () => enterDigit('2') },
    { label: '3', action: () => enterDigit('3') },
    { label: '-', operator: '-', name: 'Subtract' },
    { label: '0', action: () => enterDigit('0'), className: 'zero-key' },
    { label: '.', action: enterDecimal },
    { label: '+', operator: '+', name: 'Add' },
  ] as const

  return (
    <main className="page">
      <header className="page-header">
        <Typography component="h1" variant="h4">
          Calculator
        </Typography>
        <Typography component="p" variant="body2" color="text.secondary">
          A small React, TypeScript, and MUI learning project
        </Typography>
      </header>

      <Paper className="calculator" elevation={3}>
        <Typography
          className="display"
          component="output"
          aria-label="Calculator display"
          aria-live="polite"
        >
          {error ? 'Error' : display}
        </Typography>
        <Typography className="status" variant="body2" color="text.secondary">
          {error || (selectedOperator ? `Operation: ${selectedOperator}` : 'Ready')}
        </Typography>

        <Box className="keypad">
          {keys.map((key) => {
            const isOperator = 'operator' in key
            const operator = isOperator ? key.operator : null

            return (
              <Button
                key={key.label}
                type="button"
                variant="contained"
                className={[
                  'key',
                  isOperator ? 'operator-key' : '',
                  operator && selectedOperator === operator ? 'selected' : '',
                  'className' in key ? key.className : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={isOperator ? key.name : key.label}
                aria-pressed={operator ? selectedOperator === operator : undefined}
                onClick={
                  isOperator
                    ? () => chooseOperator(operator)
                    : key.action
                }
              >
                {key.label}
              </Button>
            )
          })}
          <Button
            type="button"
            variant="outlined"
            className="key clear-key"
            onClick={clear}
          >
            Clear
          </Button>
          <Button
            type="button"
            variant="contained"
            className="key equals-key"
            onClick={showResult}
          >
            =
          </Button>
        </Box>
      </Paper>

      <Typography className="hint" variant="body2" color="text.secondary">
        Choose a number, an operation, another number, then =.
      </Typography>
    </main>
  )
}

export default App
