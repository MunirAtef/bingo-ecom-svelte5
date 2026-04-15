<script lang="ts">
  import { onMount } from "svelte";
  import { productsApi, type Product } from "../lib/api.js";
  import ProductCard from "../components/ProductCard.svelte";
  import LoadingSpinner from "../components/LoadingSpinner.svelte";
  import EmptyState from "../components/EmptyState.svelte";
  import { navigate } from "../lib/router.svelte.js";

  let products = $state<Product[]>([]);
  let loading = $state(true);
  let error = $state("");
  let search = $state("");
  let searchInput = $state("");
  let debounceTimer: ReturnType<typeof setTimeout>;

  async function loadProducts(q = "") {
    loading = true;
    error = "";
    try {
      const data = await productsApi.getAll(q || undefined);
      products = data.products;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  }

  onMount(() => loadProducts());

  function onSearchInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      search = searchInput;
      loadProducts(searchInput);
    }, 400);
  }
</script>

<div class="page-container">
  <div class="page-header flex flex-col sm:flex-row sm:items-end gap-4">
    <div class="flex-1">
      <h1 class="page-title">All Products</h1>
      <p class="page-subtitle">{products.length} product{products.length !== 1 ? "s" : ""} available</p>
    </div>

    <!-- Search -->
    <div class="relative w-full sm:w-72">
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
      <input
        type="search"
        class="input pl-10"
        placeholder="Search products..."
        bind:value={searchInput}
        oninput={onSearchInput}
      />
    </div>
  </div>

  {#if loading}
    <div class="flex justify-center py-20">
      <LoadingSpinner size="lg" />
    </div>
  {:else if error}
    <div class="text-center py-16">
      <p class="text-destructive mb-2">{error}</p>
      <p class="text-muted-foreground text-sm">Make sure your API server is running</p>
    </div>
  {:else if products.length === 0}
    <EmptyState
      title={search ? `No results for "${search}"` : "No products yet"}
      description={search ? "Try a different search term" : "Check back soon"}
      action={search ? () => { searchInput = ""; search = ""; loadProducts(); } : undefined}
      actionLabel="Clear search"
    />
  {:else}
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {#each products as product (product.id)}
        <ProductCard {product} />
      {/each}
    </div>
  {/if}
</div>
