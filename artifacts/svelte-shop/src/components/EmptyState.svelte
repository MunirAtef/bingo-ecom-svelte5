<script lang="ts">
  let { title, description, action, actionLabel }: {
    title: string;
    description?: string;
    action?: () => void;
    actionLabel?: string;
  } = $props();
</script>

<div class="flex flex-col items-center justify-center py-20 text-center gap-4">
  <div class="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
    <svg class="w-10 h-10 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
    </svg>
  </div>
  <div>
    <h3 class="font-semibold text-lg">{title}</h3>
    {#if description}
      <p class="text-muted-foreground text-sm mt-1 max-w-xs">{description}</p>
    {/if}
  </div>
  {#if action && actionLabel}
    <button class="btn-primary mt-2" onclick={action}>{actionLabel}</button>
  {/if}
</div>
