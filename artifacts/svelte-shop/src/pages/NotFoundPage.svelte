<script lang="ts">
  import { navigate } from "../lib/router.svelte.js";
</script>

<div class="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
  <p class="font-serif text-8xl font-bold text-primary/20 select-none">404</p>
  <h1 class="font-serif text-2xl font-bold mt-2 mb-2">Page not found</h1>
  <p class="text-muted-foreground mb-8 max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
  <div class="flex gap-3">
    <button class="btn-primary" onclick={() => navigate("/")}>Go Home</button>
    <button class="btn-outline" onclick={() => navigate("/products")}>Browse Products</button>
  </div>
</div>
