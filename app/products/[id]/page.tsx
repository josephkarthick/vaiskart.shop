"use client";

import { useParams } from "next/navigation";
import { products } from "@/components/product/data";
import { useCart } from "@/components/cart/CartContext";
import { useState, useEffect, useMemo } from "react";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [qty, setQty] = useState(1);

  const product = useMemo(
    () => products.find((p) => p.id === Number(id)),
    [id]
  );

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!product) return;

    setSelectedImage(product.images?.[0] ?? product.image);
    setQty(1);
  }, [product]);

  if (!product) {
    return (
      <div className="container pt--100 pb--100 text-center">
        <h2>Product Not Found</h2>
      </div>
    );
  }

  return (
    <>
<div className="rts-chop-details-area rts-section-gap bg_light-1">
  <div className="container">
    <div className="shopdetails-style-1-wrapper">
      <div className="row g-5">
        <div className="col-lg-9">
          <div className="product-details-popup-wrapper in-shopdetails">
            <div className="rts-product-details-section rts-product-details-section2 product-details-popup-section">
              <div className="product-details-popup">
                <div className="details-product-area">
                  <div className="show-product-area-details">
<div className="product-thumb-filter-group left">
  {(product.images || [product.image]).map((img, index) => (
    <div
      key={index}
      className={`thumb-filter filter-btn ${
        selectedImage === img ? "active" : ""
      }`}
      onClick={() => setSelectedImage(img)}
      style={{ cursor: "pointer" }}
    >
      <img
        src={img}
        alt={product.name}
      />
    </div>
  ))}
</div>
<div className="product-thumb-area">
  <div className="product-thumb">
    <img
        src={selectedImage ?? product.image}
        alt={product.name}
        className="img-fluid"
      />
  </div>
</div>
                  </div>
                  <div className="contents">
                    <h2 className="product-title">
                      {product.name}
                    </h2>
                    <p className="mt--20 mb--20">
                      {product.description}
                    </p>
                    <span
                      className="product-price mb--15 d-block"
                      style={{ color: "#DC2626", fontWeight: 600 }}
                    >
                      {" "}
                      ${product.price}<span className="old-price ml--15">${product.mrp}</span>
                    </span>
<div className="product-bottom-action">

  <div className="cart-edits">

    <div className="quantity-edit action-item">

      <button
        type="button"
        className="button"
        onClick={() => setQty((prev) => Math.max(1, prev - 1))}
      >
        <i className="fal fa-minus minus" />
      </button>

<input
  type="text"
  className="input"
  value={qty ?? 1}
  readOnly
/>

      <button
        type="button"
        className="button plus"
        onClick={() => setQty((prev) => prev + 1)}
      >
        <i className="fal fa-plus plus" />
      </button>

    </div>

  </div>

  <button
    type="button"
    className="rts-btn btn-primary radious-sm with-icon"
    onClick={() => {
      for (let i = 0; i < qty; i++) {
        addToCart(product);
      }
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
					
                    <div className="product-uniques">
                      <span className="sku product-unipue mb--10">
                        <span style={{ fontWeight: 400, marginRight: 10 }}>
                          SKU:{" "}
                        </span>{" "}
                        {product.sku}
                      </span>

                      <span className="tags product-unipue mb--10">
                        <span style={{ fontWeight: 400, marginRight: 10 }}>
                          Tags:{" "}
                        </span>{" "}
                        {product.tags}
                      </span>
					  
                      <span className="tags product-unipue mb--10">
                        <span style={{ fontWeight: 400, marginRight: 10 }}>
                          Unit:{" "}
                        </span>{" "}
                        {product.weight}
                      </span>
					  
                      <span className="tags product-unipue mb--10">
                        <span style={{ fontWeight: 400, marginRight: 10 }}>
                          Type:{" "}
                        </span>{" "}
                        {product.type}
                      </span>

                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="product-discription-tab-shop mt--50">
            <ul className="nav nav-tabs" id="myTab" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active"
                  id="home-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#home-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="home-tab-pane"
                  aria-selected="true"
                >
                  Product Details
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="profile-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#profile-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="profile-tab-pane"
                  aria-selected="false"
                >
                  Additional Information
                </button>
              </li>

            </ul>
            <div className="tab-content" id="myTabContent">
              <div
                className="tab-pane fade   show active"
                id="home-tab-pane"
                role="tabpanel"
                aria-labelledby="home-tab"
                tabIndex={0}
              >
                <div className="single-tab-content-shop-details">
                  <p className="disc">testtt</p>
                  <div className="details-row-2">
                    <div className="right">
                      <h4 className="title">
                        All Natural Italian-Style Chicken Meatballs
                      </h4>
                      <p className="mb--25">test</p>
                      <ul className="bottom-ul">
                        <li>
                          Elementum sociis rhoncus aptent auctor urna justo
                        </li>
                        <li>
                          Habitasse venenatis gravida nisl, sollicitudin posuere
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="profile-tab-pane"
                role="tabpanel"
                aria-labelledby="profile-tab"
                tabIndex={0}
              >
                <div className="single-tab-content-shop-details">
                  <p className="disc">test</p>
                  <div className="table-responsive table-shop-details-pd">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Kitchen Fade Defy</th>
                          <th>5KG</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>PRAN Full Cream Milk Powder</td>
                          <td>3KG</td>
                        </tr>
                        <tr>
                          <td>Net weight</td>
                          <td>8KG</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="cansellation mt--20">
                    <span> Return/cancellation:</span> No change will be
                    applicable which are already delivered to customer. If
                    product quality or quantity problem found then customer can
                    return/cancel their order on delivery time with presence of
                    delivery person.
                  </p>
                  <p className="note">
                    <span>Note:</span> Product delivery duration may vary due to
                    product availability in stock.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
		
        <div className="col-lg-3  rts-sticky-column-item">
          <div className="theiaStickySidebar">
			<div className="shop-sight-sticky-sidevbar mb--20">
			<h6 className="title">Why Choose VaisKart?</h6>
			
			<div className="single-offer-area">
				<div className="icon">
				<i className="fa-solid fa-shield-check"></i>
				</div>
				<div className="details">
				<p>
					Premium quality products made with durable and food-grade materials.
				</p>
				</div>
			</div>
			
			<div className="single-offer-area">
				<div className="icon">
				<i className="fa-solid fa-truck-fast"></i>
				</div>
				<div className="details">
				<p>
					Fast delivery across India with secure packaging.
				</p>
				</div>
			</div>
			
			<div className="single-offer-area">
				<div className="icon">
				<i className="fa-solid fa-headset"></i>
				</div>
				<div className="details">
				<p>
					Dedicated customer support for retail and bulk orders.
				</p>
				</div>
			</div>
			
			<div className="single-offer-area">
				<div className="icon">
				<i className="fa-solid fa-box-open"></i>
				</div>
				<div className="details">
				<p>
					Strong, leak-proof and reliable products for everyday use.
				</p>
				</div>
			</div>
			</div>
			
			
			<div className="our-payment-method">
			<h5 className="title">Shop with Confidence</h5>
			
			<div className="d-flex align-items-center mb-3">
				<i className="fa-solid fa-lock text-success me-2"></i>
				<span>100% Secure Checkout</span>
			</div>
			
			<div className="d-flex align-items-center mb-3">
				<i className="fa-solid fa-credit-card text-primary me-2"></i>
				<span>UPI, Cards & Net Banking</span>
			</div>
			
			<div className="d-flex align-items-center mb-3">
				<i className="fa-solid fa-arrow-rotate-left text-warning me-2"></i>
				<span>Easy Support</span>
			</div>
			
			<div className="d-flex align-items-center">
				<i className="fa-solid fa-phone text-danger me-2"></i>
				<span>+91 94980 43243</span>
			</div>
			</div>
			
			
          </div>
        </div>
		
      </div>
    </div>
  </div>
</div>

    </>
  );
}