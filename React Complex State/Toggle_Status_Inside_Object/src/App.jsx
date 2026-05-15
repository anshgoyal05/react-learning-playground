import React, { useState } from "react";

function App() {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>
      <h2>{isOn ? "ON" : "OFF"}</h2>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default App;