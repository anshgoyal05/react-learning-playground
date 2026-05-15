import React from "react";
import Home from "./components/Home";
import Explore from "./components/Explore";
import Profile from "./components/Profile";
import { Link, Routes, Route } from "react-router-dom";
import Posts from "./components/Posts";
import Reels from "./components/Reels";

function App() {

  //This on reloading the page will reset the state to home
  //If we want to be on same page even after reloading this is not posible
  // const [page, setPage] = React.useState("home");
  // return (
  //   <div>
  //     <button onClick={() => setPage("home")}>Home</button>
  //     <button onClick={() => setPage("explore")}>Explore</button>
  //     <button onClick={() => setPage("profile")}>Profile</button>
  //     {page == "home" ? <Home /> : page === "explore" ? <Explore /> : <Profile />}
  //   </div>
  // );


  //This is the way to do it using react router
  //React Router DOM - it provide a link tag to navigate between pages
  //To install : npm install react-router-dom
  return (
    <div>
      <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {/* Link is used to change the url without reloading the page */}
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      {/* Routes is the block which will render the component based on the path */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile/:username" element={<Profile />}>
          {/* Nested routes does not work in profile component because we are not rendering the nested routes in profile component */}
          <Route path="/profile/:username/posts" element={<Posts />} />
          <Route path="/profile/:username/reels" element={<Reels />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App;



