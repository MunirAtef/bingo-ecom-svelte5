<script lang="ts">
  import { contactApi } from "../lib/api.js";
  import { toast } from "../stores/toast.svelte.js";

  let name = $state("");
  let email = $state("");
  let subject = $state("");
  let message = $state("");
  let loading = $state(false);
  let success = $state(false);

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    loading = true;
    try {
      await contactApi.submit({ name, email, subject, message });
      success = true;
      toast.success("Message sent! We'll get back to you soon.");
      name = ""; email = ""; subject = ""; message = "";
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      loading = false;
    }
  }
</script>

<div class="page-container max-w-5xl">
  <div class="grid md:grid-cols-5 gap-10">
    <!-- Info -->
    <div class="md:col-span-2 space-y-6">
      <div>
        <p class="text-primary text-sm font-semibold tracking-widest uppercase mb-2">Contact Us</p>
        <h1 class="font-serif text-3xl font-bold">Get in Touch</h1>
        <p class="text-muted-foreground mt-3 leading-relaxed">
          Have a question or need help? We're here for you. Send us a message and we'll respond as quickly as possible.
        </p>
      </div>

      <div class="space-y-4">
        {#each [
          { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Email", value: "support@bingo.com" },
          { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z", label: "Location", value: "Cairo, Egypt" },
          { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "Hours", value: "Mon–Fri, 9am–6pm" },
        ] as item}
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={item.icon}/>
              </svg>
            </div>
            <div>
              <p class="text-xs text-muted-foreground">{item.label}</p>
              <p class="text-sm font-medium">{item.value}</p>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Form -->
    <div class="md:col-span-3">
      <div class="card p-8">
        {#if success}
          <div class="text-center py-8">
            <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-semibold text-lg mb-1">Message sent!</h3>
            <p class="text-muted-foreground text-sm mb-6">We'll get back to you shortly.</p>
            <button class="btn-outline" onclick={() => success = false}>Send another</button>
          </div>
        {:else}
          <form onsubmit={handleSubmit} class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div class="form-group">
                <label class="label" for="c-name">Name</label>
                <input id="c-name" type="text" class="input" bind:value={name} required placeholder="John Doe" />
              </div>
              <div class="form-group">
                <label class="label" for="c-email">Email</label>
                <input id="c-email" type="email" class="input" bind:value={email} required placeholder="you@example.com" />
              </div>
            </div>
            <div class="form-group">
              <label class="label" for="c-subject">Subject</label>
              <input id="c-subject" type="text" class="input" bind:value={subject} required placeholder="How can we help?" />
            </div>
            <div class="form-group">
              <label class="label" for="c-message">Message</label>
              <textarea id="c-message" class="input" rows="5" bind:value={message} required placeholder="Tell us more..."></textarea>
            </div>
            <button type="submit" class="btn-primary w-full py-3" disabled={loading}>
              {#if loading}
                <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Sending...
              {:else}
                Send Message
              {/if}
            </button>
          </form>
        {/if}
      </div>
    </div>
  </div>
</div>
