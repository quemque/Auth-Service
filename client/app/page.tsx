import axios from "axios";
import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense } from "react";
import LogoutButton from "@/components/LogoutButton";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

type User = { name?: string; email: string };

async function getProfile(): Promise<User | null> {
  const cookie = (await cookies()).toString();
  if (!cookie) return null;

  const res = await axios.get<User>(`${API_URL}/users/profile`, {
    headers: { cookie },
    timeout: 8000,
    validateStatus: (s) => s === 200 || s === 401 || s === 403,
  });

  return res.status === 200 ? res.data : null;
}

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="w-full max-w-xs">
        <Suspense fallback={<p className="text-sm text-neutral-500">Loading…</p>}>
          <Account />
        </Suspense>
      </div>
    </main>
  );
}

async function Account() {
  const user = await getProfile();

  return (
    <>
      {user ? (
        <>
          <h1 className="mb-8 text-2xl font-semibold tracking-tight">Profile</h1>
          <dl className="mb-8 space-y-4">
            {user.name && (
              <div>
                <dt className="text-sm text-neutral-500">Name</dt>
                <dd>{user.name}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-neutral-500">Email</dt>
              <dd className="break-all">{user.email}</dd>
            </div>
          </dl>
          <LogoutButton />
        </>
      ) : (
        <>
          <h1 className="mb-8 text-2xl font-semibold tracking-tight">Welcome</h1>
          <div className="space-y-3 text-center text-sm font-medium">
            <Link
              href="/login"
              className="block rounded-md bg-neutral-900 py-2.5 text-white dark:bg-white dark:text-neutral-900"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="block rounded-md border border-neutral-300 py-2.5 dark:border-neutral-700"
            >
              Create account
            </Link>
          </div>
        </>
      )}
    </>
  );
}