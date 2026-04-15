<script lang="ts">
  import { onMount } from "svelte";
  import { productsApi, type Product } from "../lib/api.js";
  import ProductCard from "../components/ProductCard.svelte";
  import LoadingSpinner from "../components/LoadingSpinner.svelte";
  import { navigate } from "../lib/router.svelte.js";

  let products = $state<Product[]>([]);
  let loading = $state(true);
  let error = $state("");

  onMount(async () => {
    try {
      const data = await productsApi.getAll();
      products = data.products.slice(0, 8);
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  });
</script>

<!-- Hero -->
<section class="relative bg-gradient-to-br from-accent via-background to-background border-b border-border overflow-hidden">
  <div class="absolute inset-0 opacity-5 pointer-events-none" style="background-image: radial-gradient(circle at 70% 50%, hsl(25 95% 45%), transparent 60%)"></div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
    <div class="max-w-2xl">
      <p class="text-primary font-semibold text-sm tracking-widest uppercase mb-4">New Collection 2026</p>
      <h1 class="font-serif font-bold text-5xl md:text-6xl text-foreground leading-tight mb-6">
        Quality Products,<br>Delivered Fast
      </h1>
      <p class="text-muted-foreground text-lg mb-8 leading-relaxed max-w-xl">
        Discover our curated selection of premium products. From tech essentials to everyday accessories, we've got what you need.
      </p>
      <div class="flex flex-wrap gap-3">
        <button class="btn-primary text-base px-8 py-3" onclick={() => navigate("/products")}>
          Shop Now
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </button>
        <button class="btn-outline text-base px-8 py-3" onclick={() => navigate("/contact")}>
          Contact Us
        </button>
      </div>
    </div>
  </div>
</section>

<!-- Features -->
<section class="border-b border-border bg-card">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      {#each [
        { icon: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4", label: "Free Shipping", sub: "On orders over $50" },
        { icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15", label: "Easy Returns", sub: "30-day return policy" },
        { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Secure Payment", sub: "100% protected" },
        { icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z", label: "24/7 Support", sub: "Always here to help" },
      ] as feature}
        <div class="flex flex-col items-center text-center gap-2">
          <div class="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={feature.icon}/>
            </svg>
          </div>
          <div>
            <p class="font-semibold text-sm">{feature.label}</p>
            <p class="text-xs text-muted-foreground">{feature.sub}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Featured Products -->
<section class="page-container">
  <div class="flex items-end justify-between mb-8">
    <div>
      <p class="text-primary text-sm font-semibold tracking-widest uppercase mb-1">Featured</p>
      <h2 class="font-serif text-3xl font-bold">Popular Products</h2>
    </div>
    <button class="btn-ghost" onclick={() => navigate("/products")}>
      View all
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
      </svg>
    </button>
  </div>

  {#if loading}
    <div class="flex justify-center py-16">
      <LoadingSpinner size="lg" />
    </div>
  {:else if error}
    <div class="text-center py-16">
      <p class="text-destructive mb-4">{error}</p>
      <p class="text-muted-foreground text-sm">Make sure your API server is running at /api</p>
    </div>
  {:else if products.length === 0}
    <div class="text-center py-16 text-muted-foreground">
      No products found. Add products via the admin panel.
    </div>
  {:else}
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
      {#each products as product (product.id)}
        <ProductCard {product} />
      {/each}
    </div>
  {/if}
</section>
