# 🍔 CraveRush

### Your cravings. One click away. ⚡

\<p align="center">
&#x20; \<strong>Discover. Choose. Crave. Rush.\</strong>
\</p>

\<p align="center">
&#x20; A modern, responsive food ordering experience designed to make discovering food, exploring restaurants, and managing orders simple, interactive, and enjoyable.
\</p>

\<p align="center">
&#x20; \<a href="[https://crave-rush.vercel.app/](https://crave-rush.vercel.app/)">\<strong>🌐 Live Demo\</strong>\</a> •
&#x20; \<a href="[https://github.com/harvir011/CraveRush](https://github.com/harvir011/CraveRush)">\<strong>💻 Source Code\</strong>\</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5"/>
&#x20; \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3"/>
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript"/>
&#x20; \<img src="[https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Vercel-000000?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Vercel"/>
\</p>

---

## ✨ About the Project

**CraveRush** is a frontend food ordering website built to deliver a smooth and engaging online food discovery experience.

From exploring food options and restaurants to adding items to a cart and completing a simulated checkout, CraveRush brings the essential elements of a food ordering journey together in one responsive interface.

Designed with modern web technologies, it combines interactive JavaScript functionality, responsive layouts, and browser-based data persistence.

> 🍕 Great food. Seamless browsing. A better ordering experience.

## 🚀 Key Features

| Feature                | Description                                               |
| ---------------------- | --------------------------------------------------------- |
| 🏠 Modern Homepage     | Engaging landing page with food-focused visuals.          |
| 🍽️ Food Discovery     | Explore food items and restaurant listings.               |
| 🔍 Search & Filtering  | Find food options through interactive search and filters. |
| 🛒 Smart Cart          | Add, manage, and update cart items.                       |
| 💾 Data Persistence    | Preserve cart and order data using browser localStorage.  |
| 💳 Checkout Experience | Simulated asynchronous order confirmation.                |
| 📦 Order History       | Explore saved orders and tracking interface.              |
| ⭐ Reviews              | Dedicated reviews interface.                              |
| 🌙 Dark Mode           | Switch to a darker visual experience.                     |
| 📱 Responsive UI       | Adaptable layouts for desktop, tablet, and mobile.        |

## 🧠 JavaScript Concepts

CraveRush demonstrates practical implementation of modern JavaScript concepts:

- **Promises:** Handling asynchronous operations.
- **resolve() & reject():** Simulating successful and unsuccessful order confirmation.
- **then(), catch() & finally():** Managing checkout workflows.
- **localStorage:** Saving cart, wallet, and order information.
- **DOM Manipulation:** Creating interactive user experiences.
- **Error Handling:** Handling malformed saved data and simulated failures.
- **Form Validation:** Managing user input and validation.
- **Duplicate Submission Prevention:** Preventing repeated checkout submissions while processing.

## 🛠️ Technology Stack

\<p align="center">
&#x20; \<img src="[https://skillicons.dev/icons?i=html,css,js,vercel,git,github,vscode](https://skillicons.dev/icons?i=html,css,js,vercel,git,github,vscode)" alt="Technology stack"/>
\</p>

| Technology          | Usage                                        |
| ------------------- | -------------------------------------------- |
| HTML5               | Semantic website structure                   |
| CSS3                | Styling, animations, layouts, responsiveness |
| JavaScript ES6+     | Application logic and interactivity          |
| JavaScript Promises | Asynchronous catalog and checkout simulation |
| localStorage        | Browser-side data persistence                |
| Vercel              | Deployment and hosting                       |
| Git & GitHub        | Version control                              |

## 📂 Project Structure

```text
CraveRush/
│
├── assets/
│   └── Project images and visual assets
│
├── index.html          # Main landing page
├── about.html          # About CraveRush
├── menu.html           # Food menu
├── restaurants.html    # Restaurant listings
├── checkout.html       # Checkout experience
├── orders.html         # Order history and tracking
├── reviews.html        # Reviews interface
│
├── style.css           # Shared styling and responsive layouts
├── app.js              # JavaScript application logic
└── README.md           # Project documentation
```

## ⚡ Getting Started

Follow these steps to run CraveRush locally.

### 1. Clone the repository

```bash
git clone https://github.com/harvir011/CraveRush.git
```

### 2. Navigate to the project

```bash
cd CraveRush
```

### 3. Open in VS Code

```bash
code .
```

### 4. Launch the website

Open `index.html` using the **Live Server** extension in VS Code.

Alternatively, open `index.html` directly in your browser.

## 🔄 How It Works

```mermaid
flowchart TD
    A["🏠 Homepage"] --> B["🍽️ Explore Food"]
    B --> C["🔍 Search & Browse"]
    C --> D["🛒 Add to Cart"]
    D --> E["📋 Review Order"]
    E --> F["💳 Simulated Checkout"]
    F --> G["✅ Order Confirmation"]
    G --> H["📦 Order History"]
```

## 🔐 Project Scope

CraveRush is currently a **frontend demonstration project**.

- Product catalog and order confirmation use simulated JavaScript operations.
- Cart, wallet, and order data are stored in browser localStorage.
- No backend server or database is currently connected.
- Payments are simulated; no real payment gateway is integrated.
- Authentication and order tracking are not backed by a server.

This project is intended for learning and demonstration, not processing real customer orders or payments.

## 🔮 Future Enhancements

The project can evolve into a complete food delivery platform with:

- 🔐 Secure user registration and authentication.
- 🗄️ Backend API and database integration.
- 💳 Real payment gateway integration.
- 📍 Live order tracking.
- 🚴 Delivery partner management.
- 🔔 Real-time order notifications.
- ⭐ Restaurant ratings and reviews.
- 🤖 Personalized food recommendations.
- 📊 Restaurant and admin dashboards.

## 🎯 Project Objectives

Through CraveRush, the focus was on developing practical skills in:

- Responsive frontend development.
- Modern HTML and CSS.
- JavaScript application logic.
- Asynchronous programming with Promises.
- Browser storage and state persistence.
- Form validation and error handling.
- UI/UX design principles.
- Git and GitHub workflows.
- Website deployment using Vercel.

## 🌐 Live Application

\<p align="center">   \<a href="[https://crave-rush.vercel.app/](https://crave-rush.vercel.app/)">     \<img src="[https://img.shields.io/badge/EXPLORE%20CRAVERUSH-LIVE%20DEMO-ff6b35?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/EXPLORE%20CRAVERUSH-LIVE%20DEMO-ff6b35?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Explore CraveRush"/>   \</a> \</p>

\<p align="center">   \<strong>From craving to checkout. Make every bite count. 🍔\</strong> \</p>

---

\<p align="center">
&#x20; Made with ❤️ and lots of cravings.
&#x20; \<br/>
&#x20; ⭐ If you like CraveRush, consider starring the repository!
\</p>
