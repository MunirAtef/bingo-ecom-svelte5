<script lang="ts">
  import type { Snippet } from "svelte";

  let { open, onclose, title, children }: {
    open: boolean;
    onclose: () => void;
    title: string;
    children: Snippet;
  } = $props();
</script>

{#if open}
  <!-- Backdrop -->
  <button
    class="fixed inset-0 bg-black/50 z-50 cursor-default"
    onclick={onclose}
    aria-label="Close modal"
  ></button>

  <!-- Dialog -->
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
    <div class="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg pointer-events-auto max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between px-6 py-4 border-b border-border">
        <h2 class="font-semibold text-lg">{title}</h2>
        <button onclick={onclose} class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="p-6">
        {@render children()}
      </div>
    </div>
  </div>
{/if}
