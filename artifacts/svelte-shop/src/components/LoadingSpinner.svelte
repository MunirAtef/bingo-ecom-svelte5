<script lang="ts">
  interface Props {
    size?: "sm" | "md" | "lg";
    fullPage?: boolean;
  }
  let { size = "md", fullPage = false }: Props = $props();

  const sizes: Record<string, string> = { sm: "w-5 h-5", md: "w-8 h-8", lg: "w-12 h-12" };
  let sizeClass = $derived(sizes[size] ?? sizes.md);
</script>

{#if fullPage}
  <div class="flex items-center justify-center min-h-[50vh]">
    <div class="{sizeClass} border-2 border-border border-t-primary rounded-full animate-spin"></div>
  </div>
{:else}
  <div class="{sizeClass} border-2 border-border border-t-primary rounded-full animate-spin"></div>
{/if}
