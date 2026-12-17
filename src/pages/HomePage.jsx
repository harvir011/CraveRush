import React from 'react';
import { PageShell } from '../components/PageShell.jsx';

export function HomePage() {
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
            <p className="loader-caption">Firing up the kitchens</p>
          </div>
        </div>
        {/* NAVIGATION HEADER */}
        <header>
          <input type="checkbox" id="menu-toggle" style={{display: 'none'}} />
          <nav>
            <a href="#" className="logo">CraveRush<span className="dot">.</span></a>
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
                <input type="text" id="global-search" placeholder="Search burgers, fries, drinks, desserts..." autoComplete="off" />
                <div id="search-results-dropdown" className="search-results-dropdown" />
              </div>
            </div>
            <ul className="nav-links">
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
        {/* HERO SECTION */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <p className="eyebrow">#1 fastest food delivery in town</p>
              <h1>Hot, fresh &amp; instant<br /><em>craving delivered.</em></h1>
              <p className="lede">1,000+ top chef restaurants, real-time tracking, and zero delivery fee on your first order. Satisfy your wildest cravings in under 20 minutes.</p>
              <div className="hero-actions">
                <a href="menu.html" className="btn btn-solid"><i className="fa-solid fa-utensils" /> Find Food</a>
                <a href="#features" className="btn btn-ghost"><i className="fa-solid fa-circle-play" /> See how it works</a>
              </div>
              <div className="hero-stats">
                <div><strong>50+</strong><span>Restaurants</span></div>
                <div><strong>20 min</strong><span>Avg delivery</span></div>
                <div><strong>4.8★</strong><span>50K+ reviews</span></div>
                <div><strong>10K+</strong><span>Orders</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="orbit-badges">
                <div className="orbit-item" style={{'--angle': '0deg'}}><span className="orbit-emoji">🔥</span></div>
                <div className="orbit-item" style={{'--angle': '60deg'}}><span className="orbit-emoji">🍕</span></div>
                <div className="orbit-item" style={{'--angle': '120deg'}}><span className="orbit-emoji">🍣</span></div>
                <div className="orbit-item" style={{'--angle': '180deg'}}><span className="orbit-emoji">🥤</span></div>
                <div className="orbit-item" style={{'--angle': '240deg'}}><span className="orbit-emoji">🍰</span></div>
                <div className="orbit-item" style={{'--angle': '300deg'}}><span className="orbit-emoji">🌯</span></div>
              </div>
              <div className="hero-circle">
                <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" alt="Gourmet bacon cheeseburger" />
              </div>
              <div className="floating-badge badge-1">
                <div className="badge-avatar">🔥</div>
                <div><strong>Fired up 3 min ago</strong><span>Still smoking hot</span></div>
              </div>
              <div className="floating-badge badge-2">
                <div className="badge-avatar">🛵</div>
                <div><strong>Rider Alex is close</strong><span>ETA 4 minutes</span></div>
              </div>
            </div>
          </div>
        </section>
        {/* PROMO BANNER */}
        <div className="promo-band">
          <div className="wrap">
            <p><strong>Get 50% OFF</strong> + free delivery on orders above ₹499.</p>
            <p>Use promo code <span className="code-pill">CRAVE50</span> or <span className="code-pill">WELCOME100</span> at checkout.</p>
          </div>
        </div>
        {/* BROWSE RESTAURANTS / FOOD ITEMS (two separate catalog pages) */}
        <section className="section" id="restaurants" style={{paddingTop: 20}}>
          <div className="wrap">
            <div className="discover-band">
              <div className="discover-copy">
                <p className="eyebrow">1,000+ dishes, 50+ kitchens</p>
                <h2>Hungry? Browse every restaurant &amp; dish in one place.</h2>
                <p>McDonald's, KFC, Domino's, Subway, Starbucks, Biryani By Kilo &amp; more — explore by kitchen, or filter every dish by cuisine, veg/non-veg, and category.</p>
              </div>
              <div className="discover-cards">
                <a href="restaurants.html" className="discover-card">
                  <span className="discover-card-icon">🏬</span>
                  <span className="discover-card-title">Restaurants</span>
                  <span className="discover-card-sub">50+ verified kitchens</span>
                </a>
                <a href="menu.html" className="discover-card">
                  <span className="discover-card-icon">🍽️</span>
                  <span className="discover-card-title">Food Items</span>
                  <span className="discover-card-sub">1,000+ dishes &amp; drinks</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* FEATURES SECTION */}
        <section className="section" id="features">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">The CraveRush Difference</p>
                <h2>Built for hungry people, delivered in flash time.</h2>
              </div>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon gradient-1"><i className="fa-solid fa-bolt" /></div>
                <h3>20-Min Guarantee</h3>
                <p>If your food takes longer than 20 minutes from checkout, your entire meal is 100% free.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon gradient-2"><i className="fa-solid fa-temperature-arrow-up" /></div>
                <h3>Thermal Lock Packaging</h3>
                <p>Specially engineered thermal insulation keeps hot pizzas piping hot and ice cream icy cold.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon gradient-3"><i className="fa-solid fa-shield-halved" /></div>
                <h3>Safety First Certified</h3>
                <p>100% sealed tamper-proof delivery, temperature-checked riders, and contactless hand-offs.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon gradient-4"><i className="fa-solid fa-wand-magic-sparkles" /></div>
                <h3>CravePass VIP Perks</h3>
                <p>Subscribe for ₹149/mo to unlock unlimited zero delivery fees and exclusive secret menu drops.</p>
              </div>
            </div>
          </div>
        </section>
        {/* TESTIMONIALS SECTION */}
        <section className="section" id="reviews">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Testimonials</p>
                <h2>Loved by 100,000+ food lovers.</h2>
              </div>
              <a href="reviews.html" className="btn btn-ghost btn-sm">See All Reviews &amp; Write Yours →</a>
            </div>
            <div className="reviews-grid">
              <div className="review-card">
                <span className="stars">★★★★★</span>
                <p>"CraveRush delivered my wood-fired Margherita pizza &amp; Peri Peri fries in 14 minutes. Hot, crisp and cheese bubbling!"</p>
                <div className="reviewer">
                  <div><strong>Saanvi Madaan</strong><span>Chandigarh</span></div>
                </div>
              </div>
              <div className="review-card">
                <span className="stars">★★★★★</span>
                <p>"The app interface is so sleek and fast. Added Maharaja Mac, cold coffee &amp; choco lava cake with CRAVE50 — super fast delivery!"</p>
                <div className="reviewer">
                  <div><strong>Rahul Sharma</strong><span>Mumbai</span></div>
                </div>
              </div>
              <div className="review-card">
                <span className="stars">★★★★★</span>
                <p>"Late night cravings saved! Ordered Dum Biryani &amp; Kulfi at 1 AM and got fresh clay handi in 18 minutes."</p>
                <div className="reviewer">
                  <div><strong>Pankaj Kumar</strong><span>Delhi NCR</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* APP PROMO BAND */}
        <section className="section" id="app" style={{paddingTop: 0}}>
          <div className="wrap">
            <div className="app-band">
              <div>
                <p className="eyebrow" style={{color: 'var(--gold)'}}>On your phone</p>
                <h2>Get 60% off your first app order.</h2>
                <p>Download the CraveRush app for iOS and Android. Unlock live driver updates, exclusive secret menu items, and 1-tap checkout.</p>
                <div className="app-buttons">
                  <a href="#" data-app="iOS"><i className="fa-brands fa-apple" /> Download for iOS</a>
                  <a href="#" data-app="Android"><i className="fa-brands fa-google-play" /> Download for Android</a>
                </div>
              </div>
              <div style={{fontSize: 110, lineHeight: 1}}>📱</div>
            </div>
          </div>
        </section>
        {/* FOOTER */}
        <footer>
          <div className="wrap">
            <div className="footer-grid">
              <div className="footer-brand">
                <a href="#" className="logo">CraveRush<span className="dot">.</span></a>
                <p>Delivering culinary happiness in under 20 minutes. Freshness guaranteed, zero compromise.</p>
              </div>
              <div className="footer-col">
                <h4>Discover</h4>
                <ul>
                  <li><a href="restaurants.html">Top Restaurants</a></li>
                  <li><a href="menu.html">Popular Menu</a></li>
                  <li><a href="about.html#cravepass">CravePass Membership</a></li>
                  <li><a href="#features">20-Min Guarantee</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Partner With Us</h4>
                <ul>
                  <li><a href="#" data-partner="restaurant">Add your restaurant</a></li>
                  <li><a href="#" data-partner="rider">Become a rider</a></li>
                  <li><a href="#" data-partner="business">CraveRush for Business</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Support</h4>
                <ul>
                  <li><a href="about.html#help">Help Centre</a></li>
                  <li><a href="orders.html">Track Active Order</a></li>
                  <li><a href="about.html#contact">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 CraveRush Inc. All rights reserved.</span>
              <span>Made with ❤️ for hungry cities.</span>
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
              <p style={{fontSize: '13.5px', marginTop: 6}}>Add delicious dishes, sides, drinks, or desserts from the menu.</p>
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
        {/* AUTH MODAL (SIGN IN / SIGN UP) */}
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
