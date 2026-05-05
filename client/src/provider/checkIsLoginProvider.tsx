import { createContext, useContext, useState, type ReactNode } from "react";
import type { AuthContextDataType } from "../types";

export const AuthContext = createContext<AuthContextDataType | undefined>(undefined);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("checkIsLoginProvider must be used within a provider");
  }
  return context;
};

function CheckIsLoginProvider({ children }: { children: ReactNode }) {
  const [isLogined, setIsLogined] = useState<boolean>(!!localStorage.getItem("token"))
  const [user, setUser] = useState<{ id: string } | null>(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  
  return (
    <AuthContext.Provider value={{ isLogined, setIsLogined, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default CheckIsLoginProvider;
