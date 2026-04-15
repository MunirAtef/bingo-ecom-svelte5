<script lang="ts">
  import { auth } from "../stores/auth.svelte.js";
  import { cart } from "../stores/cart.svelte.js";
  import { navigate } from "../lib/router.svelte.js";
  import { router } from "../lib/router.svelte.js";

  let menuOpen = $state(false);
  let adminOpen = $state(false);

  function link(href: string) {
    navigate(href);
    menuOpen = false;
    adminOpen = false;
  }

  async function handleLogout() {
    await auth.logout();
    navigate("/");
  }

  let path = $derived(router.path);
  function isActive(href: string) {
    return path === href || (href !== "/" && path.startsWith(href));
  }
</script>

<nav class="sticky top-0 z-40 bg-card/90 backdrop-blur-md border-b border-border shadow-sm">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">
      <!-- Logo -->
      <button onclick={() => link("/")} class="font-serif font-bold text-2xl text-primary tracking-tight cursor-pointer">
        Bingo
      </button>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-1">
        <button onclick={() => link("/")} class="nav-link {isActive('/') && path === '/' ? 'active' : ''}">Home</button>
        <button onclick={() => link("/products")} class="nav-link {isActive('/products') ? 'active' : ''}">Products</button>
        <button onclick={() => link("/contact")} class="nav-link {isActive('/contact') ? 'active' : ''}">Contact</button>

        {#if auth.isAdmin}
          <div class="relative">
            <button
              onclick={() => adminOpen = !adminOpen}
              class="nav-link flex items-center gap-1"
            >
              Admin
              <svg class="w-3.5 h-3.5 transition-transform {adminOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            {#if adminOpen}
              <div class="absolute top-full right-0 mt-1 w-48 rounded-xl bg-card border border-border shadow-lg py-1 z-50">
                <button onclick={() => link("/admin/products")} class="dropdown-item">Products</button>
                <button onclick={() => link("/admin/orders")} class="dropdown-item">Orders</button>
                <button onclick={() => link("/admin/messages")} class="dropdown-item">Messages</button>
              </div>
            {/if}
          </div>
        {/if}
      </div>

      <!-- Right side -->
      <div class="flex items-center gap-2">
        {#if auth.isAuthenticated}
          <button onclick={() => link("/orders")} class="hidden md:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-accent">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            </svg>
            Orders
          </button>
          <button onclick={handleLogout} class="hidden md:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-accent">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Logout
          </button>
        {:else}
          <button onclick={() => link("/login")} class="hidden md:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5">Login</button>
          <button onclick={() => link("/register")} class="hidden md:block btn-primary text-sm px-4 py-1.5">Register</button>
        {/if}

        <!-- Cart button -->
        <button
          onclick={cart.toggle}
          class="relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-accent transition-colors"
          aria-label="Cart"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
          {#if cart.count > 0}
            <span class="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cart.count > 9 ? "9+" : cart.count}
            </span>
          {/if}
        </button>

        <!-- Mobile menu -->
        <button
          onclick={() => menuOpen = !menuOpen}
          class="md:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-accent transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {#if menuOpen}
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            {:else}
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            {/if}
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    {#if menuOpen}
      <div class="md:hidden border-t border-border py-3 space-y-1">
        <button onclick={() => link("/")} class="mobile-nav-link">Home</button>
        <button onclick={() => link("/products")} class="mobile-nav-link">Products</button>
        <button onclick={() => link("/contact")} class="mobile-nav-link">Contact</button>
        {#if auth.isAuthenticated}
          <button onclick={() => link("/orders")} class="mobile-nav-link">My Orders</button>
          {#if auth.isAdmin}
            <button onclick={() => link("/admin/products")} class="mobile-nav-link">Admin: Products</button>
            <button onclick={() => link("/admin/orders")} class="mobile-nav-link">Admin: Orders</button>
            <button onclick={() => link("/admin/messages")} class="mobile-nav-link">Admin: Messages</button>
          {/if}
          <button onclick={handleLogout} class="mobile-nav-link text-destructive">Logout</button>
        {:else}
          <button onclick={() => link("/login")} class="mobile-nav-link">Login</button>
          <button onclick={() => link("/register")} class="mobile-nav-link">Register</button>
        {/if}
      </div>
    {/if}
  </div>
</nav>

<style>
  :global(.nav-link) {
    padding: 0.375rem 0.75rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: hsl(var(--muted-foreground));
    transition: color 150ms, background-color 150ms;
    cursor: pointer;
    background: none;
    border: none;
  }
  :global(.nav-link:hover), :global(.nav-link.active) {
    color: hsl(var(--foreground));
    background-color: hsl(var(--accent));
  }
  :global(.dropdown-item) {
    display: block;
    width: 100%;
    text-align: left;
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
    color: hsl(var(--foreground));
    background: none;
    border: none;
    cursor: pointer;
    transition: background-color 150ms;
  }
  :global(.dropdown-item:hover) {
    background-color: hsl(var(--accent));
  }
  :global(.mobile-nav-link) {
    display: block;
    width: 100%;
    text-align: left;
    padding: 0.625rem 1rem;
    font-size: 0.9rem;
    font-weight: 500;
    color: hsl(var(--foreground));
    background: none;
    border: none;
    cursor: pointer;
    border-radius: 0.5rem;
    transition: background-color 150ms;
  }
  :global(.mobile-nav-link:hover) {
    background-color: hsl(var(--accent));
  }
  :global(.btn-primary) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    font-weight: 600;
    border-radius: 0.625rem;
    padding: 0.5rem 1.25rem;
    background-color: hsl(var(--primary));
    color: hsl(var(--primary-foreground));
    border: none;
    cursor: pointer;
    transition: opacity 150ms;
  }
  :global(.btn-primary:hover) { opacity: 0.9; }
  :global(.btn-primary:disabled) { opacity: 0.5; cursor: not-allowed; }
  :global(.btn-outline) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    font-weight: 600;
    border-radius: 0.625rem;
    padding: 0.5rem 1.25rem;
    background: transparent;
    color: hsl(var(--foreground));
    border: 1.5px solid hsl(var(--border));
    cursor: pointer;
    transition: background-color 150ms, border-color 150ms;
  }
  :global(.btn-outline:hover) { background-color: hsl(var(--accent)); }
  :global(.btn-ghost) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    font-weight: 500;
    border-radius: 0.625rem;
    padding: 0.5rem 1rem;
    background: transparent;
    color: hsl(var(--muted-foreground));
    border: none;
    cursor: pointer;
    transition: background-color 150ms, color 150ms;
  }
  :global(.btn-ghost:hover) { background-color: hsl(var(--accent)); color: hsl(var(--foreground)); }
  :global(.btn-destructive) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    font-weight: 600;
    border-radius: 0.625rem;
    padding: 0.5rem 1.25rem;
    background-color: hsl(var(--destructive));
    color: hsl(var(--destructive-foreground));
    border: none;
    cursor: pointer;
    transition: opacity 150ms;
  }
  :global(.btn-destructive:hover) { opacity: 0.9; }
  :global(.btn-sm) { padding: 0.25rem 0.875rem !important; font-size: 0.8125rem !important; }
  :global(.input) {
    display: block;
    width: 100%;
    padding: 0.625rem 0.875rem;
    font-size: 0.9rem;
    background: hsl(var(--background));
    border: 1.5px solid hsl(var(--border));
    border-radius: 0.625rem;
    color: hsl(var(--foreground));
    outline: none;
    transition: border-color 150ms, box-shadow 150ms;
  }
  :global(.input:focus) {
    border-color: hsl(var(--primary));
    box-shadow: 0 0 0 3px hsl(var(--primary) / 0.12);
  }
  :global(.input::placeholder) { color: hsl(var(--muted-foreground)); }
  :global(.card) {
    background: hsl(var(--card));
    border: 1px solid hsl(var(--border));
    border-radius: calc(var(--radius) + 2px);
    overflow: hidden;
  }
  :global(.label) {
    display: block;
    font-size: 0.8125rem;
    font-weight: 600;
    color: hsl(var(--foreground));
    margin-bottom: 0.375rem;
  }
  :global(.badge) {
    display: inline-flex;
    align-items: center;
    padding: 0.125rem 0.625rem;
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 99px;
  }
  :global(.page-container) {
    max-width: 80rem;
    margin: 0 auto;
    padding: 2rem 1rem;
  }
  :global(.page-header) {
    margin-bottom: 2rem;
  }
  :global(.page-title) {
    font-family: var(--app-font-serif);
    font-size: 2rem;
    font-weight: 700;
    color: hsl(var(--foreground));
    line-height: 1.2;
  }
  :global(.page-subtitle) {
    margin-top: 0.5rem;
    color: hsl(var(--muted-foreground));
    font-size: 1rem;
  }
  :global(.form-group) {
    margin-bottom: 1.25rem;
  }
  :global(.error-message) {
    margin-top: 0.375rem;
    font-size: 0.8125rem;
    color: hsl(var(--destructive));
  }
  :global(textarea.input) {
    resize: vertical;
    min-height: 100px;
  }
  :global(.skeleton) {
    background: linear-gradient(90deg, hsl(var(--muted)) 25%, hsl(var(--border)) 50%, hsl(var(--muted)) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: var(--radius);
  }
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
</style>
