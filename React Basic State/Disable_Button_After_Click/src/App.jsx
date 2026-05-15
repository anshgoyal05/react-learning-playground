import React from 'react'
import { useState } from 'react'

function App() {
  const [isDisabled, setIsDisabled] = useState(false)

  function disableButton() {
    setIsDisabled(true)
  }
  return (
    <div>
      <button onClick={disableButton} disabled={isDisabled}>
        Click me to disable
      </button>
    </div>
  )
}

export default App
