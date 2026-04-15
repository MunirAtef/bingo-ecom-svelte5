<script lang="ts">
  import { cart } from "../stores/cart.svelte.js";
  import { auth } from "../stores/auth.svelte.js";
  import { ordersApi } from "../lib/api.js";
  import { toast } from "../stores/toast.svelte.js";
  import { navigate } from "../lib/router.svelte.js";
  import { formatPrice } from "../lib/utils.js";
  import EmptyState from "../components/EmptyState.svelte";

  let address = $state(auth.user?.location?.address ?? "");
  let city = $state(auth.user?.location?.city ?? "");
  let postalCode = $state(auth.user?.location?.postalCode ?? "");
  let country = $state(auth.user?.location?.country ?? "");
  let paymentId = $state("pm_card_visa");
  let loading = $state(false);
  let error = $state("");

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!auth.isAuthenticated) {
      navigate("/login");
      return;
    }
    if (cart.items.length === 0) return;

    loading = true;
    error = "";
    try {
      const data = await ordersApi.create({
        items: cart.items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
        shippingAddress: { address, city, postalCode, country },
        paymentId,
      });
      cart.clear();
      toast.success("Order placed successfully!");
      navigate(`/orders/${data.order.id}`);
    } catch (e) {
      error = (e as Error).message;
      toast.error(error);
    } finally {
      loading = false;
    }
  }
</script>

<div class="page-container max-w-5xl">
  <h1 class="page-title mb-8">Checkout</h1>

  {#if cart.items.length === 0}
    <EmptyState
      title="Your cart is empty"
      action={() => navigate("/products")}
      actionLabel="Shop Now"
    />
  {:else}
    <div class="grid md:grid-cols-5 gap-8">
      <!-- Form -->
      <div class="md:col-span-3">
        <form onsubmit={handleSubmit} class="space-y-6">
          {#if error}
            <div class="px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">{error}</div>
          {/if}

          <div class="card p-6 space-y-4">
            <h2 class="font-semibold text-lg">Shipping Address</h2>
            <div class="form-group">
              <label class="label" for="address">Street address</label>
              <input id="address" type="text" class="input" bind:value={address} required placeholder="123 Main St" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="form-group">
                <label class="label" for="city">City</label>
                <input id="city" type="text" class="input" bind:value={city} required placeholder="Cairo" />
              </div>
              <div class="form-group">
                <label class="label" for="postal">Postal code</label>
                <input id="postal" type="text" class="input" bind:value={postalCode} required placeholder="12345" />
              </div>
            </div>
            <div class="form-group">
              <label class="label" for="country">Country</label>
              <input id="country" type="text" class="input" bind:value={country} required placeholder="Egypt" />
            </div>
          </div>

          <div class="card p-6 space-y-4">
            <h2 class="font-semibold text-lg">Payment</h2>
            <div class="form-group">
              <label class="label" for="payment">Payment ID</label>
              <input id="payment" type="text" class="input" bind:value={paymentId} required placeholder="pm_card_visa" />
            </div>
            <div class="flex flex-wrap gap-2">
              {#each ["pm_card_visa", "pm_card_mastercard", "pm_card_amex"] as method}
                <button
                  type="button"
                  onclick={() => paymentId = method}
                  class="text-xs px-3 py-1.5 rounded-lg border transition-colors
                    {paymentId === method ? 'border-primary bg-accent text-primary' : 'border-border hover:bg-accent'}"
                >{method}</button>
              {/each}
            </div>
          </div>

          <button type="submit" class="btn-primary w-full py-3.5 text-base" disabled={loading}>
            {#if loading}
              <svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              Placing order...
            {:else}
              Place Order — {formatPrice(cart.total)}
            {/if}
          </button>
        </form>
      </div>

      <!-- Summary -->
      <div class="md:col-span-2">
        <div class="card p-5 sticky top-20">
          <h2 class="font-semibold mb-4">Order Summary</h2>
          <div class="space-y-3">
            {#each cart.items as item (item.product.id)}
              <div class="flex gap-3 items-center">
                <div class="w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                  {#if item.product.images[0]}
                    <img src={item.product.images[0]} alt={item.product.name} class="w-full h-full object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/48x48?text=P'; }} />
                  {/if}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium truncate">{item.product.name}</p>
                  <p class="text-xs text-muted-foreground">×{item.quantity}</p>
                </div>
                <p class="text-sm font-semibold">{formatPrice(item.product.currentPrice * item.quantity)}</p>
              </div>
            {/each}
          </div>
          <hr class="my-4 border-border" />
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(cart.total)}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted-foreground">Shipping</span>
              <span class="text-green-600 font-medium">Free</span>
            </div>
          </div>
          <div class="flex justify-between items-center mt-4 pt-4 border-t border-border">
            <span class="font-bold">Total</span>
            <span class="text-xl font-bold text-primary">{formatPrice(cart.total)}</span>
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>
