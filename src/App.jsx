import { useState } from "react";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";
import ProductGrid from "./components/product/ProductGrid";
import Cart from "./components/cart/Cart";
import Footer from "./components/layout/Footer";

function App() {

  const [openCart, setOpenCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  return (
    <div>

      <Navbar
        setOpenCart={setOpenCart}
        cartItems={cartItems}
      />

      <Hero />

      <ProductGrid
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      {openCart && (
        <Cart
          cartItems={cartItems}
          setCartItems={setCartItems}
          setOpenCart={setOpenCart}
        />
      )}

      <Footer />

    </div>
  );
}

export default App;