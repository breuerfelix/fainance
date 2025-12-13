import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);

  const isSignedIn = Boolean(session?.user);
  const userLabel = session?.user?.name ?? session?.user?.email ?? "Guest";

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12 font-sans text-zinc-900">
      <div className="w-full max-w-2xl space-y-10 rounded-2xl border border-zinc-200 bg-white p-10 shadow-sm">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Fainance
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Sign in to start your shared budgeting workspace.
          </h1>
          <p className="text-sm text-zinc-600">
            We use OAuth so you can sync data across devices. Once signed in, we
            will keep your numbers available offline too.
          </p>
        </header>

        <div className="flex flex-col gap-3 rounded-xl bg-zinc-50 p-4 text-sm text-zinc-700">
          <div className="flex items-center justify-between">
            <span className="font-medium">Status</span>
            <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white">
              {isSignedIn ? "Signed in" : "Signed out"}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm text-zinc-600">
            <span>Account</span>
            <span className="font-medium text-zinc-900">{userLabel}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {isSignedIn ? (
            <form action="/api/auth/signout" method="post">
              <input type="hidden" name="callbackUrl" value="/" />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Sign out
              </button>
            </form>
          ) : (
            <form action="/api/auth/signin/github" method="post">
              <input type="hidden" name="callbackUrl" value="/" />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Sign in with GitHub
              </button>
            </form>
          )}

          <p className="text-sm text-zinc-600">
            Need another provider? We can add it after GitHub is wired up.
          </p>
        </div>
      </div>
    </main>
  );
}
