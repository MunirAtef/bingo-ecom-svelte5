<script lang="ts">
  import { onMount } from "svelte";
  import { ordersApi, type Order } from "../lib/api.js";
  import { navigate } from "../lib/router.svelte.js";
  import { formatPrice, formatDateTime, getStatusColor } from "../lib/utils.js";
  import LoadingSpinner from "../components/LoadingSpinner.svelte";

  let { id }: { id: string } = $props();

  let order = $state<Order | null>(null);
  let loading = $state(true);
  let error = $state("");

  onMount(async () => {
    try {
      const data = await ordersApi.getById(id);
      order = data.order;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  });

  const steps = ["pending", "processing", "shipped", "delivered"];
</script>

<div class="page-container max-w-3xl">
  <button onclick={() => navigate("/orders")} class="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
    </svg>
    Back to Orders
  </button>

  {#if loading}
    <LoadingSpinner fullPage />
  {:else if error}
    <div class="text-center py-16 text-destructive">{error}</div>
  {:else if order}
    <div class="space-y-5">
      <!-- Header -->
      <div class="card p-6">
        <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h1 class="font-serif text-2xl font-bold">Order Details</h1>
            <p class="font-mono text-sm text-muted-foreground mt-1">#{order.id}</p>
            <p class="text-sm text-muted-foreground">{formatDateTime(order.createdAt)}</p>
          </div>
          <span class="badge {getStatusColor(order.status)} text-sm capitalize px-3 py-1">{order.status}</span>
        </div>

        <!-- Progress -->
        {#if order.status !== "cancelled"}
          <div class="mt-4">
            <div class="flex items-center">
              {#each steps as step, i}
                {@const activeIdx = steps.indexOf(order.status)}
                {@const done = i <= activeIdx}
                <div class="flex-1 flex items-center">
                  <div class="flex flex-col items-center gap-1">
                    <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                      {done ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}">
                      {#if done && i < activeIdx}
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                        </svg>
                      {:else}
                        {i + 1}
                      {/if}
                    </div>
                    <span class="text-xs capitalize text-center {done ? 'text-primary font-medium' : 'text-muted-foreground'}">{step}</span>
                  </div>
                  {#if i < steps.length - 1}
                    <div class="flex-1 h-0.5 mx-1 {i < activeIdx ? 'bg-primary' : 'bg-muted'}"></div>
                  {/if}
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>

      <!-- Items -->
      <div class="card p-6">
        <h2 class="font-semibold mb-4">Items</h2>
        <div class="space-y-3">
          {#each order.items as item}
            <div class="flex items-center gap-3 py-2 border-b border-border last:border-0">
              <div class="w-14 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                {#if item.image}
                  <img src={item.image} alt={item.name} class="w-full h-full object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/56x56?text=P'; }} />
                {/if}
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-medium text-sm">{item.name}</p>
                <p class="text-xs text-muted-foreground">{formatPrice(item.price)} × {item.quantity}</p>
              </div>
              <p class="font-semibold text-sm">{formatPrice(item.price * item.quantity)}</p>
            </div>
          {/each}
        </div>
        <div class="flex justify-between items-center mt-4 pt-4 border-t border-border">
          <span class="font-semibold">Total</span>
          <span class="text-xl font-bold text-primary">{formatPrice(order.totalAmount)}</span>
        </div>
      </div>

      <!-- Shipping -->
      <div class="card p-6">
        <h2 class="font-semibold mb-3">Shipping Address</h2>
        <div class="text-muted-foreground text-sm space-y-0.5">
          <p>{order.shippingAddress.address}</p>
          <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
          <p>{order.shippingAddress.country}</p>
        </div>
      </div>
    </div>
  {/if}
</div>
