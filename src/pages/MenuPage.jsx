import React from 'react';
import { PageShell } from '../components/PageShell.jsx';

export function MenuPage() {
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
            <p className="loader-caption">Loading food items</p>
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
              <li><a href="menu.html" className="active">Food Items</a></li>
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
              <button id="open-cart-btn" className="cart-btn" aria-label="Cart">
                <i className="fa-solid fa-bag-shopping" />
                <span id="cart-badge" className="cart-badge">0</span>
              </button>
              <div id="user-profile-container">
                {/* Populated by JS */}
              </div>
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
              <p className="eyebrow">Explore Full Catalog</p>
              <h1 style={{fontSize: 42, margin: '12px 0'}}>All Food Items</h1>
              <p>1,000+ dishes, sides, drinks &amp; desserts from McDonald's, KFC, Burger King, Domino's, Subway, Haldiram's, Starbucks, Biryani By Kilo &amp; more. Looking for a specific kitchen instead? <a href="restaurants.html" style={{color: 'var(--chili)', fontWeight: 600}}>Browse Restaurants →</a></p>
            </div>
          </div>
        </section>
        {/* FULL DISH CATALOG */}
        <section className="section" id="menu" style={{paddingTop: 20}}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Full Food Catalog</p>
                <h2>All Popular Dishes, Sides, Drinks &amp; Desserts</h2>
              </div>
            </div>
            {/* Filter Bar */}
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 24}}>
              <div className="category-bar" style={{marginBottom: 0}}>
                <span className="cat-pill active" data-cat="All items">All items</span>
                <span className="cat-pill" data-cat="Gourmet Burgers">Burgers</span>
                <span className="cat-pill" data-cat="Artisanal Pizza">Pizza</span>
                <span className="cat-pill" data-cat="Sides & Starters">🍟 Sides &amp; Starters</span>
                <span className="cat-pill" data-cat="Refreshers & Drinks">🥤 Drinks &amp; Shakes</span>
                <span className="cat-pill" data-cat="Desserts">🍰 Desserts &amp; Sweets</span>
                <span className="cat-pill" data-cat="Fresh Sushi">Fresh Sushi</span>
                <span className="cat-pill" data-cat="Healthy Bowls">Healthy Bowls</span>
                <span className="cat-pill" data-cat="Indian & Curry">Indian &amp; Curry</span>
                <span className="cat-pill" data-cat="Biryani">Biryani</span>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <label style={{fontSize: 13, fontWeight: 600, color: 'var(--muted-1)'}}>Diet Filter:</label>
                <select id="veg-toggle" className="form-control" style={{width: 'auto', padding: '6px 14px', borderRadius: 100, fontSize: 13}}>
                  <option value="all">All Items</option>
                  <option value="veg">🟢 Veg Only</option>
                  <option value="nonveg">🔴 Non-Veg Only</option>
                </select>
              </div>
            </div>
            <div className="dish-grid" id="dish-container">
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
              {/* Shown when a user is already signed in */}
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
