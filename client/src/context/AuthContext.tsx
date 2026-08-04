import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";


type User = {
  id: string;
  name: string;
  email: string;
} | null;


type AuthContextType = {
  user: User;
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


  function login(user: User) {
    setUser(user);
  }


  function logout() {
    setUser(null);
  }


  return (
    <AuthContext.Provider
      value={{
        user,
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