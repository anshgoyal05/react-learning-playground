import React from "react";
import { useState } from "react";

function App() {
  const [quotes, setQuotes] = useState("")
  const arr = ["Quotes 1", "Quotes 2", "Quotes 3", "Quotes 4"]
  function generateQuote() {
    const q = Math.floor(Math.random() * arr.length)
    setQuotes(arr[q])
  }
  return (
    <>
      <h1>Random Quote Generator</h1>
      <p>{quotes}</p>
      <button onClick={generateQuote}>Generate Quote</button>
    </>
  )
}
export default App;