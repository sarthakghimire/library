import { useState } from "react";
import { getFromLocalStorage, saveToLocalStorage } from "../utils/localStorage";

export const useAuth = () => {
  const [user, setUser] = useState(getFromLocalStorage("user", null));

  const login = (isAdmin) => {
    const userData = {
      isAuthenticated: true,
      isAdmin,
      id: `user-${Date.now()}`,
    };
    saveToLocalStorage("user", userData);
    setUser(userData);
  };

  const logout = () => {
    saveToLocalStorage("user", null);
    setUser(null);
  };

  return { user, login, logout };
};
