import { Product } from "@/data/products";

const API_URL = "http://localhost:5000/api";

// Helper to get authorization header
const getAuthHeaders = (): HeadersInit => {
  const userJson = localStorage.getItem("moderno_user");
  if (userJson) {
    try {
      const user = JSON.parse(userJson);
      if (user && user.token) {
        return {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}`,
        };
      }
    } catch (e) {
      console.error("Error parsing user token", e);
    }
  }
  return {
    "Content-Type": "application/json",
  };
};

export interface ProductFilters {
  search?: string;
  category?: string[];
  priceRange?: [number, number];
  sizes?: string[];
  colors?: string[];
  minRating?: number;
  tags?: string[];
  sort?: string;
}

export const api = {
  // --- Products ---
  async getProducts(filters: ProductFilters = {}): Promise<Product[]> {
    const params = new URLSearchParams();

    if (filters.search) {
      params.append("search", filters.search);
    }
    if (filters.category && filters.category.length > 0) {
      params.append("category", filters.category.join(","));
    }
    if (filters.priceRange) {
      params.append("priceMin", filters.priceRange[0].toString());
      params.append("priceMax", filters.priceRange[1].toString());
    }
    if (filters.sizes && filters.sizes.length > 0) {
      params.append("sizes", filters.sizes.join(","));
    }
    if (filters.colors && filters.colors.length > 0) {
      params.append("colors", filters.colors.join(","));
    }
    if (filters.minRating && filters.minRating > 0) {
      params.append("rating", filters.minRating.toString());
    }
    if (filters.tags && filters.tags.length > 0) {
      params.append("tags", filters.tags.join(","));
    }
    if (filters.sort) {
      params.append("sort", filters.sort);
    }

    const res = await fetch(`${API_URL}/products?${params.toString()}`);
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    return res.json();
  },

  async getProduct(id: string): Promise<Product> {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) {
      throw new Error(`Product not found: ${id}`);
    }
    return res.json();
  },

  // --- Auth ---
  async login(email: string, password?: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Invalid credentials");
    }

    return res.json();
  },

  async register(name: string, lastName: string, email: string, password?: string, phone?: string) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, lastName, email, password, phone }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Registration failed");
    }

    return res.json();
  },

  async verifyOTP(email: string, otp: string) {
    const res = await fetch(`${API_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "OTP verification failed");
    }

    return res.json();
  },

  async forgotPassword(email: string) {
    const res = await fetch(`${API_URL}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to request OTP code");
    }

    return res.json();
  },

  async resetPassword(email: string, otp: string, newPassword?: string) {
    const res = await fetch(`${API_URL}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp, newPassword }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to reset password");
    }

    return res.json();
  },

  async getProfile() {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to load profile");
    }

    return res.json();
  },

  async logout() {
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Logout failed");
    }

    return res.json();
  },

  // --- Orders ---
  async createOrder(orderData: {
    orderItems: any[];
    shippingAddress: {
      address: string;
      city: string;
      postalCode: string;
      country: string;
    };
    paymentMethod: string;
    itemsPrice: number;
    shippingPrice: number;
    totalPrice: number;
  }) {
    const res = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to place order");
    }

    return res.json();
  },

  async getMyOrders() {
    const res = await fetch(`${API_URL}/orders/myorders`, {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to load orders");
    }

    return res.json();
  },

  async updateProfile(profileData: { name?: string; lastName?: string; phone?: string; password?: string; address?: any }) {
    const res = await fetch(`${API_URL}/auth/profile`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to update profile");
    }

    return res.json();
  },

  async subscribe(email: string) {
    const res = await fetch(`${API_URL}/auth/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Failed to subscribe to newsletter");
    }

    return res.json();
  },
};
