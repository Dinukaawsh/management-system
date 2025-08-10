const API_BASE_URL = "http://localhost:3001/api";

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: any[];
}

export interface LoginResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
  token: string;
}

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    companyName?: string;
    phone?: string;
    createdAt: string;
    updatedAt: string;
  };
  token: string;
}

export const api = {
  async login(
    email: string,
    password: string
  ): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || "Login failed",
          errors: data.errors,
        };
      }

      return data;
    } catch (error) {
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  },

  async register(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: "CLIENT" | "SUPPLIER";
    companyName?: string;
    phone?: string;
  }): Promise<ApiResponse<RegisterResponse>> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || "Registration failed",
          errors: data.errors,
        };
      }

      return data;
    } catch (error) {
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  },

  async verifyToken(token: string): Promise<ApiResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || "Token verification failed",
        };
      }

      return data;
    } catch (error) {
      return {
        success: false,
        message: "Network error. Please try again.",
      };
    }
  },
};
