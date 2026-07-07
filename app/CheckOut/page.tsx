"use client";

import { useCart } from "@/components/cart/CartContext";
import { notify } from "@/components/common/toast";

export default function CheckOut() {

  const { cartItems } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const gstAmount = cartItems.reduce(
    (sum, item) =>
      sum + (item.price * item.qty * item.gst) / 100,
    0
  );

  const grandTotal = subtotal + gstAmount;



const placeOrder = () => {
  notify.success("Redirecting to WhatsApp...");

const productList = cartItems
  .map(
    (item, index) =>
      `${index + 1}. ${item.name}
   Qty : ${item.qty}
   Price : ₹${item.price.toFixed(2)}
   Total : ₹${(item.price * item.qty).toFixed(2)}`
  )
  .join("\n\n");

const message = `🛒 *NEW VAISKART ORDER*

━━━━━━━━━━━━━━━━━━━━━━

👤 *CUSTOMER DETAILS*

Name :
Phone :
Email :

━━━━━━━━━━━━━━━━━━━━━━

📦 *ORDER ITEMS*

${productList}

━━━━━━━━━━━━━━━━━━━━━━

💰 *ORDER SUMMARY*

Subtotal : ₹${subtotal.toFixed(2)}
GST       : ₹${gstAmount.toFixed(2)}
Shipping  : FREE
──────────────────────
Grand Total : ₹${grandTotal.toFixed(2)}

━━━━━━━━━━━━━━━━━━━━━━

📝 *Order Notes*

________________________

Thank you for shopping with *VaisKart* 🌿
We'll contact you shortly to confirm your order.`;


  window.open(
    `https://wa.me/919498043243?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};

  return (
    
<div className="checkout-area rts-section-gap">
  <div className="container">
    <div className="row">
      <div className="col-lg-8 pr--40 pr_md--5 pr_sm--5 order-2 order-xl-1 order-lg-2 order-md-2 order-sm-2 mt_md--30 mt_sm--30">
        <div className="rts-billing-details-area">
          <h3 className="title">Billing Details</h3>
          <form action="#">
            <div className="single-input">
              <label htmlFor="email">Email Address*</label>
              <input id="email" type="text" required="" />
            </div>
            <div className="half-input-wrapper">
              <div className="single-input">
                <label htmlFor="f-name">First Name*</label>
                <input id="f-name" type="text" required="" />
              </div>
              <div className="single-input">
                <label htmlFor="l-name">Last Name*</label>
                <input id="l-name" type="text" />
              </div>
            </div>

            <div className="single-input">
              <label htmlFor="country">Country / Region*</label>
              <input id="country" type="text" />
            </div>
            <div className="single-input">
              <label htmlFor="street">Street Address*</label>
              <input id="street" type="text" required="" />
            </div>
            <div className="single-input">
              <label htmlFor="city">Town / City*</label>
              <input id="city" type="text" />
            </div>
            <div className="single-input">
              <label htmlFor="state">State*</label>
              <input id="state" type="text" />
            </div>
            <div className="single-input">
              <label htmlFor="zip">Zip Code*</label>
              <input id="zip" type="text" required="" />
            </div>
            <div className="single-input">
              <label htmlFor="phone">Phone*</label>
              <input id="phone" type="text" />
            </div>
            <div className="single-input">
              <label htmlFor="ordernotes">Order Notes*</label>
              <textarea id="ordernotes" defaultValue={""} />
            </div>
            <button className="rts-btn btn-primary">Update Cart</button>
          </form>
        </div>
      </div>
	  
	  
<div className="col-lg-4 order-1 order-xl-2 order-lg-1 order-md-1 order-sm-1">
  <h3 className="title-checkout">Your Order</h3>

  <div className="right-card-sidebar-checkout">

    <div className="top-wrapper">
      <div className="product">Products</div>
      <div className="price">Price</div>
    </div>

    {/* Products */}
    {cartItems.map((item) => (
      <div className="single-shop-list" key={item.id}>
        <div className="left-area">
          <div className="thumbnail">
            <img src={item.image} alt={item.name} />
          </div>

          <div className="title">
            {item.name}
            <br />
            <small>
              Qty : {item.qty} | ₹{item.price.toFixed(2)}
            </small>
          </div>
        </div>

        <span className="price">
          ₹{(item.price * item.qty).toFixed(2)}
        </span>
      </div>
    ))}

    {/* Subtotal */}
    <div className="single-shop-list">
      <div className="left-area">
        <span>Subtotal</span>
      </div>

      <span className="price">
        ₹{subtotal.toFixed(2)}
      </span>
    </div>

    {/* GST */}
    <div className="single-shop-list">
      <div className="left-area">
        <span>GST</span>
      </div>

      <span className="price">
        ₹{gstAmount.toFixed(2)}
      </span>
    </div>


    {/* Total */}
    <div className="single-shop-list">
      <div className="left-area">
        <span style={{ fontWeight: 600, color: "#2C3C28" }}>
          Grand Total
        </span>
      </div>

      <span
        className="price"
        style={{
          color: "#629D23",
          fontWeight: 700,
          fontSize: "18px",
        }}
      >
        ₹{grandTotal.toFixed(2)}
      </span>
    </div>

    <div className="cottom-cart-right-area">

      {/* Payment Method */}
      <ul>
        <li>
          <input
            type="radio"
            id="cod"
            name="payment"
            defaultChecked
          />

          <label htmlFor="cod">
            Cash on Delivery
          </label>

          <div className="check">
            <div className="inside" />
          </div>
        </li>
      </ul>

      <p className="disc mb--25">
        After clicking <strong>Place Order</strong>, you'll be redirected to
        WhatsApp to send your order details to the VaisKart team. We'll contact
        you shortly to confirm your order and delivery.
      </p>

      <div className="single-category mb--30">
        <input
          id="terms"
          type="checkbox"
          required
        />

        <label htmlFor="terms">
          I have read and agree to the Terms &amp; Conditions.
        </label>
      </div>

      <button
        type="button"
        className="rts-btn btn-primary"
        onClick={placeOrder}
      >
        Place Order
      </button>

    </div>
  </div>
</div>
	  
    </div>
  </div>
</div>

  );
}