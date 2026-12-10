# 🍔 CraveRush

### Your cravings. One click away. ⚡

**Discover. Choose. Crave. Rush.**

A modern, responsive food ordering website designed to make discovering food, exploring restaurants, and managing orders simple, interactive, and enjoyable.

\<p align="center">   \<a href="[https://crave-rush.vercel.app/](https://crave-rush.vercel.app/)">     \<img src="[https://img.shields.io/badge/🌐\_LIVE_DEMO-Explore_CraveRush-ff6b35?style=for-the-badge](https://img.shields.io/badge/🌐_LIVE_DEMO-Explore_CraveRush-ff6b35?style=for-the-badge)" alt="Live Demo"/>   \</a> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5"/>   \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3"/>   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript"/>   \<img src="[https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Vercel-000000?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Vercel"/> \</p>

---

## 🍕 About CraveRush

CraveRush is a modern food ordering frontend project built around a simple idea: make food discovery and the ordering experience enjoyable.

From exploring food options and restaurants to managing a shopping cart and completing a simulated checkout, CraveRush brings together the essential elements of an online food ordering journey.

The project combines:

- Clean and responsive user interfaces.
- Food-focused visual design.
- Interactive browsing and ordering experiences.
- JavaScript-powered functionality.
- Browser-based data persistence.
- Asynchronous checkout simulations.

> **Great food. Seamless browsing. A better ordering experience.**

---

## ✨ Features

| Feature               | Description                                              |
| --------------------- | -------------------------------------------------------- |
| 🏠 Modern Homepage    | Attractive landing page with food-focused visuals.       |
| 🍽️ Food Discovery    | Browse food items and restaurant options.                |
| 🔍 Search & Filtering | Search and filter food options.                          |
| 🛒 Cart Management    | Add and manage items in the shopping cart.               |
| 💾 Persistent Cart    | Store cart information using localStorage.               |
| 💳 Checkout           | Simulated asynchronous checkout experience.              |
| 📦 Order History      | View previously placed demo orders.                      |
| 📍 Order Tracking UI  | Explore the order-tracking interface.                    |
| ⭐ Reviews             | Interactive reviews interface.                           |
| 🌙 Dark Mode          | Switch between visual themes.                            |
| 📱 Responsive Design  | Adaptable experience across desktop, tablet, and mobile. |
| 🔐 Form Validation    | Validate user input through interactive forms.           |

---

## 🛠️ Technology Stack

| Technology          | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| HTML5               | Semantic website structure                           |
| CSS3                | Styling, layouts, animations, and responsiveness     |
| JavaScript ES6+     | Application logic and interactive functionality      |
| JavaScript Promises | Asynchronous catalog loading and checkout simulation |
| localStorage        | Browser-based cart, wallet, and order persistence    |
| VS Code             | Development environment                              |
| Git & GitHub        | Version control and source code management           |
| Vercel              | Deployment and hosting                               |

### JavaScript Concepts Demonstrated

CraveRush demonstrates practical JavaScript programming concepts:

- **Promises:** Handling asynchronous operations.
- **resolve() and reject():** Simulating successful and unsuccessful checkout operations.
- **then():** Processing successful asynchronous results.
- **catch():** Handling rejected promises and errors.
- **finally():** Performing cleanup after checkout.
- **DOM Manipulation:** Updating website content dynamically.
- **localStorage:** Saving and retrieving application data.
- **Error Handling:** Handling malformed stored data and failed operations.
- **Form Validation:** Checking user input.
- **Duplicate Submission Prevention:** Preventing repeated checkout submissions during processing.

---

## 🖥️ Website Pages

CraveRush includes multiple dedicated pages:

| Page        | File               | Purpose                              |
| ----------- | ------------------ | ------------------------------------ |
| Home        | `index.html`       | Main landing page                    |
| About       | `about.html`       | About the project                    |
| Menu        | `menu.html`        | Explore food options                 |
| Restaurants | `restaurants.html` | Browse restaurants                   |
| Checkout    | `checkout.html`    | Checkout and order confirmation      |
| Orders      | `orders.html`      | Order history and tracking interface |
| Reviews     | `reviews.html`     | Reviews interface                    |

---

## 📂 Project Structure

```text
CraveRush/
│
├── assets/
│   └── Images and other visual assets
│
├── index.html
├── about.html
├── menu.html
├── restaurants.html
├── checkout.html
├── orders.html
├── reviews.html
│
├── style.css
├── app.js
│
└── README.md
```

---

## ⚡ Getting Started

Want to explore CraveRush on your local machine? Follow these steps.

### 1. Clone the repository

```bash
git clone https://github.com/harvir011/CraveRush.git
```

### 2. Navigate to the project directory

```bash
cd CraveRush
```

### 3. Open the project in VS Code

```bash
code .
```

### 4. Launch the website

Open `index.html` using the **Live Server** extension in VS Code.

Alternatively, open `index.html` directly in your browser.

---

## 🔄 How CraveRush Works

```mermaid
flowchart TD
    A["🏠 Homepage"] --> B["🍽️ Explore Food"]
    B --> C["🔍 Search & Browse"]
    C --> D["🛒 Add to Cart"]
    D --> E["📋 Review Order"]
    E --> F["💳 Simulated Checkout"]
    F --> G["✅ Order Confirmation"]
    G --> H["📦 Order History"]

    style A fill:#fff0e6,stroke:#ff6b35,color:#333
    style D fill:#fff0e6,stroke:#ff6b35,color:#333
    style F fill:#fff0e6,stroke:#ff6b35,color:#333
    style G fill:#e6f8ed,stroke:#28a745,color:#333
```

---

## 📱 Responsive Experience

CraveRush is designed to provide an adaptable browsing experience across different screen sizes.

- **Desktop:** Spacious layouts, expanded navigation, and food cards.
- **Tablet:** Flexible grids and adjusted spacing.
- **Mobile:** Compact navigation, touch-friendly controls, and optimized layouts.

---

## 🧠 Checkout & Asynchronous JavaScript

One of the key learning components of CraveRush is its promise-based checkout workflow.

The project demonstrates how asynchronous operations can be handled through JavaScript Promises.

The simulated checkout process includes:

1. Initiating an order.
2. Disabling the checkout button while processing.
3. Simulating successful or unsuccessful confirmation.
4. Handling results using `.then()` and `.catch()`.
5. Performing cleanup using `.finally()`.
6. Updating demo wallet and order information after successful confirmation.

This provides a practical demonstration of asynchronous programming without requiring a real payment gateway.

---

## 🔐 Project Scope & Limitations

CraveRush is currently a **frontend demonstration project**.

- Catalog loading and order confirmation are simulated using JavaScript.
- Cart, wallet, and order data are stored using browser `localStorage`.
- There is no connected backend server or database.
- Payments are simulated; no real payment gateway is integrated.
- Authentication and order tracking are not backed by a real server.
- Browser-stored data is not synchronized across devices.

**Important:** CraveRush is intended for learning and demonstration. It should not be used to process real customer orders, payments, or sensitive personal information.

---

## 🔮 Future Enhancements

CraveRush can evolve into a complete food delivery ecosystem.

Potential improvements include:

- 🔐 Secure user authentication and registration.
- 🗄️ Backend API and database integration.
- 🍽️ Restaurant management dashboard.
- 💳 Real payment gateway integration.
- 📍 Real-time order tracking.
- 🚴 Delivery partner management.
- 🔔 Real-time order notifications.
- ⭐ Advanced ratings and reviews.
- 🤖 Personalized food recommendations.
- 📊 Admin analytics and reporting.

---

## 🎯 Project Objectives

The development of CraveRush focuses on strengthening practical skills in:

- Responsive website development.
- HTML5 and CSS3.
- JavaScript application logic.
- Asynchronous programming.
- Promise handling and error management.
- Browser storage and data persistence.
- Form validation.
- User interface and user experience design.
- Git and GitHub workflows.
- Website deployment.

---

## 🌐 Explore CraveRush

\<p align="center">
&#x20; \<a href="[https://crave-rush.vercel.app/](https://crave-rush.vercel.app/)">
&#x20;   \<img src="[https://img.shields.io/badge/OPEN_CRAVERUSH-ff6b35?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/OPEN_CRAVERUSH-ff6b35?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Open CraveRush"/>
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<a href="[https://github.com/harvir011/CraveRush](https://github.com/harvir011/CraveRush)">
&#x20;   \<img src="[https://img.shields.io/badge/VIEW_SOURCE_CODE-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/VIEW_SOURCE_CODE-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="View Source Code"/>
&#x20; \</a>
\</p>

---

\<h3 align="center">🍔 From craving to checkout. Make every bite count.\</h3>

\<p align="center">
&#x20; Made with ❤️ and lots of cravings.
&#x20; \<br/>
&#x20; ⭐ If you like CraveRush, consider giving this repository a star!
\</p>
