"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { notify } from "@/components/common/toast";

export default function ViewCart() {
  const {
    cartItems,
    cartTotal,
    cartCount,
    removeFromCart,
    clearCart,
  } = useCart();

const subtotal = cartItems.reduce(
  (sum, item) => sum + item.price * item.qty,
  0
);

const gstAmount = cartItems.reduce(
  (sum, item) =>
    sum +
    (item.price * (item.quantity ?? 1) * item.gst) / 100,
  0
);


const grandTotal = subtotal + gstAmount;

  if (cartItems.length === 0) {
    return (
      <div className="rts-cart-area rts-section-gap bg_light-1">
        <div className="container text-center">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added any products yet.</p>
          <Link href="/" className="rts-btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rts-cart-area rts-section-gap bg_light-1">
      <div className="container">
        <div className="row g-5">
          <div className="col-xl-9">
            <div className="rts-cart-list-area">

              <div className="single-cart-area-list head">
                <div className="product-main"><p>Products</p></div>
                <div className="price"><p>Price</p></div>
                <div className="quantity"><p>Quantity</p></div>
                <div className="subtotal"><p>SubTotal</p></div>
              </div>

              {cartItems.map((item) => (
                <div className="single-cart-area-list main item-parent" key={item.id}>
                  <div className="product-main-cart">
                    <div
                      className="close section-activation"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        removeFromCart(item.id);
                        notify.info(`${item.name} removed from cart`);
                      }}
                    >
                      <i className="fa-regular fa-x" />
                    </div>

                    <div className="thumbnail">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="information">
                      <h6 className="title">{item.name}</h6>
                      <span>SKU: {item.sku}</span>
                    </div>
                  </div>

                  <div className="price"><p>₹{item.price}</p></div>

                  <div className="quantity">
                    <div className="quantity-edit">
                      <input className="input" value={item.quantity ?? 1} readOnly />
                    </div>
                  </div>

                  <div className="subtotal">
                    <p>₹{item.price * (item.quantity ?? 1)}</p>
                  </div>
                </div>
              ))}

              <div className="bottom-cupon-code-cart-area">
                <button
                  className="rts-btn btn-primary"
                  onClick={() => {
                    clearCart();
                    notify.info("Cart cleared");
                  }}
                >
                  Clear Cart
                </button>
              </div>

            </div>
          </div>

          <div className="col-xl-3">
            <div className="cart-total-area-start-right">
              <h5 className="title">Cart Totals</h5>

              <div className="subtotal">
                <span>Total Items</span>
                <h6>{cartCount}</h6>
              </div>

				<div className="bottom">
				
				<div className="wrapper">
					<span>Subtotal</span>
					<h6 className="price">₹{subtotal.toFixed(2)}</h6>
				</div>
				
				<div className="wrapper">
					<span>GST</span>
					<h6 className="price">₹{gstAmount.toFixed(2)}</h6>
				</div>
				
				<div className="wrapper">
					<strong>Total</strong>
					<h5 className="price">₹{grandTotal.toFixed(2)}</h5>
				</div>
				
				</div>

                <div class="bottom">
                    <div class="button-area">
                        <button class="rts-btn btn-primary">Proceed To Checkout</button>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
