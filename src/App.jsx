import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import ProductDetail from "./pages/ProductDetail";
import Footer from "./components/Footer";
import ProductsPage from "./pages/ProductsPage";
import About from "./pages/About";


function App() {
  return (
    <BrowserRouter>
      
      {/* Navbar will show on all pages */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/about" element={<About />} />

      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
