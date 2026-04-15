<script lang="ts">
  import type { Product } from "../lib/api.js";
  import { cart } from "../stores/cart.svelte.js";
  import { toast } from "../stores/toast.svelte.js";
  import { navigate } from "../lib/router.svelte.js";
  import { formatPrice, getDiscount } from "../lib/utils.js";

  let { product }: { product: Product } = $props();

  let discount = $derived(getDiscount(product.currentPrice, product.originalPrice));

  function addToCart() {
    cart.add(product);
    toast.success(`${product.name} added to cart`);
  }
</script>

<div class="card group hover:shadow-lg transition-shadow duration-300 flex flex-col">
  <!-- Image -->
  <button
    onclick={() => navigate(`/products/${product.id}`)}
    class="block relative overflow-hidden bg-muted aspect-square cursor-pointer"
  >
    {#if product.images[0]}
      <img
        src={product.images[0]}
        alt={product.name}
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x400?text=Product'; }}
      />
    {:else}
      <div class="w-full h-full flex items-center justify-center">
        <svg class="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
      </div>
    {/if}
    {#if discount > 0}
      <span class="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
        -{discount}%
      </span>
    {/if}
    {#if product.stock <= 5 && product.stock > 0}
      <span class="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
        Low stock
      </span>
    {/if}
    {#if product.stock === 0}
      <span class="absolute inset-0 bg-black/50 flex items-center justify-center">
        <span class="bg-white text-gray-900 text-sm font-bold px-3 py-1 rounded-full">Out of Stock</span>
      </span>
    {/if}
  </button>

  <!-- Content -->
  <div class="p-4 flex flex-col flex-1 gap-2">
    <button onclick={() => navigate(`/products/${product.id}`)} class="text-left cursor-pointer">
      <h3 class="font-semibold text-sm leading-snug hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
    </button>
    <p class="text-xs text-muted-foreground line-clamp-2">{product.description}</p>

    <div class="mt-auto pt-2 flex items-end justify-between gap-2">
      <div>
        <span class="text-lg font-bold text-primary">{formatPrice(product.currentPrice)}</span>
        {#if discount > 0}
          <span class="ml-1.5 text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
        {/if}
      </div>
      <button
        class="btn-primary btn-sm flex-shrink-0"
        onclick={addToCart}
        disabled={product.stock === 0}
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
        </svg>
        Add
      </button>
    </div>
  </div>
</div>
