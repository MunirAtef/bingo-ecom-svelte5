interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
  leaving?: boolean;
}

function createToastStore() {
  let toasts = $state<Toast[]>([]);

  function add(message: string, type: Toast["type"] = "info") {
    const id = Math.random().toString(36).slice(2);
    toasts.push({ id, message, type });
    setTimeout(() => remove(id), 3500);
  }

  function remove(id: string) {
    const toast = toasts.find((t) => t.id === id);
    if (toast) toast.leaving = true;
    setTimeout(() => {
      const idx = toasts.findIndex((t) => t.id === id);
      if (idx > -1) toasts.splice(idx, 1);
    }, 300);
  }

  return {
    get toasts() { return toasts; },
    success: (msg: string) => add(msg, "success"),
    error: (msg: string) => add(msg, "error"),
    info: (msg: string) => add(msg, "info"),
    remove,
  };
}

export const toast = createToastStore();
