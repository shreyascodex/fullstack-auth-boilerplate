import { Navigate } from "react-router-dom";

import { useAuth } from "./context/AuthContext";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-slate-300">Loading your session...</p>
      </main>
    );
  }

  return <Navigate to={user ? "/dashboard" : "/login"} replace />;
}

export default App;