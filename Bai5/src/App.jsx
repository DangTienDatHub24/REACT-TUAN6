import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import Checkout from "./components/Checkout";

function App() {
  return (
    <BrowserRouter>
      {/* MENU */}
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/products/1">Product 1</Link> |{" "}
        <Link to="/products/2">Product 2</Link> |{" "}
        <Link to="/checkout">Checkout</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Trang Home</h2>} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;