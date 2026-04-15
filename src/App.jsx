import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home";
import About from "./Components/About";
import Products from "./Components/Products";
import ProductDetails from "./Components/ProductDetails";
import NotFound from "./NotFound";

function App() {
  return (
    <div style={{ listStyle: "none" }}>
      <ul>
        <li>
          <Link to="/Home" style={{ textDecoration: "none" }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/products" style={{ textDecoration: "none" }}>
            Products
          </Link>
        </li>
        <li>
          <Link to="/About" style={{ textDecoration: "none" }}>
            About
          </Link>
        </li>
      </ul>
      <Routes>
        <Route path = "/">
        <Route index element={<Home />} />
        <Route path="/About" element={<About/>} />
        <Route path="/products" element={<Products />} >
          <Route Path="/:id" element={<ProductDetails/>} />
        </Route>

        <Route path ="*" element ={<NotFound/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
