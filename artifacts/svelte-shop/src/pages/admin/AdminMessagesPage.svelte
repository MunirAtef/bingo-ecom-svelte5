<script lang="ts">
  import { onMount } from "svelte";
  import { contactApi, type ContactMessage } from "../../lib/api.js";
  import { auth } from "../../stores/auth.svelte.js";
  import { toast } from "../../stores/toast.svelte.js";
  import { navigate } from "../../lib/router.svelte.js";
  import { formatDateTime } from "../../lib/utils.js";
  import LoadingSpinner from "../../components/LoadingSpinner.svelte";

  let messages = $state<ContactMessage[]>([]);
  let loading = $state(true);
  let selected = $state<ContactMessage | null>(null);

  onMount(async () => {
    if (!auth.isAdmin) { navigate("/"); return; }
    await load();
  });

  async function load() {
    loading = true;
    try {
      const data = await contactApi.getAll();
      messages = data.messages;
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      loading = false;
    }
  }

  async function markRead(msg: ContactMessage) {
    if (msg.read) { selected = msg; return; }
    try {
      await contactApi.markRead(msg.id);
      msg.read = true;
      selected = msg;
      toast.success("Marked as read");
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  let unread = $derived(messages.filter(m => !m.read).length);
</script>

<div class="page-container">
  <div class="page-header">
    <h1 class="page-title">Contact Messages</h1>
    <p class="page-subtitle">{unread} unread, {messages.length} total</p>
  </div>

  {#if loading}
    <LoadingSpinner fullPage />
  {:else if messages.length === 0}
    <div class="text-center py-20 text-muted-foreground">No messages yet.</div>
  {:else}
    <div class="grid md:grid-cols-5 gap-5">
      <!-- List -->
      <div class="md:col-span-2 space-y-2">
        {#each messages as msg (msg.id)}
          <button
            onclick={() => markRead(msg)}
            class="w-full text-left card p-4 transition-all hover:shadow-md
              {selected?.id === msg.id ? 'border-primary ring-1 ring-primary/20' : ''}
              {!msg.read ? 'bg-accent/30' : ''}"
          >
            <div class="flex items-start gap-2">
              {#if !msg.read}
                <span class="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
              {:else}
                <span class="w-2 h-2 flex-shrink-0"></span>
              {/if}
              <div class="min-w-0 flex-1">
                <p class="font-semibold text-sm truncate">{msg.name}</p>
                <p class="text-xs text-muted-foreground truncate">{msg.subject}</p>
                <p class="text-xs text-muted-foreground mt-1">{formatDateTime(msg.createdAt)}</p>
              </div>
            </div>
          </button>
        {/each}
      </div>

      <!-- Detail -->
      <div class="md:col-span-3">
        {#if selected}
          <div class="card p-6 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div>
                <h2 class="font-semibold text-lg">{selected.subject}</h2>
                <p class="text-sm text-muted-foreground mt-0.5">{formatDateTime(selected.createdAt)}</p>
              </div>
              {#if selected.read}
                <span class="badge bg-green-100 text-green-800">Read</span>
              {:else}
                <span class="badge bg-orange-100 text-orange-800">Unread</span>
              {/if}
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-xs text-muted-foreground uppercase tracking-wide font-medium">From</p>
                <p class="text-sm font-medium mt-1">{selected.name}</p>
              </div>
              <div>
                <p class="text-xs text-muted-foreground uppercase tracking-wide font-medium">Email</p>
                <a href="mailto:{selected.email}" class="text-sm text-primary hover:underline mt-1 block">{selected.email}</a>
              </div>
            </div>

            <div>
              <p class="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-2">Message</p>
              <div class="bg-muted/40 rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</div>
            </div>

            <div class="flex gap-3">
              <a href="mailto:{selected.email}?subject=Re: {selected.subject}" class="btn-primary btn-sm">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Reply
              </a>
            </div>
          </div>
        {:else}
          <div class="flex flex-col items-center justify-center h-full min-h-[300px] text-center text-muted-foreground">
            <svg class="w-10 h-10 mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <p class="text-sm">Select a message to read</p>
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>
