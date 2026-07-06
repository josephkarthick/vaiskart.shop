"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <>
<header className="footer">
  {/* rts footer one area start */}
  <div className="rts-footer-area pt--80 bg_blue-footer">
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="footer-main-content-wrapper pb--70">
            {/* single footer area wrapper */}
            <div className="single-footer-wized">
              <h3 className="footer-title">About Vaiskart</h3>
              <div className="call-area">
                <div className="icon">
                  <i className="fa-solid fa-phone-rotary" />
                </div>
                <div className="info">
                  <span>Have Question? Call Us 24/7</span>
                  <a href="#" className="number">
                    +91 94980 43243
                  </a>
                </div>
              </div>
              <div className="opening-hour">
                <div className="single">
                  <p>
                    Monday - Friday: <span>8:00am - 10:00pm</span>
                  </p>
                </div>
                <div className="single">
                  <p>
                    Saturday: <span>8:00am - 6:00pm</span>
                  </p>
                </div>
                <div className="single">
                  <p>
                    Sunday: <span>Service Close</span>
                  </p>
                </div>
              </div>
            </div>
            {/* single footer area wrapper */}
            {/* single footer area wrapper */}
            <div className="single-footer-wized">
              <h3 className="footer-title">Our Stores</h3>
              <div className="footer-nav">
				<ul>
					<li><Link href="/">Home</Link></li>
					<li><Link href="/about">About Us</Link></li>
					<li><Link href="/contact">Contact Us</Link></li>

				</ul>
              </div>
            </div>
            {/* single footer area wrapper */}
            {/* single footer area wrapper */}
            <div className="single-footer-wized">
              <h3 className="footer-title">Our Products</h3>
              <div className="footer-nav">
				
				<ul>
					<li><a href="#">Garbage Bags</a></li>
					<li><a href="#">Food Containers</a></li>
					<li><a href="#">PET Bottles</a></li>
					<li><a href="#">Aluminium Foil</a></li>
					<li><a href="#">Packaging Products</a></li>
				</ul>
              </div>
            </div>

            <div className="single-footer-wized">
              <h3 className="footer-title">Customer Support</h3>
              <div className="footer-nav">
  <ul>
    <li>
      <a href="tel:+919498043243">
        +91 94980 43243
      </a>
    </li>

    <li>
      <a href="mailto:sales@vaiskart.shop">
        sales@vaiskart.shop
      </a>
    </li>

    <li>
      <a href="mailto:support@vaiskart.shop">
        support@vaiskart.shop
      </a>
    </li>
  </ul>
              </div>
            </div>
            {/* single footer area wrapper */}
            {/* single footer area wrapper */}
            <div className="single-footer-wized">
              <h3 className="footer-title">Our Newsletter</h3>
              <p className="disc-news-letter">
				 Get the best prices on garbage bags, food containers,<br /> PET bottles,
				aluminium foil, and packaging products.
              </p>
              <form className="footersubscribe-form" action="#">
                <input
                  type="email"
                  placeholder="sales@vaiskart"
                  required=""
                />
                <button className="rts-btn btn-primary">For Qutation</button>
              </form>
              <p className="dsic">
                 Retail • Wholesale • Bulk Supply
              </p>
            </div>
            {/* single footer area wrapper */}
          </div>
          <div className="social-and-payment-area-wrapper">
			<div className="social-one-wrapper">
			<span>Follow Us:</span>
			
			<ul>
			
				<li>
				<a
					href="https://www.facebook.com/vaiskart"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fa-brands fa-facebook-f" />
				</a>
				</li>
			
				<li>
				<a
					href="https://www.instagram.com/vaiskart/"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fa-brands fa-instagram" />
				</a>
				</li>
			
				<li>
				<a
					href="https://www.amazon.in/s?k=VaisKart&ref=bl_dp_s_web_0"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fa-brands fa-amazon" />
				</a>
				</li>
			
				<li>
				<a
					href="https://wa.me/919498043243"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fa-brands fa-whatsapp" />
				</a>
				</li>
			
			</ul>
			</div>

          </div>
        </div>
      </div>
    </div>
  </div>

</header>

    </>
  );
}