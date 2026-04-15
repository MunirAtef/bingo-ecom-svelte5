<script lang="ts">
  import { auth } from "../stores/auth.svelte.js";
  import { toast } from "../stores/toast.svelte.js";
  import { navigate } from "../lib/router.svelte.js";

  let email = $state("");
  let password = $state("");
  let loading = $state(false);
  let error = $state("");

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    loading = true;
    error = "";
    try {
      await auth.login(email, password);
      toast.success("Welcome back!");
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
      <h1 class="font-serif text-3xl font-bold mb-2">Welcome back</h1>
      <p class="text-muted-foreground">Sign in to your Bingo account</p>
    </div>

    <div class="card p-8 shadow-lg">
      {#if error}
        <div class="mb-4 px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
          {error}
        </div>
      {/if}

      <form onsubmit={handleSubmit} class="space-y-4">
        <div class="form-group">
          <label class="label" for="email">Email address</label>
          <input
            id="email"
            type="email"
            class="input"
            placeholder="you@example.com"
            bind:value={email}
            required
            autocomplete="email"
          />
        </div>

        <div class="form-group">
          <label class="label" for="password">Password</label>
          <input
            id="password"
            type="password"
            class="input"
            placeholder="••••••••"
            bind:value={password}
            required
            autocomplete="current-password"
          />
        </div>

        <button type="submit" class="btn-primary w-full py-3 text-base mt-2" disabled={loading}>
          {#if loading}
            <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            Signing in...
          {:else}
            Sign In
          {/if}
        </button>
      </form>
    </div>

    <p class="text-center mt-6 text-sm text-muted-foreground">
      Don't have an account?
      <button onclick={() => navigate("/register")} class="text-primary font-semibold hover:underline ml-1">
        Create one
      </button>
    </p>
  </div>
</div>
