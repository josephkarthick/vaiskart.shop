"use client";

import { useState } from "react";
import ProductCard from "@/components/product/ProductCard";
import QuickViewModal from "@/components/product/QuickViewModal";
import { products } from "@/components/product/data";

export default function ProductSection() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );
  const newArrivalProducts = products.filter(
    (product) => product.new_arrival
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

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
                      onQuickView={handleQuickView}
                    />
                  ))}
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

<div className="rts-category-area rts-section-gapTop">
  <div className="container">

    <h2 className="title-left">New Arrivals</h2>

    <div className="row">
      <div className="col-lg-12">
        <div className="cover-card-main-over">

          <div className="row">
            {newArrivalProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={handleQuickView}
              />
            ))}
          </div>

        </div>
      </div>
    </div>

  </div>
</div>

      <QuickViewModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <div className="mb-5"></div>
    </>
  );
}