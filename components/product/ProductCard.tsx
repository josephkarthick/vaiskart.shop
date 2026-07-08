"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { notify } from "@/components/common/toast";

export interface Product {
  id: number;
  category: string;
  name: string;
  description: string;
  weight: string;

  price: number;
  mrp: number;
  discount: number;
  gst: number;

  featured: boolean;
  new_arrival?: boolean; // Optional
  ads: boolean;

  sku: string;
  tags: string;
  type: string;

  image: string;
  images: string[];
}

type ProductCardProps = {
  product: Product;
  onQuickView: (product: Product) => void;
};

export default function ProductCard({
  product,
  onQuickView,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
<div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12 mb-4">
      <div className="single-shopping-card-one deals-of-day">

        <div className="image-and-action-area-wrapper">

          <Link
            href={`/products/${product.id}`}
            className="thumbnail-preview"
          >
            {product.discount && product.discount > 0 && (
              <div className="badge">
                <span>
                  {product.discount}% <br />
                  Off
                </span>
                <i className="fa-solid fa-bookmark" />
              </div>
            )}

            <img
              src={product.image}
              alt={product.name}
            />
          </Link>

          <div className="action-share-option">
<div
    className="single-action openuptip cta-quickview"
    onClick={() => onQuickView(product)}
>
    <i className="fa-regular fa-eye" />
</div>
          </div>

        </div>

        <div className="body-content">

          <Link href={`/products/${product.id}`}>
            <h4 className="title">
              {product.name}
            </h4>
          </Link>

          <span className="availability">
            {product.weight}
          </span>

          <div className="price-area">
            <span className="current">
              ₹{product.price}
            </span>

            <div className="previous">
              ₹{product.mrp}
            </div>
          </div>

          <div className="cart-counter-action">
			<button
			type="button"
			className="rts-btn btn-primary radious-sm with-icon"
			onClick={() => {
				addToCart(product);
				notify.success(`${product.name} added to cart`);
			}}
			>
              <div className="btn-text">
                Add To Cart
              </div>

              <div className="arrow-icon">
                <i className="fa-regular fa-cart-shopping" />
              </div>

              <div className="arrow-icon">
                <i className="fa-regular fa-cart-shopping" />
              </div>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}