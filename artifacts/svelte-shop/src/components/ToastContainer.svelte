<script lang="ts">
  import { toast } from "../stores/toast.svelte.js";
</script>

<div class="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
  {#each toast.toasts as t (t.id)}
    <div
      class="pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-xl shadow-lg border max-w-sm w-full
        {t.leaving ? 'toast-leave' : 'toast-enter'}
        {t.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
         t.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
         'bg-card border-border text-foreground'}"
    >
      {#if t.type === 'success'}
        <svg class="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      {:else if t.type === 'error'}
        <svg class="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      {:else}
        <svg class="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      {/if}
      <p class="text-sm font-medium flex-1">{t.message}</p>
      <button onclick={() => toast.remove(t.id)} class="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  {/each}
</div>
