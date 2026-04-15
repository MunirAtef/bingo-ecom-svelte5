import { authApi, setToken, removeToken, getToken, type User } from "../lib/api.js";

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  initialized: boolean;
}

function createAuthStore() {
  let state = $state<AuthState>({
    user: null,
    token: getToken(),
    loading: false,
    initialized: false,
  });

  async function init() {
    if (state.token) {
      state.loading = true;
      try {
        const data = await authApi.me();
        state.user = data.user;
      } catch {
        removeToken();
        state.token = null;
        state.user = null;
      } finally {
        state.loading = false;
      }
    }
    state.initialized = true;
  }

  async function login(email: string, password: string) {
    state.loading = true;
    try {
      const data = await authApi.login(email, password);
      setToken(data.token);
      state.token = data.token;
      state.user = data.user;
      return data;
    } finally {
      state.loading = false;
    }
  }

  async function register(name: string, email: string, password: string, location?: object) {
    state.loading = true;
    try {
      const data = await authApi.register({ name, email, password, location });
      setToken(data.token);
      state.token = data.token;
      state.user = data.user;
      return data;
    } finally {
      state.loading = false;
    }
  }

  async function logout() {
    try {
      await authApi.logout();
    } catch {}
    removeToken();
    state.token = null;
    state.user = null;
  }

  return {
    get user() { return state.user; },
    get token() { return state.token; },
    get loading() { return state.loading; },
    get initialized() { return state.initialized; },
    get isAuthenticated() { return !!state.user; },
    get isAdmin() { return state.user?.role === "admin"; },
    init,
    login,
    register,
    logout,
  };
}

export const auth = createAuthStore();
