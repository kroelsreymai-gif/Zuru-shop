import ProductCard from "./ProductCard";

const products = [

    {
        id: 1,
        name: "ZURU Air",
        price: 15,
        image: "/images/h1.png"
    },

    {
        id: 2,
        name: "ZURU Hoodie",
        price: 18,
        image: "/images/p2.png"
    },

    {
        id: 3,
        name: "ZURU Jacket",
        price: 20,
        image: "/images/p3.png"
    },

    {
        id: 4,
        name: "ZURU Pants",
        price: 15,
        image: "/images/p4.png"
    }

];

function ProductGrid({ cartItems, setCartItems }) {

    return (

        <div className="product-grid">

            {products.map((product) => (

                <ProductCard
                    key={product.id}
                    product={product}
                    cartItems={cartItems}
                    setCartItems={setCartItems}
                />

            ))}

        </div>

    )

}


export default ProductGrid;