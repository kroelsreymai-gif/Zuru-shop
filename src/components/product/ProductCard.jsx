import "../../styles/product.css";

function ProductCard({ product, cartItems, setCartItems }) {

    const addToCart = () => {

        const exist = cartItems.find(item => item.id === product.id);

        if (exist) {

            setCartItems(
                cartItems.map(item =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            );

        } else {

            setCartItems([
                ...cartItems,
                { ...product, qty: 1 }
            ]);

        }

    };

    return (

        <div className="product-card">

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>${product.price}</p>

            <button onClick={addToCart}>
                Add to Cart
            </button>

        </div>

    );

}

export default ProductCard;