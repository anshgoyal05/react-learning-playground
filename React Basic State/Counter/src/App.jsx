import React from "react";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  function increase() {
    if (count < 10) {
      setCount(count + 1);
    }
  }
  function decrease() {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  );
}
export default App;