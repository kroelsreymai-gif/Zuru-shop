import { useState } from "react";
import "../../styles/navbar.css";
import Cart from "../cart/Cart";

function Navbar({ cartItems, setCartItems }) {
    const [openCart, setOpenCart] = useState(false);

    return (
        <>
            <nav className="navbar">
                <h2 className="logo">ZURU</h2>

                <ul className="nav-links">
                    <li>Home</li>
                    <li>Shop</li>
                    <li>Men</li>
                    <li>Women</li>
                </ul>

                <div className="cart" onClick={() => setOpenCart(true)}>
                    🛒
                    <span className="cart-count">{cartItems.length}</span>
                </div>
            </nav>

            {openCart && (
                <Cart
                    cartItems={cartItems}
                    setCartItems={setCartItems}
                    setOpenCart={setOpenCart}
                />
            )}
        </>
    );
}

export default Navbar;