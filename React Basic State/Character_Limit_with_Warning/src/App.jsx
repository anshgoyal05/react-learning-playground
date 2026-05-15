import React from "react";
import { useState } from "react";

function App() {
  const maxlength = 20
  const [text, setText] = useState("")
  const [remain, setRemain] = useState(20)
  const [Alert, setAlert] = useState("")


  function inputhandler(event) {
    const value = event.target.value

    if (value.length <= maxlength) {
      setRemain(maxlength - value.length)
      setText(value)
      if (value.length < maxlength) {
        setAlert("")
      }
      else {
        setAlert("Limit reached!")
      }
    }
  }
  return (
    <div>
      <h2>Character Limit with Warning</h2>
      <input
        value={text}
        onChange={inputhandler}
      ></input>
      <p>Remaining: {remain}
        <br>
        </br>
        {Alert}
      </p>
    </div>
  )
}
export default App;