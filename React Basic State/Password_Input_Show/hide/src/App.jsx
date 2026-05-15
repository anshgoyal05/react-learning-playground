import { useState } from 'react'
import React from 'react'

function App() {
  const [buttonText, setButtonText] = useState("Show")
  const [passwordText, setPasswordText] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  function buttonHandler() {
    setShowPassword(!showPassword)
    setButtonText(showPassword ? "Show" : "Hide")
  }

  function inputText(event) {
    setPasswordText(event.target.value)
  }

  return (
    <>
      <h1>Password Field</h1>

      <input
        type={showPassword ? "text" : "password"}
        value={passwordText}
        onChange={inputText}
      />

      <button onClick={buttonHandler}>
        {buttonText}
      </button>
    </>
  )
}

export default App

