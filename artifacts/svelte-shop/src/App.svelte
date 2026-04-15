<script lang="ts">
  import { onMount } from "svelte";
  import { auth } from "./stores/auth.svelte.js";
  import { router } from "./lib/router.svelte.js";
  import Navbar from "./components/Navbar.svelte";
  import ToastContainer from "./components/ToastContainer.svelte";
  import CartDrawer from "./components/CartDrawer.svelte";
  import HomePage from "./pages/HomePage.svelte";
  import ProductsPage from "./pages/ProductsPage.svelte";
  import ProductDetailPage from "./pages/ProductDetailPage.svelte";
  import LoginPage from "./pages/LoginPage.svelte";
  import RegisterPage from "./pages/RegisterPage.svelte";
  import OrdersPage from "./pages/OrdersPage.svelte";
  import OrderDetailPage from "./pages/OrderDetailPage.svelte";
  import CheckoutPage from "./pages/CheckoutPage.svelte";
  import ContactPage from "./pages/ContactPage.svelte";
  import AdminProductsPage from "./pages/admin/AdminProductsPage.svelte";
  import AdminOrdersPage from "./pages/admin/AdminOrdersPage.svelte";
  import AdminMessagesPage from "./pages/admin/AdminMessagesPage.svelte";
  import NotFoundPage from "./pages/NotFoundPage.svelte";

  onMount(() => {
    auth.init();
  });

  let path = $derived(router.path);

  function getPage() {
    if (path === "/" || path === "") return "home";
    if (path === "/products") return "products";
    if (path.startsWith("/products/")) return "product-detail";
    if (path === "/login") return "login";
    if (path === "/register") return "register";
    if (path === "/orders") return "orders";
    if (path.startsWith("/orders/")) return "order-detail";
    if (path === "/checkout") return "checkout";
    if (path === "/contact") return "contact";
    if (path === "/admin/products") return "admin-products";
    if (path === "/admin/orders") return "admin-orders";
    if (path === "/admin/messages") return "admin-messages";
    return "not-found";
  }

  function getProductId() {
    const parts = path.split("/");
    return parts[2] ?? "";
  }

  function getOrderId() {
    const parts = path.split("/");
    return parts[2] ?? "";
  }
</script>

<div class="min-h-screen bg-background text-foreground">
  <Navbar />
  <CartDrawer />
  <ToastContainer />

  <main>
    {#if getPage() === "home"}
      <HomePage />
    {:else if getPage() === "products"}
      <ProductsPage />
    {:else if getPage() === "product-detail"}
      <ProductDetailPage id={getProductId()} />
    {:else if getPage() === "login"}
      <LoginPage />
    {:else if getPage() === "register"}
      <RegisterPage />
    {:else if getPage() === "orders"}
      <OrdersPage />
    {:else if getPage() === "order-detail"}
      <OrderDetailPage id={getOrderId()} />
    {:else if getPage() === "checkout"}
      <CheckoutPage />
    {:else if getPage() === "contact"}
      <ContactPage />
    {:else if getPage() === "admin-products"}
      <AdminProductsPage />
    {:else if getPage() === "admin-orders"}
      <AdminOrdersPage />
    {:else if getPage() === "admin-messages"}
      <AdminMessagesPage />
    {:else}
      <NotFoundPage />
    {/if}
  </main>
</div>
