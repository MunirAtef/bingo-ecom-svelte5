<script lang="ts">
  import { onMount } from "svelte";
  import { productsApi, type Product } from "../lib/api.js";
  import { cart } from "../stores/cart.svelte.js";
  import { toast } from "../stores/toast.svelte.js";
  import { navigate } from "../lib/router.svelte.js";
  import { formatPrice, getDiscount, formatDate } from "../lib/utils.js";
  import LoadingSpinner from "../components/LoadingSpinner.svelte";

  let { id }: { id: string } = $props();

  let product = $state<Product | null>(null);
  let loading = $state(true);
  let error = $state("");
  let qty = $state(1);
  let selectedImage = $state(0);

  onMount(async () => {
    try {
      const data = await productsApi.getById(id);
      product = data.product;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  });

  function addToCart() {
    if (!product) return;
    cart.add(product, qty);
    toast.success(`${qty}x ${product.name} added to cart`);
  }

  let discount = $derived(product ? getDiscount(product.currentPrice, product.originalPrice) : 0);
</script>

<div class="page-container">
  <button
    onclick={() => navigate("/products")}
    class="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
  >
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
    </svg>
    Back to Products
  </button>

  {#if loading}
    <div class="flex justify-center py-20">
      <LoadingSpinner size="lg" />
    </div>
  {:else if error}
    <div class="text-center py-20">
      <p class="text-destructive mb-4">{error}</p>
      <button class="btn-outline" onclick={() => navigate("/products")}>Back to Products</button>
    </div>
  {:else if product}
    <div class="grid md:grid-cols-2 gap-10 lg:gap-16">
      <!-- Images -->
      <div class="space-y-3">
        <div class="aspect-square rounded-2xl overflow-hidden bg-muted">
          {#if product.images[selectedImage]}
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              class="w-full h-full object-cover"
              onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/600x600?text=Product'; }}
            />
          {:else}
            <div class="w-full h-full flex items-center justify-center">
              <svg class="w-20 h-20 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
          {/if}
        </div>
        {#if product.images.length > 1}
          <div class="flex gap-2 overflow-x-auto">
            {#each product.images as img, i}
              <button
                onclick={() => selectedImage = i}
                class="w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors {selectedImage === i ? 'border-primary' : 'border-transparent'}"
              >
                <img src={img} alt="{product.name} {i+1}" class="w-full h-full object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x64?text=Img'; }} />
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <!-- Details -->
      <div class="space-y-5">
        <div>
          <h1 class="font-serif text-3xl font-bold">{product.name}</h1>
          <p class="text-muted-foreground text-sm mt-1">Added {formatDate(product.createdAt)}</p>
        </div>

        <!-- Price -->
        <div class="flex items-center gap-3">
          <span class="text-3xl font-bold text-primary">{formatPrice(product.currentPrice)}</span>
          {#if discount > 0}
            <span class="text-muted-foreground line-through text-lg">{formatPrice(product.originalPrice)}</span>
            <span class="badge bg-primary/10 text-primary">Save {discount}%</span>
          {/if}
        </div>

        <!-- Stock -->
        <div class="flex items-center gap-2">
          {#if product.stock > 0}
            <span class="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            <span class="text-sm text-green-700 font-medium">{product.stock} in stock</span>
          {:else}
            <span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            <span class="text-sm text-destructive font-medium">Out of stock</span>
          {/if}
        </div>

        <!-- Description -->
        <div class="prose prose-sm max-w-none text-muted-foreground">
          <p>{product.description}</p>
        </div>

        <!-- Quantity + Add to cart -->
        {#if product.stock > 0}
          <div class="space-y-3 pt-2">
            <div class="flex items-center gap-3">
              <label class="label w-16 mb-0">Qty</label>
              <div class="flex items-center border border-border rounded-xl overflow-hidden">
                <button
                  onclick={() => qty = Math.max(1, qty - 1)}
                  class="w-10 h-10 flex items-center justify-center hover:bg-accent transition-colors text-lg"
                >−</button>
                <span class="w-12 text-center text-sm font-semibold">{qty}</span>
                <button
                  onclick={() => qty = Math.min(product!.stock, qty + 1)}
                  class="w-10 h-10 flex items-center justify-center hover:bg-accent transition-colors text-lg"
                >+</button>
              </div>
            </div>
            <div class="flex gap-3">
              <button class="btn-primary flex-1 py-3 text-base" onclick={addToCart}>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
                Add to Cart
              </button>
              <button
                class="btn-primary flex-1 py-3 text-base"
                onclick={() => { cart.add(product!, qty); navigate("/checkout"); }}
              >
                Buy Now
              </button>
            </div>
          </div>
        {:else}
          <button class="btn-outline w-full py-3 opacity-50 cursor-not-allowed" disabled>
            Out of Stock
          </button>
        {/if}
      </div>
    </div>
  {/if}
</div>
