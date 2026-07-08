"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { notify } from "@/components/common/toast";

type Product = {
  id: number;
  category: string;
  name: string;
  description: string;
  image: string;
  images?: string[];

  price: number;
  mrp: number;
  gst: number;

  sku: string;
  tags: string;
  weight: string;
  type: string;

  featured?: boolean;
  new_arrival?: boolean;
  ads?: boolean;
};

type Props={
  product:Product|null;
  isOpen:boolean;
  onClose:()=>void;
};

export default function QuickViewModal({product,isOpen,onClose}:Props){
  const {addToCart}=useCart();
  const [qty,setQty]=useState(1);
  const [selectedImage, setSelectedImage] = useState<string>("");

  useEffect(()=>{
    if(product){
      setSelectedImage(product.images?.[0]||product.image);
      setQty(1);
    }
  },[product]);

  if(!isOpen||!product) return null;

  return (
    <div className="product-details-popup-wrapper popup">
      <div className="rts-product-details-section rts-product-details-section2 product-details-popup-section">
        <div className="product-details-popup">
          <button className="product-details-close-btn" onClick={onClose}>
            <i className="fal fa-times"/>
          </button>

          <div className="details-product-area">
            <div className="product-thumb-area">
              <div className="product-thumb">
                <img src={selectedImage} alt={product.name} className="img-fluid"/>
              </div>

              <div className="product-thumb-filter-group mt-3">
                {(product.images||[product.image]).map((img,index)=>(
                  <div key={index} className={`thumb-filter ${selectedImage===img?"active":""}`} onClick={()=>setSelectedImage(img)} style={{display:"inline-block",cursor:"pointer",marginRight:10}}>
                    <img src={img} alt={product.name} width={70}/>
                  </div>
                ))}
              </div>
            </div>

            <div className="contents">
              <h2 className="product-title">{product.name}</h2>
              <span className="product-price"><span className="old-price">₹{product.mrp}</span> ₹{product.price}</span>
              <p>{product.description}</p>

<div className="product-bottom-action">

  <div className="quantity-edit action-item">

    <button
      className="button"
      onClick={() => setQty((q) => Math.max(1, q - 1))}
    >
      <i className="fal fa-minus" />
    </button>

    <input
      className="input"
      value={qty}
      readOnly
    />

    <button
      className="button"
      onClick={() => setQty((q) => q + 1)}
    >
      <i className="fal fa-plus" />
    </button>

  </div>

  <button
    className="rts-btn btn-primary radious-sm with-icon"
    onClick={() => {
      for (let i = 0; i < qty; i++) {
        addToCart(product);
      }

      notify.success(
        `${qty} ${qty > 1 ? "items" : "item"} added to cart`
      );

      onClose();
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

  <Link
    href={`/products/${product.id}`}
    className="rts-btn btn-primary ml--20"
    onClick={onClose}
  >
    View Details
  </Link>

</div>

              <div className="product-uniques">
                <span><strong>SKU:</strong> {product.sku}</span><br/>
                <span><strong>Weight:</strong> {product.weight}</span><br/>
                <span><strong>Type:</strong> {product.type}</span><br/>
                <span><strong>Tags:</strong> {product.tags}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
