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
          <div className="single-feature-card bg_image two">
            <div className="content-area">
              <a href="https://www.amazon.in/s?k=VaisKart&ref=bl_dp_s_web_0" target="_blank" className="rts-btn btn-primary">
                Shop Now 
              </a>
              <h3 className="title">
                High Quality Bags <br />
                <span>Say Goodbye to Mess.</span>
              </h3>

            </div>
          </div>
        </div>	  
	  
        <div className="col-lg-3 col-md-6 col-sm-12 col-12">
          <div className="single-feature-card bg_image one">
            <div className="content-area">
              <a href="https://amzn.in/d/07zp1uL8" target="_blank" className="rts-btn btn-primary">
                Shop Now
              </a>
              <h3 className="title">
                Strong Food Container <br />
                <span>Fresh Every Time.</span>
              </h3>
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