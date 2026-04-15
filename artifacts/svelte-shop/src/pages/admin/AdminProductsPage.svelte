<script lang="ts">
  import { onMount } from "svelte";
  import { productsApi, type Product } from "../../lib/api.js";
  import { auth } from "../../stores/auth.svelte.js";
  import { toast } from "../../stores/toast.svelte.js";
  import { navigate } from "../../lib/router.svelte.js";
  import { formatPrice } from "../../lib/utils.js";
  import LoadingSpinner from "../../components/LoadingSpinner.svelte";
  import Modal from "../../components/Modal.svelte";

  let products = $state<Product[]>([]);
  let loading = $state(true);
  let modalOpen = $state(false);
  let editingProduct = $state<Product | null>(null);
  let saving = $state(false);
  let deleteId = $state<string | null>(null);

  let form = $state({
    name: "",
    description: "",
    images: "",
    currentPrice: 0,
    originalPrice: 0,
    stock: 0,
  });

  onMount(async () => {
    if (!auth.isAdmin) { navigate("/"); return; }
    await load();
  });

  async function load() {
    loading = true;
    try {
      const data = await productsApi.getAll();
      products = data.products;
    } finally {
      loading = false;
    }
  }

  function openCreate() {
    editingProduct = null;
    form = { name: "", description: "", images: "", currentPrice: 0, originalPrice: 0, stock: 0 };
    modalOpen = true;
  }

  function openEdit(p: Product) {
    editingProduct = p;
    form = {
      name: p.name,
      description: p.description,
      images: p.images.join(", "),
      currentPrice: p.currentPrice,
      originalPrice: p.originalPrice,
      stock: p.stock,
    };
    modalOpen = true;
  }

  async function handleSave() {
    saving = true;
    try {
      const data = {
        name: form.name,
        description: form.description,
        images: form.images.split(",").map(s => s.trim()).filter(Boolean),
        currentPrice: Number(form.currentPrice),
        originalPrice: Number(form.originalPrice),
        stock: Number(form.stock),
      };
      if (editingProduct) {
        await productsApi.update(editingProduct.id, data);
        toast.success("Product updated");
      } else {
        await productsApi.create(data);
        toast.success("Product created");
      }
      modalOpen = false;
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      saving = false;
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    try {
      await productsApi.delete(id);
      toast.success("Product deleted");
      products = products.filter(p => p.id !== id);
    } catch (e) {
      toast.error((e as Error).message);
    }
  }
</script>

<div class="page-container">
  <div class="page-header flex items-center justify-between">
    <div>
      <h1 class="page-title">Products</h1>
      <p class="page-subtitle">Manage product catalog</p>
    </div>
    <button class="btn-primary" onclick={openCreate}>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
      </svg>
      Add Product
    </button>
  </div>

  {#if loading}
    <LoadingSpinner fullPage />
  {:else}
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-border bg-muted/40">
              <th class="text-left px-4 py-3 font-semibold text-muted-foreground">Product</th>
              <th class="text-left px-4 py-3 font-semibold text-muted-foreground">Price</th>
              <th class="text-left px-4 py-3 font-semibold text-muted-foreground">Stock</th>
              <th class="text-right px-4 py-3 font-semibold text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {#each products as product (product.id)}
              <tr class="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                      {#if product.images[0]}
                        <img src={product.images[0]} alt={product.name} class="w-full h-full object-cover" onerror={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/40x40?text=P'; }} />
                      {/if}
                    </div>
                    <div class="min-w-0">
                      <p class="font-medium truncate max-w-[200px]">{product.name}</p>
                      <p class="text-xs text-muted-foreground truncate max-w-[200px]">{product.description}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3">
                  <p class="font-semibold text-primary">{formatPrice(product.currentPrice)}</p>
                  {#if product.originalPrice > product.currentPrice}
                    <p class="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
                  {/if}
                </td>
                <td class="px-4 py-3">
                  <span class="badge {product.stock > 10 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}">
                    {product.stock}
                  </span>
                </td>
                <td class="px-4 py-3">
                  <div class="flex justify-end gap-2">
                    <button onclick={() => openEdit(product)} class="btn-outline btn-sm">Edit</button>
                    <button onclick={() => handleDelete(product.id)} class="btn-destructive btn-sm">Delete</button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
        {#if products.length === 0}
          <div class="text-center py-12 text-muted-foreground">No products yet. Create your first product.</div>
        {/if}
      </div>
    </div>
  {/if}
</div>

<Modal open={modalOpen} onclose={() => modalOpen = false} title={editingProduct ? "Edit Product" : "New Product"}>
  <form onsubmit={(e) => { e.preventDefault(); handleSave(); }} class="space-y-4">
    <div class="form-group">
      <label class="label">Name</label>
      <input type="text" class="input" bind:value={form.name} required />
    </div>
    <div class="form-group">
      <label class="label">Description</label>
      <textarea class="input" rows="3" bind:value={form.description} required></textarea>
    </div>
    <div class="form-group">
      <label class="label">Images (comma-separated URLs)</label>
      <input type="text" class="input" bind:value={form.images} placeholder="https://..." />
    </div>
    <div class="grid grid-cols-2 gap-3">
      <div class="form-group">
        <label class="label">Current Price ($)</label>
        <input type="number" step="0.01" min="0" class="input" bind:value={form.currentPrice} required />
      </div>
      <div class="form-group">
        <label class="label">Original Price ($)</label>
        <input type="number" step="0.01" min="0" class="input" bind:value={form.originalPrice} required />
      </div>
    </div>
    <div class="form-group">
      <label class="label">Stock</label>
      <input type="number" min="0" class="input" bind:value={form.stock} required />
    </div>
    <div class="flex gap-3 pt-2">
      <button type="button" class="btn-outline flex-1" onclick={() => modalOpen = false}>Cancel</button>
      <button type="submit" class="btn-primary flex-1" disabled={saving}>
        {saving ? "Saving..." : editingProduct ? "Update" : "Create"}
      </button>
    </div>
  </form>
</Modal>
