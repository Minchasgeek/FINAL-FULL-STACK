import { createContext, useEffect, useState } from "react";
import {
  deleteOwnProfile,
  getProfile,
  loginUser,
  registerUser,
  updateProfile,
} from "../services/auth.service";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setIsCheckingAuth(false);
        return;
      }

      try {
        const data = await getProfile();
        setUser(data.user);
      } catch (error) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    const data = await loginUser(credentials);
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data;
  };

  const register = async (userData) => {
    const data = await registerUser(userData);
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data;
  };

  const updateCurrentUser = async (profileData) => {
    const data = await updateProfile(profileData);
    setUser(data.user);
    return data;
  };

  const deleteCurrentUser = async () => {
    const data = await deleteOwnProfile();
    localStorage.removeItem("token");
    setUser(null);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isCheckingAuth,
        login,
        register,
        updateCurrentUser,
        deleteCurrentUser,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}