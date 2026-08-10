"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Navbar() {
const supabase = createClient();
const router = useRouter();

const [user, setUser] = useState<unknown>(null);
const [mobileOpen, setMobileOpen] = useState(false);

useEffect(() => {
async function getUser() {
const {
data: { user },
} = await supabase.auth.getUser();

  setUser(user);
}

getUser();

const {
  data: { subscription },
} = supabase.auth.onAuthStateChange((_event, session) => {
  setUser(session?.user ?? null);
});

return () => {
  subscription.unsubscribe();
};

}, [supabase]);

async function handleLogout() {
await supabase.auth.signOut();

setUser(null);
setMobileOpen(false);

router.push("/");
router.refresh();

}

return (
<nav className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-xl">
<div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

    {/* LOGO */}

    <Link
      href="/"
      className="flex items-center gap-3"
      onClick={() => setMobileOpen(false)}
    >
      <div className="flex h-11 w-11 items-center justify-center bg-black text-lg font-black tracking-tight text-white">
        BS
      </div>

      <div>
        <h1 className="text-lg font-black tracking-[0.08em] text-black">
          BlackStone
        </h1>

        <p className="hidden text-[9px] font-medium uppercase tracking-[0.22em] text-gray-500 sm:block">
          Real Estate Investment
        </p>
      </div>
    </Link>

    {/* DESKTOP NAVIGATION */}

    <div className="hidden items-center gap-8 md:flex">

      <NavLink href="/" text="Home" />

      <NavLink href="/properties" text="Properties" />

      <NavLink href="/how-it-works" text="How It Works" />

      <NavLink href="/about" text="About" />

    </div>

    {/* DESKTOP ACTIONS */}

    <div className="hidden items-center gap-4 md:flex">

      {user ? (
        <>
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-gray-700 transition hover:text-black"
          >
            Dashboard
          </Link>

          <button
            onClick={handleLogout}
            className="border border-black bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            href="/login"
            className="text-sm font-semibold text-gray-700 transition hover:text-black"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="border border-black bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
          >
            Get Started
          </Link>
        </>
      )}

    </div>

    {/* MOBILE MENU BUTTON */}

    <button
      type="button"
      onClick={() => setMobileOpen(!mobileOpen)}
      className="flex h-10 w-10 items-center justify-center border border-black/10 text-black md:hidden"
      aria-label="Toggle navigation menu"
    >
      <span className="text-xl">
        {mobileOpen ? "×" : "☰"}
      </span>
    </button>

  </div>

  {/* MOBILE MENU */}

  {mobileOpen && (
    <div className="border-t border-black/10 bg-white px-5 py-6 md:hidden">

      <div className="flex flex-col gap-5">

        <NavLink
          href="/"
          text="Home"
          onClick={() => setMobileOpen(false)}
        />

        <NavLink
          href="/properties"
          text="Properties"
          onClick={() => setMobileOpen(false)}
        />

        <NavLink
          href="/how-it-works"
          text="How It Works"
          onClick={() => setMobileOpen(false)}
        />

        <NavLink
          href="/about"
          text="About"
          onClick={() => setMobileOpen(false)}
        />

        <div className="mt-2 border-t border-black/10 pt-5">

          {user ? (
            <div className="flex flex-col gap-3">

              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="border border-black px-5 py-3 text-center text-sm font-semibold text-black"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-black px-5 py-3 text-sm font-semibold text-white"
              >
                Logout
              </button>

            </div>
          ) : (
            <div className="flex flex-col gap-3">

              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="border border-black px-5 py-3 text-center text-sm font-semibold text-black"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="bg-black px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>

            </div>
          )}

        </div>

      </div>

    </div>
  )}

</nav>

);
}

function NavLink({
href,
text,
onClick,
}: {
href: string;
text: string;
onClick?: () => void;
}) {
return (
<Link
href={href}
onClick={onClick}
className="text-sm font-semibold text-gray-700 transition hover:text-black"
>
{text}
</Link>
);
}
