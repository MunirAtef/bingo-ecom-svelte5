const BASE_URL = "/api";

function getToken(): string | null {
  return localStorage.getItem("token");
}

function setToken(token: string) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  auth = false
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(auth ? authHeaders() : {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      message = err.message || err.error || message;
    } catch {}
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export { getToken, setToken, removeToken, authHeaders, request };

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  location?: {
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  currentPrice: number;
  originalPrice: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  product: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  user: string | { id: string; name: string; email: string };
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: {
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// Auth
export const authApi = {
  register: (data: { name: string; email: string; password: string; location?: object }) =>
    request<{ user: User; token: string }>("POST", "/auth/register", data),
  login: (email: string, password: string) =>
    request<{ user: User; token: string }>("POST", "/auth/login", { email, password }),
  me: () => request<{ user: User }>("GET", "/auth/me", undefined, true),
  logout: () => request<{ success: boolean }>("POST", "/auth/logout", undefined, true),
};

// Products
export const productsApi = {
  getAll: (search?: string) =>
    request<{ products: Product[] }>("GET", `/products${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  getById: (id: string) =>
    request<{ product: Product }>("GET", `/products/${id}`),
  create: (data: Partial<Product>) =>
    request<{ product: Product }>("POST", "/products", data, true),
  update: (id: string, data: Partial<Product>) =>
    request<{ product: Product }>("PUT", `/products/${id}`, data, true),
  delete: (id: string) =>
    request<{ success: boolean }>("DELETE", `/products/${id}`, undefined, true),
};

// Orders
export const ordersApi = {
  create: (data: { items: { productId: string; quantity: number }[]; shippingAddress: object; paymentId: string }) =>
    request<{ order: Order }>("POST", "/orders", data, true),
  myOrders: () =>
    request<{ orders: Order[] }>("GET", "/orders/my", undefined, true),
  getById: (id: string) =>
    request<{ order: Order }>("GET", `/orders/${id}`, undefined, true),
  getAll: () =>
    request<{ orders: Order[] }>("GET", "/orders", undefined, true),
  updateStatus: (id: string, status: OrderStatus) =>
    request<{ order: Order }>("PATCH", `/orders/${id}/status`, { status }, true),
};

// Contact
export const contactApi = {
  submit: (data: { name: string; email: string; subject: string; message: string }) =>
    request<{ success: boolean; message: string }>("POST", "/contact", data),
  getAll: () =>
    request<{ messages: ContactMessage[] }>("GET", "/contact", undefined, true),
  markRead: (id: string) =>
    request<{ success: boolean }>("PATCH", `/contact/${id}/read`, undefined, true),
};

// Health
export const healthApi = {
  check: () => request<{ status: string; timestamp: string }>("GET", "/health"),
};
