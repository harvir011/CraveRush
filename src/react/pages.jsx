import { HomePage } from '../pages/HomePage.jsx';
import { RestaurantsPage } from '../pages/RestaurantsPage.jsx';
import { MenuPage } from '../pages/MenuPage.jsx';
import { OrdersPage } from '../pages/OrdersPage.jsx';
import { AboutPage } from '../pages/AboutPage.jsx';
import { ReviewsPage } from '../pages/ReviewsPage.jsx';
import { CheckoutPage } from '../pages/CheckoutPage.jsx';

export const pageRoutes = {
  '/': HomePage,
  '/index.html': HomePage,
  '/restaurants.html': RestaurantsPage,
  '/menu.html': MenuPage,
  '/orders.html': OrdersPage,
  '/about.html': AboutPage,
  '/reviews.html': ReviewsPage,
  '/checkout.html': CheckoutPage,
};
