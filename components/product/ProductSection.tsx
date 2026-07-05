"use client";

import ProductCard from "@/components/product/ProductCard";
import { products } from "@/components/product/data";

export default function ProductSection() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <>
      <div className="rts-category-area rts-section-gapTop">
        <div className="container">
			<h2 className="title-left">Featured Products</h2>
          <div className="row">
            <div className="col-lg-12">
              <div className="cover-card-main-over">

                <div className="row">
                  {featuredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>
		  </div>
<div className="mb-5"></div>
		</>
  );
}