import React from 'react';
import { PageShell } from '../components/PageShell.jsx';

export function ReviewsPage() {
  return (
    <PageShell>
      <div>
        {/* PRELOADER */}
        <div id="loader">
          <div className="loader-inner">
            <div className="loader-mark">
              <span className="loader-ring" />
              <div className="loader-bag">🥡</div>
            </div>
            <div className="loader-word">CraveRush<span className="dot">.</span></div>
            <div className="loader-bar"><span /></div>
            <p className="loader-caption">Gathering ratings &amp; reviews</p>
          </div>
        </div>
        {/* NAVIGATION HEADER */}
        <header>
          <input type="checkbox" id="menu-toggle" style={{display: 'none'}} />
          <nav>
            <a href="index.html" className="logo">CraveRush<span className="dot">.</span></a>
            <div className="location-picker" data-inline-click="openModal('location-modal')">
              <i className="fa-solid fa-location-dot" />
              <span id="current-location-text">Sector 17, Chandigarh</span>
              <i className="fa-solid fa-chevron-down" style={{fontSize: 10, color: 'var(--muted-4)'}} />
            </div>
            <div className="nav-search" id="nav-search">
              <button type="button" className="nav-search-toggle" id="nav-search-toggle" aria-label="Search">
                <i className="fa-solid fa-magnifying-glass" />
              </button>
              <div className="nav-search-panel" id="nav-search-panel">
                <i className="fa-solid fa-magnifying-glass" />
                <input type="text" id="global-search" placeholder="Search dishes, burgers, pizza, drinks..." autoComplete="off" />
                <div id="search-results-dropdown" className="search-results-dropdown" />
              </div>
            </div>
            <ul className="nav-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="restaurants.html">Restaurants</a></li>
              <li><a href="menu.html">Food Items</a></li>
              <li><a href="orders.html">Orders</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="reviews.html" className="active">Reviews</a></li>
            </ul>
            <div className="nav-cta">
              <input type="checkbox" id="theme-toggle" className="theme-toggle-input" />
              <label htmlFor="theme-toggle" className="theme-toggle" aria-label="Toggle dark mode">
                <i className="fa-solid fa-sun theme-icon theme-icon-sun" />
                <i className="fa-solid fa-moon theme-icon theme-icon-moon" />
                <span className="theme-toggle-knob" />
              </label>
              <button id="open-cart-btn" className="cart-btn" aria-label="Cart">
                <i className="fa-solid fa-bag-shopping" />
                <span id="cart-badge" className="cart-badge">0</span>
              </button>
              <div id="user-profile-container">
                {/* Populated by JS */}
              </div>
              <a href="menu.html" className="btn btn-solid btn-sm">Order Now</a>
              <label htmlFor="menu-toggle" className="burger" aria-label="Open navigation menu">
                <i className="fa-solid fa-bars" />
              </label>
            </div>
          </nav>
        </header>
        {/* PAGE HERO */}
        <section className="section" style={{padding: '45px 0 20px'}}>
          <div className="wrap">
            <div className="about-hero" style={{paddingBottom: 10}}>
              <p className="eyebrow">Customer Voices</p>
              <h1 style={{fontSize: 42, margin: '12px 0'}}>Ratings &amp; Reviews</h1>
              <p>See what fellow foodies across India are saying about their CraveRush orders — or share your own experience below.</p>
            </div>
          </div>
        </section>
        {/* SUMMARY + WRITE A REVIEW */}
        <section className="section" style={{paddingTop: 10}}>
          <div className="wrap">
            <div className="review-summary-grid">
              {/* Rating Summary */}
              <div className="rating-summary-card">
                <div className="rating-summary-score" id="avg-rating-score">—</div>
                <span className="stars" id="avg-rating-stars">★★★★★</span>
                <p className="rating-summary-count" id="avg-rating-count">Based on 0 reviews</p>
                <div id="rating-bars-container">
                  {/* Rendered dynamically by JS */}
                </div>
              </div>
              {/* Write a Review Form */}
              <div className="review-form-card">
                <h3>Write a Review</h3>
                <form id="review-form" data-inline-submit="submitReview(event)">
                  <div className="form-group">
                    <label>Restaurant</label>
                    <select id="review-restaurant" className="form-control" required>
                      <option value disabled selected>Select a restaurant...</option>
                      {/* Populated by JS */}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Your Rating</label>
                    <div className="star-input" id="star-input" data-rating={0}>
                      <i className="fa-solid fa-star" data-value={1} />
                      <i className="fa-solid fa-star" data-value={2} />
                      <i className="fa-solid fa-star" data-value={3} />
                      <i className="fa-solid fa-star" data-value={4} />
                      <i className="fa-solid fa-star" data-value={5} />
                    </div>
                    <p className="star-input-hint" id="star-input-hint">Tap a star to rate</p>
                  </div>
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" id="review-name" className="form-control" placeholder="e.g. Priya Verma" required />
                  </div>
                  <div className="form-group">
                    <label>Your Review</label>
                    <textarea id="review-text" className="form-control" rows={4} placeholder="Tell us about your order, the food, and the delivery..." required defaultValue={""} />
                  </div>
                  <button type="submit" className="btn btn-solid" style={{width: '100%', marginTop: 6}}>
                    <i className="fa-solid fa-paper-plane" /> Submit Review
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
        {/* ALL REVIEWS */}
        <section className="section" style={{paddingTop: 0}}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">From The Community</p>
                <h2>All Reviews (<span id="review-count">0</span>)</h2>
              </div>
            </div>
            <div className="category-bar" id="review-filter-bar">
              <span className="cat-pill active" data-rest="all">All Restaurants</span>
              {/* Populated by JS */}
            </div>
            <div className="reviews-grid" id="reviews-page-root">
              {/* Rendered dynamically by JS */}
            </div>
          </div>
        </section>
        {/* FOOTER */}
        <footer>
          <div className="wrap">
            <div className="footer-bottom">
              <span>© 2026 CraveRush Inc. All rights reserved.</span>
              <a href="index.html" style={{color: 'var(--chili)', fontWeight: 600}}>Back to Homepage →</a>
            </div>
          </div>
        </footer>
        {/* CART DRAWER (SLIDE-OVER PANEL) */}
        <div id="cart-drawer-overlay" className="cart-drawer-overlay" />
        <aside id="cart-drawer" className="cart-drawer">
          <div className="cart-header">
            <h3>Your Food Bag</h3>
            <button id="close-cart-btn" className="close-btn" aria-label="Close cart"><i className="fa-solid fa-xmark" /></button>
          </div>
          <div className="cart-body">
            <div id="cart-empty-state" className="cart-empty-state">
              <i className="fa-solid fa-bag-shopping" />
              <h4>Your bag is empty</h4>
              <p style={{fontSize: '13.5px', marginTop: 6}}>Add delicious dishes from the menu to satisfy your cravings.</p>
            </div>
            <button type="button" id="cart-clear-btn" className="cart-clear-btn" style={{display: 'none'}} data-inline-click="clearCart()"><i className="fa-regular fa-trash-can" /> Clear bag</button>
            <div id="cart-items-container">
              {/* Rendered dynamically by JS */}
            </div>
            <div id="coupon-applied-tag" className="coupon-applied-tag" style={{display: 'none'}} />
            <div className="coupon-box">
              <input type="text" id="coupon-code" placeholder="ENTER COUPON (CRAVE50)" />
              <button className="coupon-btn" data-inline-click="applyCoupon()">APPLY</button>
            </div>
          </div>
          <div className="cart-footer">
            <div className="bill-row">
              <span>Item Subtotal</span>
              <span id="cart-subtotal">₹0</span>
            </div>
            <div className="bill-row discount" id="cart-discount-row" style={{display: 'none'}}>
              <span>Promo Discount</span>
              <span id="cart-discount">-₹0</span>
            </div>
            <div className="bill-row">
              <span>Delivery Fee</span>
              <span id="cart-delivery">FREE</span>
            </div>
            <div className="bill-row">
              <span>Taxes &amp; Govt Charges (5%)</span>
              <span id="cart-taxes">₹0</span>
            </div>
            <div className="bill-row total">
              <span>To Pay</span>
              <span id="cart-total">₹0</span>
            </div>
            <button className="checkout-btn" data-inline-click="proceedToCheckout()">
              <span>Proceed to Checkout</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </aside>
        {/* AUTH MODAL */}
        <div id="auth-modal" className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Welcome to CraveRush</h3>
              <button className="close-btn" data-inline-click="closeModal('auth-modal')"><i className="fa-solid fa-xmark" /></button>
            </div>
            <div className="modal-body">
              <div id="account-view" className="account-view" style={{display: 'none'}}>
                <div className="account-view-header">
                  <div className="account-avatar-lg" id="account-avatar-lg">U</div>
                  <div>
                    <h4 id="account-name">Account</h4>
                    <p className="account-email" id="account-email">—</p>
                  </div>
                </div>
                <div className="account-tabs">
                  <div className="account-tab active" data-tab="profile" data-inline-click="switchAccountTab('profile')"><i className="fa-regular fa-id-card" /> Profile</div>
                  <div className="account-tab" data-tab="addresses" data-inline-click="switchAccountTab('addresses')"><i className="fa-solid fa-location-dot" /> Addresses</div>
                  <div className="account-tab" data-tab="wallet" data-inline-click="switchAccountTab('wallet')"><i className="fa-solid fa-wallet" /> Wallet</div>
                </div>
                <div id="account-tab-profile" className="account-tab-panel" />
                <div id="account-tab-addresses" className="account-tab-panel" style={{display: 'none'}} />
                <div id="account-tab-wallet" className="account-tab-panel" style={{display: 'none'}} />
                <button type="button" className="logout-btn" data-inline-click="logoutUser()">
                  <i className="fa-solid fa-right-from-bracket" /> Log Out
                </button>
              </div>
              <div id="auth-forms-wrap">
                <div className="auth-tabs">
                  <div className="auth-tab active" data-inline-click="switchAuthTab('signin')">Sign In</div>
                  <div className="auth-tab" data-inline-click="switchAuthTab('signup')">Sign Up</div>
                </div>
                <form id="signin-form" data-inline-submit="handleSignIn(event)">
                  <div className="form-group">
                    <label>Email Address or Mobile Number</label>
                    <input type="text" id="signin-email" className="form-control" placeholder="name@domain.com or +91..." required />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input type="password" className="form-control" placeholder="••••••••" required />
                  </div>
                  <button type="submit" className="btn btn-solid" style={{width: '100%', marginTop: 10}}>Sign In &amp; Order</button>
                </form>
                <form id="signup-form" data-inline-submit="handleSignUp(event)" style={{display: 'none'}}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" id="signup-name" className="form-control" placeholder="e.g. Michelle Sharma" required />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" id="signup-email" className="form-control" placeholder="name@domain.com" required />
                  </div>
                  <div className="form-group">
                    <label>Mobile Number</label>
                    <input type="tel" id="signup-phone" className="form-control" placeholder="+91 98765 43210" required />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input type="password" className="form-control" placeholder="Create strong password" required />
                  </div>
                  <button type="submit" className="btn btn-solid" style={{width: '100%', marginTop: 10}}>Create Account</button>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* LOCATION SELECTOR MODAL */}
        <div id="location-modal" className="modal-overlay">
          <div className="modal-content" style={{maxWidth: 500}}>
            <div className="modal-header">
              <h3>Select Delivery Location</h3>
              <button className="close-btn" data-inline-click="closeModal('location-modal')"><i className="fa-solid fa-xmark" /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Type Your Address / Sector</label>
                <input type="text" id="custom-location-input" className="form-control" placeholder="Enter landmark, sector, or city..." />
              </div>
              <button className="btn btn-solid" style={{width: '100%', marginBottom: 20}} data-inline-click="selectCustomLocation()">Set Delivery Location</button>
              <label style={{fontSize: 13, fontWeight: 600, color: 'var(--muted-3)', display: 'block', marginBottom: 10}}>POPULAR CITIES &amp; SECTORS</label>
              <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                <div className="dropdown-item" data-inline-click="setLocation('Sector%2017%2C%20Chandigarh')"><i className="fa-solid fa-location-dot" style={{color: 'var(--chili)'}} /> Sector 17, Chandigarh</div>
                <div className="dropdown-item" data-inline-click="setLocation('Connaught%20Place%2C%20New%20Delhi')"><i className="fa-solid fa-location-dot" style={{color: 'var(--chili)'}} /> Connaught Place, New Delhi</div>
                <div className="dropdown-item" data-inline-click="setLocation('Bandra%20West%2C%20Mumbai')"><i className="fa-solid fa-location-dot" style={{color: 'var(--chili)'}} /> Bandra West, Mumbai</div>
                <div className="dropdown-item" data-inline-click="setLocation('Indiranagar%2C%20Bengaluru')"><i className="fa-solid fa-location-dot" style={{color: 'var(--chili)'}} /> Indiranagar, Bengaluru</div>
                <div className="dropdown-item" data-inline-click="setLocation('Cyber%20City%2C%20Gurugram')"><i className="fa-solid fa-location-dot" style={{color: 'var(--chili)'}} /> Cyber City, Gurugram</div>
              </div>
            </div>
          </div>
        </div>
        {/* LIVE ORDER TRACKING MODAL */}
        <div id="tracking-modal" className="modal-overlay">
          <div className="modal-content" id="tracking-modal-content">
            {/* Rendered dynamically by JS */}
          </div>
        </div>
        {/* RESTAURANT MENU MODAL */}
        <div id="restaurant-menu-modal" className="modal-overlay">
          <div className="modal-content" id="restaurant-menu-content" style={{maxWidth: 680}}>
            {/* Rendered dynamically by JS */}
          </div>
        </div>
        {/* TOAST NOTIFICATION CONTAINER */}
        <div id="toast-container" />
        {/* Main JavaScript File */}
      </div>
      
    </PageShell>
  );
}
