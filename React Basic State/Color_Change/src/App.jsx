import React from 'react'
import { useState } from 'react';

function App() {
  const [bgColor, setColor] = useState("rgb")
  function changeColor() {
    const r = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    setColor(`rgb(${r},${g},${b})`)
  }
  return (
    <>
      <div style={{
        backgroundColor: bgColor,
        height: '50vh'
      }}>
      </div>
      <button onClick={changeColor}>Change BackGround Color</button>
    </>
  )
}

export default App
