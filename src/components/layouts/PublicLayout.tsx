import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useStore } from "../../lib/store";
import { Logo } from "../Logo";
import { SearchBar } from "../SearchBar";
import { Button } from "../ui";

const links = [
  { to: "/", label: "Home" },
  { to: "/explore-ideas", label: "Explore Ideas" },
  { to: "/investors", label: "Investors" },
  { to: "/businesses", label: "Businesses" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { currentUser } = useStore();
  const dash =
    currentUser?.role === "admin"
      ? "/admin/overview"
      : currentUser
        ? `/app/${currentUser.role}/overview`
        : "/login";

  return (
    <div className="min-h-screen bg-canvas">
      <div className="bg-navy px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white/85">
        VentureBridge · Pitch · Connect · Grow — Bridging Ideas, Investors and Opportunities
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-2xs backdrop-blur">
        {/* Balanced 3-column header: Large Logo left, Long SearchBar centered, Auth right */}
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-2 md:gap-8">
          <Link to="/" className="shrink-0">
            <Logo className="h-14 sm:h-16 md:h-20" />
          </Link>

          {/* Centered long search bar with voice search */}
          <div className="hidden justify-center md:flex">
            <div className="w-full max-w-2xl">
              <SearchBar />
            </div>
          </div>

          <div className="hidden items-center justify-end gap-2 lg:flex">
            {currentUser ? (
              <Link to={dash}>
                <Button>Open {currentUser.role === "admin" ? "Super Admin" : currentUser.role} Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>
                    <Sparkles className="h-4 w-4" /> Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          <div className="flex justify-end lg:hidden">
            <button
              className="rounded-xl p-2 hover:bg-slate-100"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Centered Desktop navigation bar */}
        <div className="hidden border-t border-slate-100 bg-slate-50/80 lg:block">
          <nav className="mx-auto flex max-w-7xl items-center justify-center gap-7 px-4 py-2.5 text-sm font-medium text-muted">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `relative py-0.5 transition ${
                    isActive
                      ? "font-semibold text-royal after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:rounded-full after:bg-royal"
                      : "hover:text-navy"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile search bar */}
        <div className="border-t border-slate-100 px-4 py-2.5 md:hidden">
          <SearchBar />
        </div>

        {open ? (
          <div className="space-y-2 border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-royal/10 text-royal" : "text-navy hover:bg-slate-50"
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex gap-2 pt-2">
              {currentUser ? (
                <Link to={dash} className="flex-1" onClick={() => setOpen(false)}>
                  <Button className="w-full">Open Dashboard</Button>
                </Link>
              ) : (
                <>
                  <Link to="/login" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register" className="flex-1" onClick={() => setOpen(false)}>
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        ) : null}
      </header>
      <Outlet />
      <footer className="mt-8 border-t border-slate-200 bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Logo light className="h-16" />
            <p className="mt-3 text-sm text-white/70">
              Pitch · Connect · Grow — Bridging Ideas, Investors and Opportunities across India&apos;s unified 4-role startup ecosystem.
            </p>
          </div>
          <div>
            <div className="font-semibold">Platform</div>
            <div className="mt-3 grid gap-2 text-sm text-white/70">
              <Link to="/about" className="hover:text-white">About</Link>
              <Link to="/how-it-works" className="hover:text-white">How it works</Link>
              <Link to="/pricing" className="hover:text-white">Pricing</Link>
              <Link to="/explore-ideas" className="hover:text-white">Explore ideas</Link>
              <Link to="/documents" className="hover:text-white">Documentation</Link>
            </div>
          </div>
          <div>
            <div className="font-semibold">Support</div>
            <div className="mt-3 grid gap-2 text-sm text-white/70">
              <Link to="/help" className="hover:text-white">Help Center</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
              <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            </div>
          </div>
          <div>
            <div className="font-semibold">Connect</div>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-white/70">
              <a href="#" className="hover:text-white">LinkedIn</a>
              <span>·</span>
              <a href="#" className="hover:text-white">X</a>
              <span>·</span>
              <a href="#" className="hover:text-white">Instagram</a>
              <span>·</span>
              <a href="#" className="hover:text-white">YouTube</a>
            </div>
            <p className="mt-3 text-xs text-white/60">
              info@venturebridgly.com · +91 9004207813
            </p>
            <p className="mt-1 text-xs text-white/50">
              Maharishi Nagar, IIM Road, Lucknow, UP – 226013
            </p>
          </div>
        </div>
        {/* Copyright & Credit Bar */}
        <div className="border-t border-white/10 px-4 py-5">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-white/60">© {new Date().getFullYear()} VentureBridge. All rights reserved.</p>
            <p className="text-sm text-white/60">
              Developed &amp; Designed by{" "}
              <a
                href="https://svmitsolutions.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-indigo-300 transition-colors"
              >
                SVM IT Solutions
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
