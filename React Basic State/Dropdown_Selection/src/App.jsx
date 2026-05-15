import React from "react";
import { useState } from "react";

function App() {
  const [optionSelected, setOption] = useState("Default")
  function changeHandler(event) {
    setOption(event.target.value)
  }
  return (
    <>
      <h2>Select Technology :</h2>
      <select onChange={changeHandler}>
        <option value="Default">Default</option>
        <option value="CSS">CSS</option>
        <option value="HTML">HTML</option>
        <option value="JavaScript">JavaScript</option>
        <option value="React">React</option>
      </select>
      <p>YOU Seleccted: {optionSelected}</p>
    </>
  )
}
export default App; 