import { Outlet, NavLink, useLocation } from "react-router-dom";
import { Home, Search, LogIn, UserPlus } from "lucide-react";
import { motion } from "framer-motion";

const linkBase =
  "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition";
const inactive = "text-white/70 hover:text-white hover:bg-white/10";
const active = "text-white bg-white/15 ring-1 ring-white/10";

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-[#040512] text-white font-sans">
      {/* Animated neon background */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_18%_12%,rgba(99,102,241,0.28),transparent_60%),radial-gradient(900px_700px_at_82%_20%,rgba(34,211,238,0.20),transparent_60%),radial-gradient(900px_700px_at_48%_92%,rgba(236,72,153,0.18),transparent_60%),linear-gradient(180deg,#040512_0%,#070A18_55%,#040512_100%)]" />

        {/* Floating blobs */}
        <div className="absolute -left-52 -top-52 h-[620px] w-[620px] rounded-full bg-indigo-500/25 blur-[110px] animate-floaty" />
        <div className="absolute -right-56 top-10 h-[640px] w-[640px] rounded-full bg-cyan-400/18 blur-[120px] animate-floaty [animation-delay:-2s]" />
        <div className="absolute left-[22%] -bottom-72 h-[700px] w-[700px] rounded-full bg-fuchsia-500/16 blur-[130px] animate-floaty [animation-delay:-4s]" />

        {/* Subtle “aurora” sweep */}
        <div className="absolute inset-0 opacity-[0.10] bg-[linear-gradient(120deg,transparent_0%,rgba(34,211,238,0.22)_25%,rgba(99,102,241,0.20)_50%,rgba(236,72,153,0.18)_75%,transparent_100%)] bg-[length:200%_200%] animate-shimmer" />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:48px_48px]" />
        </div>

      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-20 border-b border-white/10 bg-[#050711]/65 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
              <Home className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold">AI Real Estate</div>
              <div className="text-xs text-white/60">
                personality match • image analysis • microinsights
              </div>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-2 md:flex">
            <NavLink
              to="/search"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? active : inactive}`
              }
            >
              <Search className="h-4 w-4" />
              Search
            </NavLink>

            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? active : inactive}`
              }
            >
              <LogIn className="h-4 w-4" />
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? active : inactive}`
              }
            >
              <UserPlus className="h-4 w-4" />
              Sign up
            </NavLink>
          </nav>

          {pathname !== "/search" ? (
            <NavLink
              to="/search"
              className="rounded-xl bg-gradient-to-r from-indigo-400 via-cyan-300 to-fuchsia-400 bg-[length:200%_200%] px-4 py-2 text-sm font-semibold text-black shadow-lg shadow-indigo-500/20 hover:opacity-95 animate-shimmer"
            >
              Start searching
            </NavLink>
          ) : (
            <div className="text-xs text-white/60">Searching</div>
          )}
        </div>
      </motion.header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-white/60">
          © {new Date().getFullYear()} AI Real Estate
        </div>
      </footer>
    </div>
  );
}
