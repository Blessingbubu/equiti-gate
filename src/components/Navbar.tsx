
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-[#0B0B0A]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">

        {/* BRAND */}
        <Link
          href="/"
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center border border-[#C6A15B]/60 bg-[#151513] text-lg font-black tracking-tight text-[#C6A15B] transition group-hover:border-[#C6A15B]">
            BS
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-[0.12em] text-white">
              BLACKSTONE
            </h1>

            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-stone-400">
              Real Assets & Investments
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

        {/* ACTIONS */}
        <div className="hidden items-center gap-5 md:flex">

          <Link
            href="/login"
            className="text-sm font-medium text-stone-300 transition hover:text-[#C6A15B]"
          >
            Login
          </Link>

          <Link
            href="/invest"
            className="border border-[#C6A15B] bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#0B0B0A] transition hover:bg-[#D4B875]"
          >
            Start Investing
          </Link>

        </div>

        {/* MOBILE ACTION */}
        <Link
          href="/login"
          className="border border-stone-700 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-stone-200 md:hidden"
        >
          Login
        </Link>

      </div>
    </nav>
  );
}

function NavLink({
  href,
  text,
}: {
  href: string;
  text: string;
}) {
  return (
    <Link
      href={href}
      className="relative text-sm font-medium text-stone-300 transition hover:text-[#C6A15B]"
    >
      {text}
    </Link>
  );
}
