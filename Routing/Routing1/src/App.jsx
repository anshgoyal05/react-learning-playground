import React from "react";
import Home from './container/Home.jsx'
import Clothing from './container/Clothing.jsx'
import Electronics from './container/Electronics.jsx'
import Furniture from './container/Furniture.jsx'
import { Link, Routes, Route } from "react-router-dom"

function App() {
  return (
    <div>
      <h1>Products Page</h1>

      <nav>
        <Link to="/products">Home</Link> |{" "}
        <Link to="/products/electronics">Electronics</Link> |{" "}
        <Link to="/products/clothing">Clothing</Link> |{" "}
        <Link to="/products/furniture">Furniture</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Home />} />
        <Route path="/products/electronics" element={<Electronics />} />
        <Route path="/products/clothing" element={<Clothing />} />
        <Route path="/products/furniture" element={<Furniture />} />
      </Routes>
    </div>
  )
}

export default App;