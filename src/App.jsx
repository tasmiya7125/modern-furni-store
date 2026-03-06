import { Routes, Route } from "react-router-dom";

import Home from "./component/Home";


import HomeLayout from "./component/HomeLayout";
import Products from "./component/Products";
import ProductDetails from "./component/ProductDetails";
import Cart from "./component/Cart";
import Contact from "./component/Contact";
import About from "./component/About";
import Checkout from "./component/Checkout";
import Header from "./component/Header";
import Footer from "./component/Footer";

const PageLayout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

function App() {
  return (
    <Routes>
      {/* Scroll Website */}
      <Route path="/" element={<HomeLayout />} />

      {/* Separate Pages */}
      <Route path="/products" element={<PageLayout><Products /></PageLayout>} />
      <Route path="/product/:id" element={<PageLayout><ProductDetails /></PageLayout>} />
      <Route path="/cart" element={<PageLayout><Cart /></PageLayout>} />
      <Route path="/contact" element={<PageLayout><Contact /></PageLayout>} />
      <Route path="/about" element={<PageLayout><About /></PageLayout>} />
      <Route path="/checkout" element={<PageLayout><Checkout /></PageLayout>} />
    </Routes>
  );
}

export default App;

