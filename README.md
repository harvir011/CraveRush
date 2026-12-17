<div align="center">

# 🍔 CraveRush

### Hot, fresh & instant cravings delivered.

Explore the menu. Find a restaurant. Build your bag. Enjoy the rush.

[![Live demo](https://img.shields.io/badge/Explore_the_live_demo-FF5A36?style=for-the-badge&logo=vercel&logoColor=white)](https://crave-rush.vercel.app/)
[![GitHub](https://img.shields.io/badge/View_source-1F241D?style=for-the-badge&logo=github&logoColor=white)](https://github.com/harvir011/CraveRush)

<br>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

</div>

---

<p align="center">
  <img src="docs/screenshots/home-desktop.png" alt="CraveRush homepage showing the food delivery hero" width="100%">
</p>

## The experience

**CraveRush** is an interactive food ordering demo with a warm, food-first design. Browse restaurants and dishes, filter the catalog, save a cart, and take an order through a simulated checkout. The site also includes reviews, order history, and a visual tracking experience.

The current Vite/React entry point hosts the original multi-page experience in a same-origin frame. The pages and their JavaScript live in `public/legacy/`, where the cart, forms, theme, and browser storage work together.

## 📸 Screenshots

| Browse dishes | Explore restaurants |
| :---: | :---: |
| <img src="docs/screenshots/menu-desktop.png" alt="CraveRush food catalog with category filters" width="100%"> | <img src="docs/screenshots/restaurants-desktop.png" alt="CraveRush restaurant catalog" width="100%"> |

<details>
<summary><strong>See the reviews screen</strong></summary>
<br>
<img src="docs/screenshots/reviews-desktop.png" alt="CraveRush ratings and review form" width="100%">
</details>

## ✨ What you can do

| Discover | Order | Personalize |
| --- | --- | --- |
| Browse dishes and restaurants | Add items to the cart | Switch between light and dark themes |
| Filter and sort the catalog | Apply demo offers and review totals | Save cart and order history in the browser |
| Read and write demo reviews | Complete a simulated checkout | View a visual order tracking experience |

> **Demo project:** Checkout does not charge a card or send an order to a restaurant. Tracking is a frontend simulation. Browser data stays on the device where you use the site.

## 🚀 Run it locally

You need a recent version of **Node.js** and npm.

```bash
git clone https://github.com/harvir011/CraveRush.git
cd CraveRush
npm ci
npm run dev
```

Open the local URL printed by Vite, usually **http://localhost:5173**. To create a production build, run `npm run build`; to inspect that build locally, run `npm run preview`.

## 🧭 Explore the pages

| Page | What you will find |
| --- | --- |
| Home | Featured food, quick actions, and a project overview |
| Restaurants | Restaurant cards, categories, and sorting |
| Food Items | Dish cards and catalog filters |
| Orders | Demo order history and tracking |
| About Us | The CraveRush story and information |
| Reviews | Ratings, filters, and a review form |
| Checkout | Cart review and simulated order confirmation |

## 🛠️ How it is built

```text
CraveRush/
├── index.html                # Vite entry page
├── src/
│   ├── main.jsx              # React shell and same-origin frame
│   └── style.css             # Shell sizing
├── public/legacy/
│   ├── index.html            # Food discovery homepage
│   ├── menu.html             # Food catalog
│   ├── restaurants.html      # Restaurant catalog
│   ├── checkout.html         # Demo checkout
│   ├── orders.html           # Order history and tracking
│   ├── reviews.html          # Ratings and reviews
│   ├── about.html            # About page
│   ├── app.js                # Catalog, cart, orders, and interactions
│   └── style.css             # Main site design
├── docs/screenshots/         # Real screenshots of the running app
└── package.json
```

The frontend uses JavaScript Promises for simulated catalog loading and checkout, and `localStorage` for data such as the cart, orders, reviews, and theme. There is no production backend, database, payment method (of any types) , or live delivery services.

---

<div align="center">

### Hungry yet? Find your next favorite bite. 

[Open CraveRush](https://crave-rush.vercel.app/) · [Browse the source](https://github.com/harvir011/CraveRush)

</div>
