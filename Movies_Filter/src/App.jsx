import React from "react";
import { useState, useEffect } from "react";

function App() {
  //First face is known as "Mounting" phase 

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [ratingFilter, setRatingFilter] = useState("");

  function dropdownHandler(event) {
    setRatingFilter(event.target.value);
  }
  useEffect(() => {
    let newArr = movies.filter((i) => {
      if (ratingFilter === "greater than 9") {
        return i.rating > 9;
      } else if (ratingFilter === "greater than 8") {
        return i.rating > 8;
      } else if (ratingFilter === "greater than 7") {
        return i.rating > 7;
      }
      return true; // Return all movies if no filter is selected
    });
    setFilteredMovies(newArr);
  }, [ratingFilter, movies]);

  //Update search query
  //Event store for input field
  //event.target is the input field access
  //event.target.value is the value of the input field 
  function inputHandler(event) {
    setSearch(event.target.value);
    //setMovies(newArr);
  }

  //Of Search query
  useEffect(() => {
    //Filtering movies based on search query
    let newArr = movies.filter((i) => {
      if (i.movie.includes(search)) {
        return true;
      }
      return false;
    });
    setFilteredMovies(newArr);
  }, [search, movies]);
  //Dependency array is search and movies because we want to filter movies whenever search query or movies data changes on fetch.

  // useEffect can't stop rerendering it can only control when to run the code inside it.
  //Fetching data from API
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
  }, []);  //Dependency array is empty because we want to fetch data only once when the component mounts.

  return (
    <>
      <input type="text" placeholder="Search movies..." onChange={inputHandler}></input>
      <select onChange={dropdownHandler}>
        <option value="" >All</option>
        <option value="greater than 9">Greater than 9</option>
        <option value="greater than 8">Greater than 8</option>
        <option value="greater than 7">Greater than 7</option>
      </select>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
      }}>

        {filteredMovies.map((movie) => (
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