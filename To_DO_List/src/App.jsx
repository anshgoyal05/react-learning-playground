import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);


  function inputHandler(event) {
    setInput(event.target.value);
  }
  function addHandler() {
    setTasks([...tasks, input]);
    setInput("");
  }

  return (
    <>
      <div>
        {/*Controlled component is the one where the value of the input field is controlled by React state.*/}
        <input type="text" placeholder="Add a task" onChange={inputHandler} value={input} />
        <button onClick={addHandler}>Add</button>
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      </div>
    </>
  )
}
export default App;