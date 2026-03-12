import "../../styles/footer.css"

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-column">
                    <h4>ZURU APP</h4>
                    <p>Download our mobile app</p>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=zuru" alt="qr" />
                </div>

                <div className="footer-column">
                    <h4>LOYALTY</h4>
                    <p>Membership & Benefits</p>
                </div>

                <div className="footer-column">
                    <h4>FOLLOW US</h4>
                    <p>Facebook</p>
                    <p>Instagram</p>
                    <p>TikTok</p>
                    <p>Youtube</p>
                </div>

                <div className="footer-column">
                    <h4>CUSTOMER SERVICES</h4>
                    <p>Online exchange policy</p>
                    <p>Privacy Policy</p>
                    <p>FAQs & guides</p>
                    <p>Find a store</p>
                </div>

                <div className="footer-column">
                    <h4>CONTACT US</h4>
                    <p>support@zuru.com</p>
                    <p>(+855) 123 456</p>
                    <p>Telegram</p>
                </div>

            </div>

            <div className="footer-payment">

                <p>WE ACCEPT</p>

                <div className="payment-icons">
                    <img src="https://img.icons8.com/color/48/visa.png" />
                    <img src="https://img.icons8.com/color/48/mastercard.png" />
                    <img src="https://img.icons8.com/color/48/apple-pay.png" />
                    <img src="https://img.icons8.com/color/48/paypal.png" />
                </div>

            </div>

            <div className="footer-bottom">
                © 2026 ZURU. All rights reserved.
            </div>

        </footer>

    )

}

export default Footer