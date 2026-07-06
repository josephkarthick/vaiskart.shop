"use client";

import Link from "next/link";
import { products } from "@/components/product/data";

export default function AdSection() {
  const adProducts = products.filter(
    (product) => product.ads === true
  );

  return (
<>
  {/* rts category feature area start */}
  <div className="category-feature-area rts-section-gapTop">
    <div className="container">
      <div className="row g-4">
	  
        <div className="col-lg-3 col-md-6 col-sm-12 col-12">
          <div className="single-feature-card bg_image one">
            <div className="content-area">
              <a href="shop-grid-sidebar.html" className="rts-btn btn-primary">
                Weekend Discount
              </a>
              <h3 className="title">
                Drink Fresh Corn Juice <br />
                <span>Good Taste</span>
              </h3>
              <a href="shop-grid-sidebar.html" className="shop-now-goshop-btn">
                <span className="text">Shop Now</span>
                <div className="plus-icon">
                  <i className="fa-sharp fa-regular fa-plus" />
                </div>
                <div className="plus-icon">
                  <i className="fa-sharp fa-regular fa-plus" />
                </div>
              </a>
            </div>
          </div>
        </div>	  
	  
        <div className="col-lg-3 col-md-6 col-sm-12 col-12">
          <div className="single-feature-card bg_image one">
            <div className="content-area">
              <a href="shop-grid-sidebar.html" className="rts-btn btn-primary">
                Weekend Discount
              </a>
              <h3 className="title">
                Drink Fresh Corn Juice <br />
                <span>Good Taste</span>
              </h3>
              <a href="shop-grid-sidebar.html" className="shop-now-goshop-btn">
                <span className="text">Shop Now</span>
                <div className="plus-icon">
                  <i className="fa-sharp fa-regular fa-plus" />
                </div>
                <div className="plus-icon">
                  <i className="fa-sharp fa-regular fa-plus" />
                </div>
              </a>
            </div>
          </div>
        </div>
		
		<div className="col-xl-6 col-lg-12">
		<a
			href="#"
			className="single-discount-with-bg"
			style={{ minHeight: "400px" }}
		>
			<div className="inner-content">
			<h4 className="title">
				Alpro Organic Flavored <br />
				Fresh Juice
			</h4>
			<div className="price-area">
				<span>Only</span>
				<h4 className="title">$15.00</h4>
			</div>
			</div>
		</a>
		</div>
		
      </div>
    </div>
  </div>
</>

  );
}