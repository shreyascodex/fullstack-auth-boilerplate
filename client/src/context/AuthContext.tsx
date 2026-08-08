import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { getProfile } from "../api/auth";

type User = {
  id: string;
  name: string;
  email: string;
} | null;

type AuthContextType = {
  user: User;
  loading: boolean;
  login: (user: User) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      console.log("========== AUTH CONTEXT ==========");
      console.log("AuthProvider mounted");

      const token = localStorage.getItem("token");

      console.log("Stored token:", token);

      if (!token) {
        console.log("❌ No token found");
        setLoading(false);
        return;
      }

      try {
        console.log("📡 Calling GET /api/auth/profile...");

        const response = await getProfile();

        console.log("✅ Profile response:", response);

        setUser(response.user);
      } catch (error) {
        console.error("❌ Profile request failed:", error);

        localStorage.removeItem("token");
        setUser(null);
      } finally {
        console.log("Finished loading auth");
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  function login(user: User) {
    console.log("User logged in:", user);
    setUser(user);
  }

  function logout() {
    console.log("Logging out");

    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}