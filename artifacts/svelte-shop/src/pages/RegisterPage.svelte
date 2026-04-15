<script lang="ts">
  import { auth } from "../stores/auth.svelte.js";
  import { toast } from "../stores/toast.svelte.js";
  import { navigate } from "../lib/router.svelte.js";

  let name = $state("");
  let email = $state("");
  let password = $state("");
  let address = $state("");
  let city = $state("");
  let postalCode = $state("");
  let country = $state("");
  let loading = $state(false);
  let error = $state("");

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    loading = true;
    error = "";
    try {
      const location = address ? { address, city, postalCode, country } : undefined;
      await auth.register(name, email, password, location);
      toast.success("Account created! Welcome to Bingo.");
      navigate("/");
    } catch (err) {
      error = (err as Error).message;
    } finally {
      loading = false;
    }
  }
</script>

<div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <h1 class="font-serif text-3xl font-bold mb-2">Create an account</h1>
      <p class="text-muted-foreground">Join Bingo and start shopping</p>
    </div>

    <div class="card p-8 shadow-lg">
      {#if error}
        <div class="mb-4 px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
          {error}
        </div>
      {/if}

      <form onsubmit={handleSubmit} class="space-y-4">
        <div class="form-group">
          <label class="label" for="name">Full name</label>
          <input id="name" type="text" class="input" placeholder="John Doe" bind:value={name} required />
        </div>

        <div class="form-group">
          <label class="label" for="email">Email address</label>
          <input id="email" type="email" class="input" placeholder="you@example.com" bind:value={email} required autocomplete="email" />
        </div>

        <div class="form-group">
          <label class="label" for="password">Password</label>
          <input id="password" type="password" class="input" placeholder="Min. 8 characters" bind:value={password} required minlength="8" autocomplete="new-password" />
        </div>

        <hr class="border-border" />
        <p class="text-xs text-muted-foreground font-medium uppercase tracking-wide">Shipping address (optional)</p>

        <div class="form-group">
          <label class="label" for="address">Street address</label>
          <input id="address" type="text" class="input" placeholder="123 Main St" bind:value={address} />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <label class="label" for="city">City</label>
            <input id="city" type="text" class="input" placeholder="Cairo" bind:value={city} />
          </div>
          <div class="form-group">
            <label class="label" for="postal">Postal code</label>
            <input id="postal" type="text" class="input" placeholder="12345" bind:value={postalCode} />
          </div>
        </div>

        <div class="form-group">
          <label class="label" for="country">Country</label>
          <input id="country" type="text" class="input" placeholder="Egypt" bind:value={country} />
        </div>

        <button type="submit" class="btn-primary w-full py-3 text-base mt-2" disabled={loading}>
          {#if loading}
            <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            Creating account...
          {:else}
            Create Account
          {/if}
        </button>
      </form>
    </div>

    <p class="text-center mt-6 text-sm text-muted-foreground">
      Already have an account?
      <button onclick={() => navigate("/login")} class="text-primary font-semibold hover:underline ml-1">
        Sign in
      </button>
    </p>
  </div>
</div>
