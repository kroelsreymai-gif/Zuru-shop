import Navbar from "../components/layout/Navbar"
import Hero from "../components/layout/Hero"
import Footer from "../components/layout/Footer"
import ProductGrid from "../components/product/ProductGrid"

function Home() {

    return (
        <>
            <Navbar />
            <Hero />
            <ProductGrid />
            <Footer />
        </>
    )

}

export default Home