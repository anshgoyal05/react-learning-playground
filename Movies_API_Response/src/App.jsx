// import React from "react";
// import { useState } from "react";

// function App() {
//   // Re-Rendering is happening when ever there is a change in state variable.

//   const [count, setCount] = useState(0);   //State variable 
//   function increment() {
//     setCount(count + 1);
//   }
//   return (
//     <div>
//       <p>{count}</p>
//       <button onClick={increment}>+</button>
//     </div>
//   )
// }
// export default App;


//---------------------------------------------------------------------------------------------------------------------------


//Rendaring API Response in React

import React from "react";
import { useState, useEffect } from "react";

function App() {
  //First face is known as "Mounting" phase 

  const [movies, setMovies] = useState([]);
  const [refreash, setRefreash] = useState(0);

  // useEffect can't stop rerendering it can only control when to run the code inside it.
  useEffect(() => {
    fetch("https://feecq.github.io/api/movies.json")
      .then((response) => response.json())
      .then((data) => {
        setMovies(data);
        console.log(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [refreash]);  //Dependency array is empty because we want to fetch data only once when the component mounts.

  return (
    <>
      <h1 style={{ with: "100%" }}>Movies List</h1>
      <button onClick={() => setRefreash(refreash + 1)}>Refreash</button>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
      }}>

        {movies.map((movie) => (
          <div key={movie.id} style={{
            height: "350px",
            width: "250px",
            border: "1px solid black",
            margin: "10px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "10px"
          }}>

            <img
              src={movie.image}
              alt={movie.movie}
              style={{ height: "200px", width: "100%", objectFit: "cover" }}
            />

            <h3>{movie.movie}</h3>
            <p>⭐ {movie.rating}</p>

            <a href={movie.imdb_url} target="_blank">
              View on IMDB
            </a>

          </div>
        ))}
      </div >
    </>
  )
}
export default App;