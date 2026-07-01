import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api } from "@/services/api";

interface User {
  id: string;
  name: string;
  lastName?: string;
  phone?: string;
  email: string;
  token?: string;
  isAdmin?: boolean;
  address?: any;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<any>;
  register: (name: string, lastName: string, email: string, password: string, phone: string) => Promise<any>;
  verifyOTP: (email: string, otp: string) => Promise<any>;
  updateProfile: (profileData: any) => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("moderno_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("moderno_user", JSON.stringify(user));
      if (user.address) {
        localStorage.setItem("moderno_saved_address", JSON.stringify(user.address));
      } else {
        localStorage.removeItem("moderno_saved_address");
      }
    } else {
      localStorage.removeItem("moderno_user");
      localStorage.removeItem("moderno_saved_address");
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    const response = await api.login(email, password);
    const userData = response.data || response;
    // Check if the user data payload indicates unverified state
    const innerData = userData.data || userData;
    if (innerData && !innerData.requiresVerification) {
      setUser({
        id: innerData._id,
        name: innerData.name,
        lastName: innerData.lastName,
        email: innerData.email,
        phone: innerData.phone,
        token: innerData.token,
        isAdmin: innerData.isAdmin,
        address: innerData.address,
      });
    }
    return response;
  };

  const register = async (name: string, lastName: string, email: string, password: string, phone: string) => {
    const response = await api.register(name, lastName, email, password, phone);
    return response;
  };

  const verifyOTP = async (email: string, otp: string) => {
    const response = await api.verifyOTP(email, otp);
    const userData = response.data || response;
    setUser({
      id: userData._id,
      name: userData.name,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      token: userData.token,
      isAdmin: userData.isAdmin,
      address: userData.address,
    });
    return response;
  };

  const updateProfile = async (profileData: any) => {
    const response = await api.updateProfile(profileData);
    const updatedData = response.data || response;
    const innerData = updatedData.data || updatedData;
    
    // Get stored user to preserve token
    const saved = localStorage.getItem("moderno_user");
    const savedUser = saved ? JSON.parse(saved) : {};

    setUser({
      id: innerData._id,
      name: innerData.name,
      lastName: innerData.lastName,
      email: innerData.email,
      phone: innerData.phone,
      isAdmin: innerData.isAdmin,
      address: innerData.address,
      token: savedUser.token || innerData.token, // preserve token
    });
    return response;
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (e) {
      console.error("Logout API failed", e);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, verifyOTP, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
