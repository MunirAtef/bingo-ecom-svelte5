<script lang="ts">
  import { onMount } from "svelte";
  import { ordersApi, type Order } from "../lib/api.js";
  import { auth } from "../stores/auth.svelte.js";
  import { navigate } from "../lib/router.svelte.js";
  import { formatPrice, formatDateTime, getStatusColor } from "../lib/utils.js";
  import LoadingSpinner from "../components/LoadingSpinner.svelte";
  import EmptyState from "../components/EmptyState.svelte";

  let orders = $state<Order[]>([]);
  let loading = $state(true);
  let error = $state("");

  onMount(async () => {
    if (!auth.isAuthenticated) {
      navigate("/login");
      return;
    }
    try {
      const data = await ordersApi.myOrders();
      orders = data.orders;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  });
</script>

<div class="page-container">
  <div class="page-header">
    <h1 class="page-title">My Orders</h1>
    <p class="page-subtitle">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>
  </div>

  {#if loading}
    <LoadingSpinner fullPage />
  {:else if error}
    <div class="text-center py-16 text-destructive">{error}</div>
  {:else if orders.length === 0}
    <EmptyState
      title="No orders yet"
      description="Start shopping to place your first order"
      action={() => navigate("/products")}
      actionLabel="Shop Now"
    />
  {:else}
    <div class="space-y-4">
      {#each orders as order (order.id)}
        <button
          onclick={() => navigate(`/orders/${order.id}`)}
          class="card w-full text-left p-5 hover:shadow-md transition-shadow cursor-pointer block"
        >
          <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <p class="font-mono text-xs text-muted-foreground">#{order.id}</p>
              <p class="text-sm text-muted-foreground mt-0.5">{formatDateTime(order.createdAt)}</p>
            </div>
            <span class="badge {getStatusColor(order.status)} capitalize">{order.status}</span>
          </div>

          <div class="flex items-center gap-3">
            <div class="flex -space-x-2">
              {#each order.items.slice(0, 3) as item}
                <div class="w-9 h-9 rounded-lg border-2 border-card overflow-hidden bg-muted flex-shrink-0">
                  {#if item.image}
                    <img src={item.image} alt={item.name} class="w-full h-full object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/36x36?text=P'; }} />
                  {/if}
                </div>
              {/each}
              {#if order.items.length > 3}
                <div class="w-9 h-9 rounded-lg border-2 border-card bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                  +{order.items.length - 3}
                </div>
              {/if}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium truncate">
                {order.items.map(i => i.name).join(", ")}
              </p>
              <p class="text-xs text-muted-foreground">{order.items.reduce((s, i) => s + i.quantity, 0)} item{order.items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}</p>
            </div>
            <div class="text-right">
              <p class="font-bold text-primary">{formatPrice(order.totalAmount)}</p>
            </div>
          </div>
        </button>
      {/each}
    </div>
  {/if}
</div>
