import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">
        <p className="text-neutral-400">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4">
      <section className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-8 shadow-xl">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-neutral-400">
          Welcome! You are logged in.
        </p>

        {user && (
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm text-neutral-500">
                Name
              </p>
              <p className="text-lg font-medium">
                {user.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-neutral-500">
                Email
              </p>
              <p className="text-lg font-medium">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-neutral-500">
                User ID
              </p>
              <p className="text-sm text-neutral-300 break-all">
                {user.id}
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;