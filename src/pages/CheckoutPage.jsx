import React from 'react';
import { PageShell } from '../components/PageShell.jsx';

export function CheckoutPage() {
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
            <p className="loader-caption">Preparing your checkout</p>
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
            <ul className="nav-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="restaurants.html">Restaurants</a></li>
              <li><a href="menu.html">Food Items</a></li>
              <li><a href="orders.html">Orders</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="reviews.html">Reviews</a></li>
            </ul>
            <div className="nav-cta">
              <input type="checkbox" id="theme-toggle" className="theme-toggle-input" />
              <label htmlFor="theme-toggle" className="theme-toggle" aria-label="Toggle dark mode">
                <i className="fa-solid fa-sun theme-icon theme-icon-sun" />
                <i className="fa-solid fa-moon theme-icon theme-icon-moon" />
                <span className="theme-toggle-knob" />
              </label>
              <span id="cart-badge" className="cart-count-pill" aria-label="Items in your bag">0</span>
              <a href="menu.html" className="btn btn-solid btn-sm">Add Items</a>
              <label htmlFor="menu-toggle" className="burger" aria-label="Open navigation menu">
                <i className="fa-solid fa-bars" />
              </label>
            </div>
          </nav>
        </header>
        {/* CHECKOUT CONTENT */}
        <form id="checkout-form" data-inline-submit="handlePlaceOrder(event)">
          <div className="checkout-wrap">
            <div className="checkout-header-bar">
              <p className="eyebrow">Almost there</p>
              <h1>Secure Checkout</h1>
            </div>
            {/* 1. DELIVERY ADDRESS */}
            <div className="checkout-card">
              <div className="checkout-card-title"><i className="fa-solid fa-map-location-dot" /> 1. Delivery Address</div>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" id="co-fullname" className="form-control" placeholder="e.g. Michelle Sharma" required />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input type="tel" id="co-mobile" className="form-control" placeholder="e.g. 9876543210" maxLength={10} required />
                </div>
              </div>
              <div className="form-group">
                <label>House / Flat / Building *</label>
                <input type="text" id="co-house" className="form-control" placeholder="e.g. Flat 402, Block B, Silver Crest" required />
              </div>
              <div className="form-group">
                <label>Street / Area *</label>
                <input type="text" id="co-street" className="form-control" placeholder="e.g. Sector 17-C, Near Main Market" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Landmark (Optional)</label>
                  <input type="text" id="co-landmark" className="form-control" placeholder="e.g. Opposite State Bank" />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <input type="text" id="co-city" className="form-control" placeholder="e.g. Chandigarh" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>State *</label>
                  <input type="text" id="co-state" className="form-control" placeholder="e.g. Punjab" required />
                </div>
                <div className="form-group">
                  <label>Pincode *</label>
                  <input type="text" id="co-pincode" className="form-control" placeholder="e.g. 160017" maxLength={6} required />
                </div>
              </div>
              <label className="checkbox-row">
                <input type="checkbox" id="co-save-address" defaultChecked />
                Save this address for future orders
              </label>
            </div>
            {/* 2. DELIVERY SPEED */}
            <div className="checkout-card">
              <div className="checkout-card-title"><i className="fa-solid fa-truck-fast" /> 2. Delivery Speed</div>
              <div className="option-grid">
                <label className="option-card">
                  <input type="radio" name="delivery-speed" defaultValue="standard" defaultChecked />
                  <span className="option-card-title"><i className="fa-solid fa-truck" /> Standard Delivery</span>
                  <span className="option-card-sub">Estimated Delivery: 25-35 mins</span>
                  <span className="option-card-price">₹49</span>
                </label>
                <label className="option-card">
                  <input type="radio" name="delivery-speed" defaultValue="express" />
                  <span className="option-card-title"><i className="fa-solid fa-bolt" /> Express Delivery (20-Min Guarantee)</span>
                  <span className="option-card-sub">Estimated Delivery: 15-20 mins</span>
                  <span className="option-card-price">₹89</span>
                </label>
              </div>
            </div>
            {/* 3. PAYMENT METHOD */}
            <div className="checkout-card">
              <div className="checkout-card-title"><i className="fa-solid fa-credit-card" /> 3. Payment Method</div>
              <div className="option-grid cols-3">
                <label className="option-card">
                  <input type="radio" name="payment-method" defaultValue="cod" defaultChecked />
                  <span className="option-card-title"><i className="fa-solid fa-money-bill-wave" /> Cash on Delivery</span>
                  <span className="option-card-sub">Pay in cash or scan QR code on delivery</span>
                </label>
                <label className="option-card">
                  <input type="radio" name="payment-method" defaultValue="upi" />
                  <span className="option-card-title"><i className="fa-solid fa-mobile-screen-button" /> UPI / Net Banking</span>
                  <span className="option-card-sub">Pay instantly using GPay, PhonePe, or BHIM</span>
                </label>
                <label className="option-card">
                  <input type="radio" name="payment-method" defaultValue="card" />
                  <span className="option-card-title"><i className="fa-regular fa-credit-card" /> Credit / Debit Card</span>
                  <span className="option-card-sub">Visa, Mastercard, RuPay &amp; Amex accepted</span>
                </label>
              </div>
            </div>
            {/* ORDER SUMMARY */}
            <div className="checkout-card">
              <div className="checkout-card-title"><i className="fa-solid fa-receipt" /> Order Summary</div>
              <span className="checkout-restaurant-tag">Ordering From</span>
              <h4 className="checkout-restaurant-name" id="checkout-restaurant-name">—</h4>
              <div id="checkout-items">{/* Rendered dynamically by JS */}</div>
              <div style={{marginTop: 18}}>
                <div className="bill-row">
                  <span>Subtotal</span>
                  <span id="co-subtotal">₹0</span>
                </div>
                <div className="bill-row discount" id="co-discount-row" style={{display: 'none'}}>
                  <span>Promo Discount</span>
                  <span id="co-discount">-₹0</span>
                </div>
                <div className="bill-row">
                  <span>Delivery Fee</span>
                  <span id="co-delivery-fee">₹0</span>
                </div>
                <div className="bill-row">
                  <span>Platform Fee</span>
                  <span id="co-platform-fee">₹0</span>
                </div>
                <div className="bill-row">
                  <span>Taxes &amp; GST (5%)</span>
                  <span id="co-taxes">₹0</span>
                </div>
                <div className="bill-row total">
                  <span>Total to Pay</span>
                  <span id="co-total">₹0</span>
                </div>
              </div>
              <button type="submit" className="checkout-btn">
                <span>Place Order &amp; Pay</span>
                <i className="fa-solid fa-lock" />
              </button>
            </div>
          </div>
        </form>
        {/* FOOTER */}
        <footer>
          <div className="wrap">
            <div className="footer-bottom">
              <span>© 2026 CraveRush Inc. All rights reserved.</span>
              <a href="index.html" style={{color: 'var(--chili)', fontWeight: 600}}>Back to Homepage →</a>
            </div>
          </div>
        </footer>
        {/* CART DRAWER (kept in DOM so shared cart logic in app.js works, not opened on this page) */}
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
            <div id="cart-items-container" />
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
          <div className="modal-content" id="tracking-modal-content" />
        </div>
        {/* TOAST NOTIFICATION CONTAINER */}
        <div id="toast-container" />
        {/* Main JavaScript File */}
      </div>
      
    </PageShell>
  );
}
