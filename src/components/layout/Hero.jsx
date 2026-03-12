import "../../styles/hero.css"

function Hero() {

    return (

        <section className="hero">

            <div className="hero-left">

                <p className="tag">NEW STYLE</p>

                <h1>ZURU <span>AIR</span></h1>

                <p className="desc">
                    Future Sneakers Collection
                </p>

                <h3>$520</h3>

                <button className="hero-btn">
                    Add to Cart
                </button>

            </div>


            <div className="hero-right">

                <img src="/images/h1.png" alt="hoodie" />

                <img src="/images/p5.png" alt="hoodie" />

                <img src="/images/p1.png" alt="hoodie" />

            </div>

        </section>

    )

}

export default Hero