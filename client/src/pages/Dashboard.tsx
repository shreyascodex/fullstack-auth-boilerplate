import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-slate-950/50">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-400">Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">Welcome back, {user.name}</h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-700"
          >
            Logout
          </button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-sm text-slate-400">Name</p>
            <p className="mt-2 text-lg font-semibold">{user.name}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-sm text-slate-400">Email</p>
            <p className="mt-2 text-lg font-semibold">{user.email}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 md:col-span-2">
            <p className="text-sm text-slate-400">Account status</p>
            <p className="mt-2 text-lg font-semibold text-emerald-400">
              {user.emailVerified ? "Verified" : "Pending verification"}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;