<script lang="ts">
  import { cart } from "../stores/cart.svelte.js";
  import { auth } from "../stores/auth.svelte.js";
  import { navigate } from "../lib/router.svelte.js";
  import { formatPrice } from "../lib/utils.js";

  function checkout() {
    if (!auth.isAuthenticated) {
      cart.close();
      navigate("/login");
      return;
    }
    cart.close();
    navigate("/checkout");
  }
</script>

<!-- Backdrop -->
{#if cart.isOpen}
  <button
    class="fixed inset-0 bg-black/40 z-40 cursor-default"
    onclick={cart.close}
    aria-label="Close cart"
  ></button>
{/if}

<!-- Drawer -->
<div
  class="fixed top-0 right-0 h-full w-full max-w-sm bg-card border-l border-border shadow-2xl z-50 flex flex-col transition-transform duration-300"
  style="transform: translateX({cart.isOpen ? '0' : '100%'})"
>
  <!-- Header -->
  <div class="flex items-center justify-between px-5 py-4 border-b border-border">
    <h2 class="font-semibold text-lg">Shopping Cart ({cart.count})</h2>
    <button onclick={cart.close} class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>
  </div>

  <!-- Items -->
  <div class="flex-1 overflow-y-auto px-5 py-4 space-y-4">
    {#if cart.items.length === 0}
      <div class="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
        <div class="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
          <svg class="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
        </div>
        <p class="text-muted-foreground text-sm">Your cart is empty</p>
        <button class="btn-primary btn-sm" onclick={() => { cart.close(); navigate("/products"); }}>
          Browse Products
        </button>
      </div>
    {:else}
      {#each cart.items as item (item.product.id)}
        <div class="flex gap-3 py-3 border-b border-border last:border-0">
          <div class="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
            {#if item.product.images[0]}
              <img src={item.product.images[0]} alt={item.product.name} class="w-full h-full object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x64?text=Product'; }} />
            {:else}
              <div class="w-full h-full flex items-center justify-center">
                <svg class="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
            {/if}
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-medium text-sm truncate">{item.product.name}</p>
            <p class="text-primary font-semibold text-sm mt-0.5">{formatPrice(item.product.currentPrice)}</p>
            <div class="flex items-center gap-2 mt-2">
              <button
                onclick={() => cart.updateQty(item.product.id, item.quantity - 1)}
                class="w-6 h-6 rounded flex items-center justify-center hover:bg-accent border border-border text-sm font-bold"
              >−</button>
              <span class="text-sm font-medium w-6 text-center">{item.quantity}</span>
              <button
                onclick={() => cart.updateQty(item.product.id, item.quantity + 1)}
                class="w-6 h-6 rounded flex items-center justify-center hover:bg-accent border border-border text-sm font-bold"
                disabled={item.quantity >= item.product.stock}
              >+</button>
            </div>
          </div>
          <button onclick={() => cart.remove(item.product.id)} class="flex-shrink-0 text-muted-foreground hover:text-destructive transition-colors mt-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>
      {/each}
    {/if}
  </div>

  <!-- Footer -->
  {#if cart.items.length > 0}
    <div class="border-t border-border px-5 py-4 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-muted-foreground text-sm">Subtotal</span>
        <span class="font-bold text-lg">{formatPrice(cart.total)}</span>
      </div>
      <button class="btn-primary w-full py-3 text-base" onclick={checkout}>
        Checkout
      </button>
      <button class="btn-ghost w-full text-sm" onclick={cart.clear}>Clear Cart</button>
    </div>
  {/if}
</div>
