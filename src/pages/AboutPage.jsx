import React, { useEffect } from 'react';
import { PageShell } from '../components/PageShell.jsx';

export function AboutPage() {
  useEffect(() => {
    // A previously opened drawer/modal can leave an inline scroll lock behind
    // during development navigation. About is a full page, so always enter it
    // with a clean overlay state and normal document scrolling.
    document.body.style.removeProperty('overflow');
    document.documentElement.style.removeProperty('overflow');
    document
      .querySelectorAll('.modal-overlay.active, .cart-drawer.active, .cart-drawer-overlay.active')
      .forEach((element) => element.classList.remove('active'));

    return () => {
      document.body.style.removeProperty('overflow');
      document.documentElement.style.removeProperty('overflow');
    };
  }, []);

  return (
    <PageShell>
      <div>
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
                <input type="text" id="global-search" placeholder="Search burgers, fries, drinks, desserts..." autoComplete="off" />
                <div id="search-results-dropdown" className="search-results-dropdown" />
              </div>
            </div>
            <ul className="nav-links">
              <li><a href="restaurants.html">Restaurants</a></li>
              <li><a href="menu.html">Food Items</a></li>
              <li><a href="orders.html">Orders</a></li>
              <li><a href="about.html" className="active">About Us</a></li>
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
        {/* ABOUT HERO */}
        <section className="section">
          <div className="wrap">
            <div className="about-hero" style={{paddingTop: 40}}>
              <p className="eyebrow">Our Story &amp; Mission</p>
              <h1 style={{fontSize: 48, margin: '16px 0 20px'}}>Redefining Food Delivery with 20-Minute Flash Speed.</h1>
              <p>CraveRush was founded with a singular promise: to connect food lovers with their favorite restaurant meals piping hot, impossibly fresh, and faster than anyone else.</p>
            </div>
            <div className="stats-grid" style={{marginTop: 40}}>
              <div className="stat-card">
                <strong>18m</strong>
                <span>Average Delivery Time</span>
              </div>
              <div className="stat-card">
                <strong>1000+</strong>
                <span>Verified Kitchen Partners</span>
              </div>
              <div className="stat-card">
                <strong>100k+</strong>
                <span>Satisfied Customers</span>
              </div>
              <div className="stat-card">
                <strong>4.9★</strong>
                <span>Average App Rating</span>
              </div>
            </div>
          </div>
        </section>
        {/* OUR STORY (SPLIT LAYOUT) */}
        <section className="section" style={{background: 'var(--card)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
          <div className="wrap">
            <div className="story-split">
              <div>
                <p className="eyebrow">How It Started</p>
                <h2>Three friends, one scooter, and a very impatient appetite.</h2>
                <p>It started in 2021 with a shared frustration: great restaurant food almost always arrived cold, soggy, or hours late. So we rebuilt delivery from the ground up — our own dispatch engine, our own insulated packaging, and a rider network trained to treat every bag like it's their own dinner.</p>
                <p>Today CraveRush operates across dozens of neighborhoods and works with over a thousand kitchen partners, but the promise hasn't changed: real food, from real kitchens, at real speed. We hand-pick every restaurant partner, audit their kitchens monthly, and give riders smart routing so your order takes the fastest possible path from stove to doorstep.</p>
                <p>Whether it's a 2am biryani craving or a Sunday morning coffee run, CraveRush exists to make "hungry" a very short-lived problem.</p>
              </div>
              <img className="story-photo" src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=900&q=80" alt="Chef plating food in a partner kitchen" data-inline-error="this.onerror%3Dnull%3Bthis.src%3D'data%3Aimage%2Fsvg%2Bxml%2C%253Csvg%2520xmlns%253D%2527http%253A%2F%2Fwww.w3.org%2F2000%2Fsvg%2527%2520viewBox%253D%25270%25200%2520400%2520300%2527%253E%253Crect%2520width%253D%2527400%2527%2520height%253D%2527300%2527%2520fill%253D%2527%2523FFF7E4%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252752%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25276%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252728%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25273%2527%2F%253E%253Cline%2520x1%253D%2527150%2527%2520y1%253D%2527190%2527%2520x2%253D%2527250%2527%2520y2%253D%2527190%2527%2520stroke%253D%2527%2523C6432B%2527%2520stroke-width%253D%25274%2527%2520stroke-linecap%253D%2527round%2527%2F%253E%253Ctext%2520x%253D%2527200%2527%2520y%253D%2527230%2527%2520font-family%253D%2527Arial%252C%2520sans-serif%2527%2520font-size%253D%252715%2527%2520fill%253D%2527%25236b715e%2527%2520text-anchor%253D%2527middle%2527%253EImage%2520unavailable%253C%2Ftext%253E%253C%2Fsvg%253E'%3B" />
            </div>
          </div>
        </section>
        {/* MISSION & VISION */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">What Drives Us</p>
                <h2>Mission &amp; Vision</h2>
              </div>
            </div>
            <div className="mv-grid">
              <div className="mv-card">
                <div className="mv-icon"><i className="fa-solid fa-bullseye" /></div>
                <h3>Our Mission</h3>
                <p>To make restaurant-quality food accessible within 20 minutes of ordering, anywhere in the city — without compromising on temperature, freshness, or the dignity of the riders and kitchens that make it possible.</p>
              </div>
              <div className="mv-card">
                <div className="mv-icon"><i className="fa-solid fa-eye" /></div>
                <h3>Our Vision</h3>
                <p>A future where "delivery food" and "fresh food" mean the same thing — where every neighborhood has instant access to the city's best kitchens, powered by a fully electric, zero-emission fleet.</p>
              </div>
            </div>
          </div>
        </section>
        {/* MILESTONES / TIMELINE */}
        <section className="section" style={{background: 'var(--card)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
          <div className="wrap">
            <div className="section-head" style={{justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center'}}>
              <p className="eyebrow">Milestones</p>
              <h2>From one scooter to a citywide network.</h2>
            </div>
            <div className="milestones-timeline" style={{marginTop: 40}}>
              <div className="milestone-item">
                <span className="milestone-year">2021</span>
                <h4>CraveRush is founded</h4>
                <p>Three friends launch CraveRush in Chandigarh with a single scooter, a handful of restaurant partners, and a promise: 20 minutes or your money back.</p>
              </div>
              <div className="milestone-item">
                <span className="milestone-year">2022</span>
                <h4>Expansion to 5 cities</h4>
                <p>Smart dispatch routing goes live, cutting average delivery time from 34 minutes to under 20 across every launch city.</p>
              </div>
              <div className="milestone-item">
                <span className="milestone-year">2023</span>
                <h4>100% electric fleet</h4>
                <p>CraveRush retires its last combustion-engine scooter, becoming one of the first fully electric food delivery fleets in the region.</p>
              </div>
              <div className="milestone-item">
                <span className="milestone-year">2024</span>
                <h4>1,000+ kitchen partners</h4>
                <p>Monthly hygiene and quality audits become mandatory for every partner restaurant, crossing the 1,000-partner mark.</p>
              </div>
              <div className="milestone-item">
                <span className="milestone-year">2025</span>
                <h4>CravePass membership launches</h4>
                <p>Free delivery, exclusive discounts, and priority dispatch roll out to CraveRush's most loyal customers.</p>
              </div>
              <div className="milestone-item">
                <span className="milestone-year">2026</span>
                <h4>100,000+ happy customers</h4>
                <p>CraveRush crosses 100k satisfied customers and a 4.9★ average rating, with the 20-minute guarantee still going strong.</p>
              </div>
            </div>
          </div>
        </section>
        {/* VALUES SECTION */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Pillars of Excellence</p>
                <h2>Why CraveRush stands out in every bite.</h2>
              </div>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon gradient-1"><i className="fa-solid fa-stopwatch" /></div>
                <h3>Lightning 20-Min Delivery</h3>
                <p>Our smart dispatch algorithms route your order to the nearest partner kitchen &amp; closest rider instantly.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon gradient-2"><i className="fa-solid fa-box" /></div>
                <h3>Thermal Insulation Pods</h3>
                <p>Food stays fresh out of the oven. Hot meals stay steaming hot and ice-cold shakes remain frozen.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon gradient-3"><i className="fa-solid fa-leaf" /></div>
                <h3>100% Eco Electric Fleet</h3>
                <p>We are proud to run a zero-emission delivery fleet powered by high-speed electric scooters.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon gradient-4"><i className="fa-solid fa-medal" /></div>
                <h3>Quality Checked Kitchens</h3>
                <p>Every restaurant undergoes monthly hygiene, ingredient quality, and kitchen safety certifications.</p>
              </div>
            </div>
          </div>
        </section>
        {/* TEAM SECTION (LAST CONTENT SECTION) */}
        <section className="section" style={{background: 'var(--card)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">The People Behind CraveRush</p>
                <h2>Meet the team on a mission to beat the clock.</h2>
              </div>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <img className="team-photo" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Arjun Malhotra" data-inline-error="this.onerror%3Dnull%3Bthis.src%3D'data%3Aimage%2Fsvg%2Bxml%2C%253Csvg%2520xmlns%253D%2527http%253A%2F%2Fwww.w3.org%2F2000%2Fsvg%2527%2520viewBox%253D%25270%25200%2520400%2520300%2527%253E%253Crect%2520width%253D%2527400%2527%2520height%253D%2527300%2527%2520fill%253D%2527%2523FFF7E4%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252752%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25276%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252728%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25273%2527%2F%253E%253Cline%2520x1%253D%2527150%2527%2520y1%253D%2527190%2527%2520x2%253D%2527250%2527%2520y2%253D%2527190%2527%2520stroke%253D%2527%2523C6432B%2527%2520stroke-width%253D%25274%2527%2520stroke-linecap%253D%2527round%2527%2F%253E%253Ctext%2520x%253D%2527200%2527%2520y%253D%2527230%2527%2520font-family%253D%2527Arial%252C%2520sans-serif%2527%2520font-size%253D%252715%2527%2520fill%253D%2527%25236b715e%2527%2520text-anchor%253D%2527middle%2527%253EImage%2520unavailable%253C%2Ftext%253E%253C%2Fsvg%253E'%3B" />
                <div className="team-card-body">
                  <h3>Arjun Malhotra</h3>
                  <span className="team-role">Founder &amp; CEO</span>
                </div>
              </div>
              <div className="team-card">
                <img className="team-photo" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Priya Nair" data-inline-error="this.onerror%3Dnull%3Bthis.src%3D'data%3Aimage%2Fsvg%2Bxml%2C%253Csvg%2520xmlns%253D%2527http%253A%2F%2Fwww.w3.org%2F2000%2Fsvg%2527%2520viewBox%253D%25270%25200%2520400%2520300%2527%253E%253Crect%2520width%253D%2527400%2527%2520height%253D%2527300%2527%2520fill%253D%2527%2523FFF7E4%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252752%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25276%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252728%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25273%2527%2F%253E%253Cline%2520x1%253D%2527150%2527%2520y1%253D%2527190%2527%2520x2%253D%2527250%2527%2520y2%253D%2527190%2527%2520stroke%253D%2527%2523C6432B%2527%2520stroke-width%253D%25274%2527%2520stroke-linecap%253D%2527round%2527%2F%253E%253Ctext%2520x%253D%2527200%2527%2520y%253D%2527230%2527%2520font-family%253D%2527Arial%252C%2520sans-serif%2527%2520font-size%253D%252715%2527%2520fill%253D%2527%25236b715e%2527%2520text-anchor%253D%2527middle%2527%253EImage%2520unavailable%253C%2Ftext%253E%253C%2Fsvg%253E'%3B" />
                <div className="team-card-body">
                  <h3>Priya Nair</h3>
                  <span className="team-role">Head of Culinary Partnerships</span>
                </div>
              </div>
              <div className="team-card">
                <img className="team-photo" src="https://randomuser.me/api/portraits/men/67.jpg" alt="Rohan Kapoor" data-inline-error="this.onerror%3Dnull%3Bthis.src%3D'data%3Aimage%2Fsvg%2Bxml%2C%253Csvg%2520xmlns%253D%2527http%253A%2F%2Fwww.w3.org%2F2000%2Fsvg%2527%2520viewBox%253D%25270%25200%2520400%2520300%2527%253E%253Crect%2520width%253D%2527400%2527%2520height%253D%2527300%2527%2520fill%253D%2527%2523FFF7E4%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252752%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25276%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252728%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25273%2527%2F%253E%253Cline%2520x1%253D%2527150%2527%2520y1%253D%2527190%2527%2520x2%253D%2527250%2527%2520y2%253D%2527190%2527%2520stroke%253D%2527%2523C6432B%2527%2520stroke-width%253D%25274%2527%2520stroke-linecap%253D%2527round%2527%2F%253E%253Ctext%2520x%253D%2527200%2527%2520y%253D%2527230%2527%2520font-family%253D%2527Arial%252C%2520sans-serif%2527%2520font-size%253D%252715%2527%2520fill%253D%2527%25236b715e%2527%2520text-anchor%253D%2527middle%2527%253EImage%2520unavailable%253C%2Ftext%253E%253C%2Fsvg%253E'%3B" />
                <div className="team-card-body">
                  <h3>Rohan Kapoor</h3>
                  <span className="team-role">Chief Logistics Officer</span>
                </div>
              </div>
              <div className="team-card">
                <img className="team-photo" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Simran Kaur" data-inline-error="this.onerror%3Dnull%3Bthis.src%3D'data%3Aimage%2Fsvg%2Bxml%2C%253Csvg%2520xmlns%253D%2527http%253A%2F%2Fwww.w3.org%2F2000%2Fsvg%2527%2520viewBox%253D%25270%25200%2520400%2520300%2527%253E%253Crect%2520width%253D%2527400%2527%2520height%253D%2527300%2527%2520fill%253D%2527%2523FFF7E4%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252752%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25276%2527%2F%253E%253Ccircle%2520cx%253D%2527200%2527%2520cy%253D%2527125%2527%2520r%253D%252728%2527%2520fill%253D%2527none%2527%2520stroke%253D%2527%2523E8A93A%2527%2520stroke-width%253D%25273%2527%2F%253E%253Cline%2520x1%253D%2527150%2527%2520y1%253D%2527190%2527%2520x2%253D%2527250%2527%2520y2%253D%2527190%2527%2520stroke%253D%2527%2523C6432B%2527%2520stroke-width%253D%25274%2527%2520stroke-linecap%253D%2527round%2527%2F%253E%253Ctext%2520x%253D%2527200%2527%2520y%253D%2527230%2527%2520font-family%253D%2527Arial%252C%2520sans-serif%2527%2520font-size%253D%252715%2527%2520fill%253D%2527%25236b715e%2527%2520text-anchor%253D%2527middle%2527%253EImage%2520unavailable%253C%2Ftext%253E%253C%2Fsvg%253E'%3B" />
                <div className="team-card-body">
                  <h3>Simran Kaur</h3>
                  <span className="team-role">Head of Customer Experience</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CRAVEPASS MEMBERSHIP */}
        <section className="section" id="cravepass">
          <div className="wrap">
            <div className="section-head" style={{justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center'}}>
              <p className="eyebrow">CravePass</p>
              <h2>One small subscription. Free delivery on every order.</h2>
            </div>
            <div className="pass-grid">
              <div className="pass-card">
                <h3>Monthly</h3>
                <div className="pass-price">₹149<span>/month</span></div>
                <ul><li>Free standard delivery</li><li>Secret menu drops</li><li>Cancel anytime</li></ul>
                <button type="button" className="btn btn-ghost" data-pass="monthly">Get Monthly Pass</button>
              </div>
              <div className="pass-card pass-featured">
                <span className="pass-ribbon">Best value</span>
                <h3>Yearly</h3>
                <div className="pass-price">₹999<span>/year</span></div>
                <ul><li>Everything in Monthly</li><li>Save ₹789 a year</li><li>Priority dispatch</li></ul>
                <button type="button" className="btn btn-solid" data-pass="yearly">Get Yearly Pass</button>
              </div>
            </div>
            <p id="pass-status" className="pass-status" />
          </div>
        </section>
        {/* HELP CENTRE / FAQ */}
        <section className="section" id="help" style={{background: 'var(--card)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
          <div className="wrap">
            <div className="section-head" style={{justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center'}}>
              <p className="eyebrow">Help Centre</p>
              <h2>Frequently asked questions</h2>
            </div>
            <div className="faq-search"><i className="fa-solid fa-magnifying-glass" /><input type="text" id="faq-search" className="form-control" placeholder="Search help topics..." autoComplete="off" /></div>
            <div className="faq-list" id="faq-list">
              <div className="faq-item"><button type="button" className="faq-q">How do I track my order?<i className="fa-solid fa-chevron-down" /></button><div className="faq-a"><p>Open the <a href="orders.html">Orders</a> page and press Track on your current order. The status moves from Placed to Preparing, On the Way and Delivered.</p></div></div>
              <div className="faq-item"><button type="button" className="faq-q">Which coupon codes can I use?<i className="fa-solid fa-chevron-down" /></button><div className="faq-a"><p>CRAVE50 gives 50% off (up to ₹150) on orders of ₹199 or more. WELCOME100 gives a flat ₹100 off. Apply them in your food bag.</p></div></div>
              <div className="faq-item"><button type="button" className="faq-q">Can I cancel my order?<i className="fa-solid fa-chevron-down" /></button><div className="faq-a"><p>Yes, while the kitchen is still receiving or preparing it. Go to Orders and press Cancel. Wallet payments are refunded to CraveCash instantly.</p></div></div>
              <div className="faq-item"><button type="button" className="faq-q">What payment methods are accepted?<i className="fa-solid fa-chevron-down" /></button><div className="faq-a"><p>Cash on delivery, UPI, credit/debit cards and your CraveCash wallet.</p></div></div>
              <div className="faq-item"><button type="button" className="faq-q">How much is delivery?<i className="fa-solid fa-chevron-down" /></button><div className="faq-a"><p>Standard delivery is ₹49, and free above ₹499 or with CravePass. Express (15-20 min) is ₹89.</p></div></div>
              <div className="faq-item"><button type="button" className="faq-q">How do I add money to my wallet?<i className="fa-solid fa-chevron-down" /></button><div className="faq-a"><p>Sign in, open your account (top right), choose the Wallet tab and pick an amount.</p></div></div>
            </div>
            <p id="faq-empty" className="faq-empty" style={{display: 'none'}}>No matching topics. Send us a message below and we will help.</p>
          </div>
        </section>
        {/* CONTACT US */}
        <section className="section" id="contact">
          <div className="wrap">
            <div className="section-head" style={{justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center'}}>
              <p className="eyebrow">Contact Us</p>
              <h2>Still stuck? Talk to a human.</h2>
            </div>
            <form id="contact-form" className="contact-form" noValidate>
              <div className="contact-row">
                <div className="form-group"><label>Your name</label><input type="text" id="contact-name" className="form-control" placeholder="e.g. Michelle Sharma" /></div>
                <div className="form-group"><label>Email</label><input type="email" id="contact-email" className="form-control" placeholder="name@domain.com" /></div>
              </div>
              <div className="form-group"><label>Topic</label>
                <select id="contact-topic" className="form-control"><option>Order issue</option><option>Payment or refund</option><option>Account help</option><option>Feedback</option><option>Other</option></select>
              </div>
              <div className="form-group"><label>Message</label><textarea id="contact-message" className="form-control" rows={4} placeholder="How can we help?" defaultValue={""} /></div>
              <button type="submit" className="btn btn-solid" style={{width: '100%'}}>Send message</button>
            </form>
          </div>
        </section>
        {/* CTA BAND */}
        <section className="section">
          <div className="wrap">
            <div className="app-band">
              <div>
                <h2>Hungry? Your meal is just 20 minutes away.</h2>
                <p>Browse top famous restaurants like McDonald's, KFC, Domino's, Subway, Starbucks and more.</p>
                <div className="app-buttons">
                  <a href="menu.html" className="btn btn-solid" style={{background: 'var(--paper)', color: 'var(--leaf)', border: 'none'}}>Order Now</a>
                </div>
              </div>
              <div style={{fontSize: 100, lineHeight: 1}}>🍔</div>
            </div>
          </div>
        </section>
        {/* FOOTER */}
        <footer>
          <div className="wrap">
            <div className="footer-bottom">
              <span>© 2026 CraveRush Inc. All rights reserved.</span>
              <a href="index.html" style={{color: 'var(--chili)', fontWeight: 600}}>Back to CraveRush Homepage →</a>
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
