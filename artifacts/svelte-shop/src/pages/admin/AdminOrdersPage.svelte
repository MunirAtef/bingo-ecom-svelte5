<script lang="ts">
  import { onMount } from "svelte";
  import { ordersApi, type Order, type OrderStatus } from "../../lib/api.js";
  import { auth } from "../../stores/auth.svelte.js";
  import { toast } from "../../stores/toast.svelte.js";
  import { navigate } from "../../lib/router.svelte.js";
  import { formatPrice, formatDateTime, getStatusColor } from "../../lib/utils.js";
  import LoadingSpinner from "../../components/LoadingSpinner.svelte";

  let orders = $state<Order[]>([]);
  let loading = $state(true);
  let updatingId = $state<string | null>(null);

  onMount(async () => {
    if (!auth.isAdmin) { navigate("/"); return; }
    await load();
  });

  async function load() {
    loading = true;
    try {
      const data = await ordersApi.getAll();
      orders = data.orders;
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      loading = false;
    }
  }

  const statuses: OrderStatus[] = ["pending", "processing", "shipped", "delivered", "cancelled"];

  async function changeStatus(id: string, status: OrderStatus) {
    updatingId = id;
    try {
      const data = await ordersApi.updateStatus(id, status);
      const idx = orders.findIndex(o => o.id === id);
      if (idx > -1) orders[idx] = data.order;
      toast.success("Status updated");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      updatingId = null;
    }
  }
</script>

<div class="page-container">
  <div class="page-header">
    <h1 class="page-title">All Orders</h1>
    <p class="page-subtitle">{orders.length} total orders</p>
  </div>

  {#if loading}
    <LoadingSpinner fullPage />
  {:else if orders.length === 0}
    <div class="text-center py-20 text-muted-foreground">No orders yet.</div>
  {:else}
    <div class="space-y-4">
      {#each orders as order (order.id)}
        {@const user = typeof order.user === "object" ? order.user : null}
        <div class="card p-5">
          <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <p class="font-mono text-xs text-muted-foreground">#{order.id}</p>
              <p class="text-sm text-muted-foreground">{formatDateTime(order.createdAt)}</p>
              {#if user}
                <p class="text-sm font-medium mt-0.5">{user.name} <span class="text-muted-foreground font-normal">({user.email})</span></p>
              {/if}
            </div>
            <div class="flex items-center gap-3">
              <span class="text-lg font-bold text-primary">{formatPrice(order.totalAmount)}</span>
              <select
                class="input py-1 px-2 text-sm w-auto"
                value={order.status}
                onchange={(e) => changeStatus(order.id, (e.target as HTMLSelectElement).value as OrderStatus)}
                disabled={updatingId === order.id}
              >
                {#each statuses as s}
                  <option value={s} class="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                {/each}
              </select>
            </div>
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            {#each order.items as item}
              <div class="flex items-center gap-2 bg-muted/50 rounded-lg px-2.5 py-1.5 text-xs">
                {#if item.image}
                  <img src={item.image} alt={item.name} class="w-5 h-5 rounded object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/20x20?text=P'; }} />
                {/if}
                <span>{item.name}</span>
                <span class="text-muted-foreground">×{item.quantity}</span>
              </div>
            {/each}
          </div>

          <div class="mt-2 text-xs text-muted-foreground">
            Ship to: {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.country}
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>
