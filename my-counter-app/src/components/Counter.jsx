import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((c) => c + 1)
  const decrement = () => setCount((c) => Math.max(0, c - 1))
  const reset = () => setCount(0)

  return (
    <div className="counter-wrapper">
      <span className="counter-display">{count}</span>
      <div className="counter-controls">
        <button type="button" className="counter" onClick={decrement}>
          −
        </button>
        <button type="button" className="counter reset" onClick={reset}>
          Reset
        </button>
        <button type="button" className="counter" onClick={increment}>
          +
        </button>
      </div>
    </div>
  )
}

export default Counter
