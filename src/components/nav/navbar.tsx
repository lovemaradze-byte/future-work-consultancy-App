import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/actions/auth";

export async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let role: "provider" | "client" | null = null;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    role = profile?.role ?? null;
  }

  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold text-neutral-900">
          Jobbr<span className="text-orange-600">.</span>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="text-neutral-600 hover:text-neutral-900">
            Find help
          </Link>
          {!user && (
            <Link href="/onboarding" className="text-neutral-600 hover:text-neutral-900">
              List your services
            </Link>
          )}
          {user && role === "provider" && (
            <Link href="/dashboard" className="text-neutral-600 hover:text-neutral-900">
              My listing
            </Link>
          )}
          {user ? (
            <form action={signOut}>
              <button className="rounded-lg bg-neutral-900 px-4 py-2 text-white transition hover:bg-neutral-700">
                Sign out
              </button>
            </form>
          ) : (
            <Link
              href="/sign-in"
              className="rounded-lg bg-orange-600 px-4 py-2 text-white transition hover:bg-orange-700"
            >
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export function NavbarFallback() {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold text-neutral-900">
          Jobbr<span className="text-orange-600">.</span>
        </Link>
      </nav>
    </header>
  );
}
