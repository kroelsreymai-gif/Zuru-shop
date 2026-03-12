import "../../styles/cart.css";

function Cart({ cartItems, setCartItems, setOpenCart }) {

    const increaseQty = (id) => {
        setCartItems(
            cartItems.map((item) =>
                item.id === id
                    ? { ...item, qty: item.qty + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCartItems(
            cartItems.map((item) =>
                item.id === id && item.qty > 1
                    ? { ...item, qty: item.qty - 1 }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems(
            cartItems.filter((item) => item.id !== id)
        );
    };

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.qty,
        0
    );

    return (

        <div className="cart-overlay">

            <div className="cart-modal">

                <button
                    className="close"
                    onClick={() => setOpenCart(false)}
                >
                    ✕
                </button>

                <h2>Your Cart</h2>

                {cartItems.length === 0 ? (
                    <p>Cart is empty</p>
                ) : (
                    cartItems.map((item) => (

                        <div key={item.id} className="cart-item">

                            <img src={item.image} alt={item.name} />

                            <div className="cart-info">

                                <h4>{item.name}</h4>

                                <p>${item.price}</p>

                                <div className="qty">

                                    <button onClick={() => decreaseQty(item.id)}>
                                        -
                                    </button>

                                    <span>{item.qty}</span>

                                    <button onClick={() => increaseQty(item.id)}>
                                        +
                                    </button>

                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeItem(item.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))
                )}

                <hr />

                <h3 className="subtotal">
                    Subtotal: ${subtotal}
                </h3>

                <button className="order-btn">
                    Order Now
                </button>

            </div>

        </div>

    );
}

export default Cart;