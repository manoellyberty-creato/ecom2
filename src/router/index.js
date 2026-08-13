import { createRouter, createWebHistory } from "vue-router";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import HomeView from "@/views/HomeView.vue";
import ProductsView from "@/views/ProductsView.vue";
import ProductDetailsView from "@/views/ProductDetailsView.vue";
import CartView from "@/views/CartView.vue";
import PaymentForm from "@/components/PaymentForm.vue";
import About from "@/views/About.vue";
import { authService } from "@/services/authService";

const routes = [
  {
    path: "/",
    name: "login",
    component: LoginView,
    meta: { hideNav: true },
  },
  {
    path: "/register",
    name: "register",
    component: RegisterView,
    meta: { hideNav: true },
  },
  {
    path: "/home",
    name: "Home",
    component: HomeView,
    meta: { requiredAuth: true },
  },
  {
    path: "/products",
    name: "Products",
    component: ProductsView,
    meta: { requiredAuth: true },
  },
  {
    path: "/products-details/:id",
    name: "products-details",
    component: ProductDetailsView,
    meta: { requiredAuth: true },
  },
  {
    path: "/cart",
    name: "Cart",
    component: CartView,
    meta: { requiredAuth: true },
  },
  {
    path: "/payment",
    name: "Payment",
    component: PaymentForm,
    meta: { requiredAuth: true },
  },
  {
    path: "/about",
    name: "About",
    component: About,
    meta: { requiredAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
router.beforeEach((to, from, next) => {
  if (to.meta.requiredAuth && !authService.isAuthenticated()) {
    next("/");
  } else if (to.path === "/" && authService.isAuthenticated()) {
    next("/home");
  } else {
    next();
  }
});
export default router;
