import type { Product } from "../lib/api.js";

interface CartItem {
  product: Product;
  quantity: number;
}

function createCartStore() {
  let items = $state<CartItem[]>([]);
  let isOpen = $state(false);

  function add(product: Product, quantity = 1) {
    const existing = items.find((i) => i.product.id === product.id);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock);
    } else {
      items.push({ product, quantity });
    }
  }

  function remove(productId: string) {
    const idx = items.findIndex((i) => i.product.id === productId);
    if (idx > -1) items.splice(idx, 1);
  }

  function updateQty(productId: string, quantity: number) {
    const item = items.find((i) => i.product.id === productId);
    if (item) {
      if (quantity <= 0) remove(productId);
      else item.quantity = Math.min(quantity, item.product.stock);
    }
  }

  function clear() {
    items.length = 0;
  }

  function open() { isOpen = true; }
  function close() { isOpen = false; }
  function toggle() { isOpen = !isOpen; }

  return {
    get items() { return items; },
    get isOpen() { return isOpen; },
    get count() { return items.reduce((sum, i) => sum + i.quantity, 0); },
    get total() { return items.reduce((sum, i) => sum + i.product.currentPrice * i.quantity, 0); },
    add,
    remove,
    updateQty,
    clear,
    open,
    close,
    toggle,
  };
}

export const cart = createCartStore();
