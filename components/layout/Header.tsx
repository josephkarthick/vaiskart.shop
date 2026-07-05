"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/components/product/data";
import { useCart } from "@/components/cart/CartContext";

export default function Header() {

  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
  } = useCart();

  const [search, setSearch] = useState("");

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const keyword = search.toLowerCase();

    return (
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword)
    );
  });

  return (
    <>

  <header className="header">
    {/* rts header area start */}
    <div className="rts-header-one-area-one">
      <div className="header-top-area bg_primary">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="bwtween-area-header-top header-top-style-four">
                <div className="hader-top-menu">
                  <a href="#">About Us</a>
                  <a href="#">My Account </a>
                  <a href="#">Wishlist</a>
                  <a href="#">Order Tracking</a>
                </div>
                <p>Welcome to our Organic store&nbsp;EkoMart!</p>
                <div className="follow-us-social">
                  <span>Follow Us:</span>
                  <div className="social">
                    <a href="#">
                      <i className="fa-brands fa-facebook-f" />
                    </a>
                    <a href="#">
                      <i className="fa-brands fa-youtube" />
                    </a>
                    <a href="#">
                      <i className="fa-regular fa-basketball" />
                    </a>
                    <a href="#">
                      <i className="fa-brands fa-skype" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="search-header-area-main-1">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="search-header-area-main bg_white without-category">
                <div className="container">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="logo-search-category-wrapper style-five-call-us">
                        <a href="index.html" className="logo-area">
                          <img
                            src="/assets/images/logo/logo-01.svg"
                            alt="logo-main"
                            className="logo"
                          />
                        </a>
                        <div className="category-search-wrapper style-five">
                          <div className="location-area">
                            <div className="icon">
                              <i className="fa-regular fa-phone-volume" />
                            </div>
                            <div className="information">
                              <span>Hotline Number</span>
                              <a href="#">
                                <p>+259 2158 2316</p>
                              </a>
                            </div>
                          </div>
						<form className="search-header position-relative">
						
						<input
							type="text"
							placeholder="Search for products, categories"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						
						<button
							type="button"
							className="rts-btn btn-primary radious-sm with-icon"
						>
							<div className="btn-text">Search</div>
						
							<div className="arrow-icon">
							<i className="fa-light fa-magnifying-glass" />
							</div>
						
							<div className="arrow-icon">
							<i className="fa-light fa-magnifying-glass" />
							</div>
						</button>
						
						{search && (
						
							<div
							className="search-dropdown"
							style={{
								position: "absolute",
								top: "100%",
								left: 0,
								width: "100%",
								background: "#fff",
								zIndex: 999,
								maxHeight: "350px",
								overflowY: "auto",
								boxShadow: "0 4px 10px rgba(0,0,0,.15)",
							}}
							>
						
							{filteredProducts.length > 0 ? (
						
								filteredProducts.map((product) => (
						
<Link
  key={product.id}
  href={`/products/${product.id}`}
  className="d-flex align-items-center p-3 border-bottom text-decoration-none"
  onClick={() => setSearch("")}
>
						
									<img
									src={product.image}
									width="60"
									height="60"
									alt={product.name}
									style={{
										objectFit: "cover",
										marginRight: "12px",
									}}
									/>
						
									<div>
						
									<h6 className="mb-1">
										{product.name}
									</h6>
						
									<small className="text-muted">
										{product.category}
									</small>
						
									<br />
						
									<strong>
										₹{product.price}
									</strong>
						
									</div>
						
								</Link>
						
								))
						
							) : (
						
								<div className="p-3">
								No products found.
								</div>
						
							)}
						
							</div>
						
						)}
						
						</form>
                        </div>
                        <div className="accont-wishlist-cart-area-header">
                          <a
                            href="account.html"
                            className="btn-border-only account"
                          >
                            <i className="fa-light fa-user" />
                            Account
                          </a>
                          <a
                            href="wishlist.html"
                            className="btn-border-only wishlist"
                          >
                            <i className="fa-regular fa-heart" />
                            Wishlist
                            <span className="number">2</span>
                          </a>
<div className="btn-border-only cart category-hover-header">

  <i className="fa-sharp fa-regular fa-cart-shopping" />

  <span className="text">My Cart</span>

  <span className="number">{cartCount}</span>

  <div className="category-sub-menu card-number-show">

    <h5 className="shopping-cart-number">
      Shopping Cart ({cartCount})
    </h5>

    {cartItems.length === 0 ? (

      <div className="cart-item-1 border-top">
        <div className="details">
          <h5>Your cart is empty</h5>
        </div>
      </div>

    ) : (

      cartItems.map((item, index) => (

        <div
          key={item.id}
          className={`cart-item-1 ${index === 0 ? "border-top" : ""}`}
        >

          <div className="img-name">

            <div className="thumbanil">

              <img
                src={item.image}
                alt={item.name}
              />

            </div>

            <div className="details">

<Link href={`/products/${item.id}`}>
                <h5 className="title">
                  {item.name}
                </h5>

              </Link>

              <div className="number">

                {item.qty}

                <i className="fa-regular fa-x" />

                <span>
                  ₹{item.price}
                </span>

              </div>

            </div>

          </div>

          <div
            className="close-c1"
            onClick={() => removeFromCart(item.id)}
            style={{ cursor: "pointer" }}
          >
            <i className="fa-regular fa-x" />
          </div>

        </div>

      ))

    )}

    <div className="sub-total-cart-balance">

      <div className="bottom-content-deals mt--10">

        <div className="top">

          <span>Sub Total:</span>

          <span className="number-c">
            ₹{cartTotal}
          </span>

        </div>

        <div className="single-progress-area-incard">

          <div className="progress">

            <div
              className="progress-bar wow fadeInLeft"
              role="progressbar"
              style={{ width: "80%" }}
            />

          </div>

        </div>

        <p>

          Spend More <span>₹500</span> to reach{" "}

          <span>Free Shipping</span>

        </p>

      </div>

      <div className="button-wrapper d-flex align-items-center justify-content-between">

        <a
          href="/cart"
          className="rts-btn btn-primary"
        >
          View Cart
        </a>

        <a
          href="/checkout"
          className="rts-btn btn-primary border-only"
        >
          CheckOut
        </a>

      </div>

    </div>

  </div>

  <a href="/cart" className="over_link" />

</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rts-header-nav-area-one header--sticky">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="nav-and-btn-wrapper">
                <div className="nav-area-bottom-left-header-four">
                  <div className="category-btn category-hover-header five-style">
                    <img
                      className="parent"
                      src="/assets/images/icons/14.svg"
                      alt="icons"
                    />
                    <span className="ml--10">All Categories</span>
<ul className="category-sub-menu" id="category-active-four">

  {categories.map((category) => (

    <li key={category}>

      <a href="#" className="menu-item">
        <img
          src="//assets/images/icons/01.svg"
          alt={category}
        />

        <span>{category}</span>

        <i className="fa-regular fa-plus" />
      </a>

      <ul className="submenu mm-collapse">

        {products
          .filter((p) => p.category === category)
          .map((product) => (

            <li key={product.id}>

              <a
                className="mobile-menu-link"
                href={`/products/${product.id}`}
              >
                {product.name}
              </a>

            </li>

        ))}

      </ul>

    </li>

  ))}

</ul>
                  </div>
                  <div className="nav-area">
                    <nav>
                      <ul className="parent-nav">
                        <li className="parent has-dropdown">
							<Link href="/" className="nav-link">
							Home
							</Link>
                        </li>
                        <li className="parent">
                          <a href="about.html">About</a>
                        </li>
                        <li className="parent">
                          <a href="contact.html">Contact</a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
                <div className="right-btn-area header-five">
                  <a href="#" className="btn-narrow">
                    Trending Products
                  </a>
                  <button className="rts-btn btn-primary">
                    Get 30% Discount Now
                    <span>Sale</span>
                  </button>
                </div>
                {/* button-area end */}
              </div>
            </div>
            <div className="col-lg-12">
              <div className="logo-search-category-wrapper after-md-device-header header-mid-five-call">
                <a href="index.html" className="logo-area">
                  <img
                    src="/assets/images/logo/logo-01.svg"
                    alt="logo-main"
                    className="logo"
                  />
                </a>
                <div className="category-search-wrapper">
                  <div className="category-btn category-hover-header">
                    <img
                      className="parent"
                      src="/assets/images/icons/bar-1.svg"
                      alt="icons"
                    />
                    <span>Categories</span>
                    <ul className="category-sub-menu">
                      <li>
                        <a href="#" className="menu-item">
                          <img src="/assets/images/icons/01.svg" alt="icons" />
                          <span>Breakfast &amp; Dairy</span>
                          <i className="fa-regular fa-plus" />
                        </a>
                      </li>
                      <li>
                        <a href="#" className="menu-item">
                          <img src="/assets/images/icons/03.svg" alt="icons" />
                          <span>Breads &amp; Bakery</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <form action="#" className="search-header">
                    <input
                      type="text"
                      placeholder="Search for products, categories or brands"
                      required=""
                    />
                    <button className="rts-btn btn-primary radious-sm with-icon">
                      <span className="btn-text">Search</span>
                      <span className="arrow-icon">
                        <i className="fa-light fa-magnifying-glass" />
                      </span>
                      <span className="arrow-icon">
                        <i className="fa-light fa-magnifying-glass" />
                      </span>
                    </button>
                  </form>
                </div>
                <div className="main-wrapper-action-2 d-flex">
                  <div className="accont-wishlist-cart-area-header">
                    <a href="account.html" className="btn-border-only account">
                      <i className="fa-light fa-user" />
                      Account
                    </a>
                    <a
                      href="wishlist.html"
                      className="btn-border-only wishlist"
                    >
                      <i className="fa-regular fa-heart" />
                      Wishlist
                    </a>
                    <div className="btn-border-only cart category-hover-header">
                      <i className="fa-sharp fa-regular fa-cart-shopping" />
                      <span className="text">My Cart</span>
                      <div className="category-sub-menu card-number-show">
                        <h5 className="shopping-cart-number">
                          Shopping Cart (03)
                        </h5>
                        <div className="cart-item-1 border-top">
                          <div className="img-name">
                            <div className="thumbanil">
                              <img src="/assets/images/shop/cart-1.png" alt="" />
                            </div>
                            <div className="details">
                              <a href="shop-details.html">
                                <h5 className="title">
                                  Foster Farms Breast Nuggets Shaped Chicken
                                </h5>
                              </a>
                              <div className="number">
                                1 <i className="fa-regular fa-x" />
                                <span>$36.00</span>
                              </div>
                            </div>
                          </div>
                          <div className="close-c1">
                            <i className="fa-regular fa-x" />
                          </div>
                        </div>
                        <div className="cart-item-1">
                          <div className="img-name">
                            <div className="thumbanil">
                              <img src="/assets/images/shop/05.png" alt="" />
                            </div>
                            <div className="details">
                              <a href="shop-details.html">
                                <h5 className="title">
                                  Foster Farms Breast Nuggets Shaped Chicken
                                </h5>
                              </a>
                              <div className="number">
                                1 <i className="fa-regular fa-x" />
                                <span>$36.00</span>
                              </div>
                            </div>
                          </div>
                          <div className="close-c1">
                            <i className="fa-regular fa-x" />
                          </div>
                        </div>
                        <div className="cart-item-1">
                          <div className="img-name">
                            <div className="thumbanil">
                              <img src="/assets/images/shop/04.png" alt="" />
                            </div>
                            <div className="details">
                              <a href="shop-details.html">
                                <h5 className="title">
                                  Foster Farms Breast Nuggets Shaped Chicken
                                </h5>
                              </a>
                              <div className="number">
                                1 <i className="fa-regular fa-x" />
                                <span>$36.00</span>
                              </div>
                            </div>
                          </div>
                          <div className="close-c1">
                            <i className="fa-regular fa-x" />
                          </div>
                        </div>
                        <div className="sub-total-cart-balance">
                          <div className="bottom-content-deals mt--10">
                            <div className="top">
                              <span>Sub Total:</span>
                              <span className="number-c">$108.00</span>
                            </div>
                            <div className="single-progress-area-incard">
                              <div className="progress">
                                <div
                                  className="progress-bar wow fadeInLeft"
                                  role="progressbar"
                                  style={{ width: "80%" }}
                                  aria-valuenow={25}
                                  aria-valuemin={0}
                                  aria-valuemax={100}
                                />
                              </div>
                            </div>
                            <p>
                              Spend More <span>$125.00</span> to reach{" "}
                              <span>Free Shipping</span>
                            </p>
                          </div>
                          <div className="button-wrapper d-flex align-items-center justify-content-between">
                            <a
                              href="cart.html"
                              className="rts-btn btn-primary "
                            >
                              View Cart
                            </a>
                            <a
                              href="checkout.html"
                              className="rts-btn btn-primary border-only"
                            >
                              CheckOut
                            </a>
                          </div>
                        </div>
                      </div>
                      <a href="cart.html" className="over_link" />
                    </div>
                  </div>
                  <div className="actions-area">
                    <div className="search-btn" id="search">
                      <svg
                        width={17}
                        height={16}
                        viewBox="0 0 17 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.75 14.7188L11.5625 10.5312C12.4688 9.4375 12.9688 8.03125 12.9688 6.5C12.9688 2.9375 10.0312 0 6.46875 0C2.875 0 0 2.9375 0 6.5C0 10.0938 2.90625 13 6.46875 13C7.96875 13 9.375 12.5 10.5 11.5938L14.6875 15.7812C14.8438 15.9375 15.0312 16 15.25 16C15.4375 16 15.625 15.9375 15.75 15.7812C16.0625 15.5 16.0625 15.0312 15.75 14.7188ZM1.5 6.5C1.5 3.75 3.71875 1.5 6.5 1.5C9.25 1.5 11.5 3.75 11.5 6.5C11.5 9.28125 9.25 11.5 6.5 11.5C3.71875 11.5 1.5 9.28125 1.5 6.5Z"
                          fill="#1F1F25"
                        />
                      </svg>
                    </div>
                    <div className="menu-btn" id="menu-btn">
                      <svg
                        width={20}
                        height={16}
                        viewBox="0 0 20 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect y={14} width={20} height={2} fill="#1F1F25" />
                        <rect y={7} width={20} height={2} fill="#1F1F25" />
                        <rect width={20} height={2} fill="#1F1F25" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* rts header area end */}
  </header>
    </>
  );
}
