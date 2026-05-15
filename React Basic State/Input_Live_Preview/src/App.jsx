import React, { useState } from 'react';

function App() {
  const [inputValue, setInputValue] = useState('');

  function handleInputChange(event) {
    setInputValue(event.target.value);
  }
  return (<div>
    <h1>Live Preview</h1>
    <input type="text" value={inputValue} onChange={handleInputChange} />
    <p>Preview: {inputValue}</p>
  </div>
  );

}
export default App;