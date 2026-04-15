type Route = {
  path: string;
  params?: Record<string, string>;
};

function createRouter() {
  let current = $state<Route>({ path: window.location.pathname });

  function navigate(path: string) {
    window.history.pushState(null, "", path);
    current = { path };
  }

  function matchPath(pattern: string, path: string): Record<string, string> | null {
    const patternParts = pattern.split("/").filter(Boolean);
    const pathParts = path.split("/").filter(Boolean);
    if (patternParts.length !== pathParts.length) return null;
    const params: Record<string, string> = {};
    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(":")) {
        params[patternParts[i].slice(1)] = pathParts[i];
      } else if (patternParts[i] !== pathParts[i]) {
        return null;
      }
    }
    return params;
  }

  if (typeof window !== "undefined") {
    window.addEventListener("popstate", () => {
      current = { path: window.location.pathname };
    });
  }

  return {
    get path() { return current.path; },
    navigate,
    matchPath,
  };
}

export const router = createRouter();

export function navigate(path: string) {
  router.navigate(path);
}
