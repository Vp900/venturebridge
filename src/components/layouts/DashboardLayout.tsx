import {
  AlertTriangle,
  Bell,
  Building2,
  CircleDollarSign,
  Compass,
  FolderKanban,
  GitMerge,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../../lib/store";
import { Logo } from "../Logo";
import { SearchBar } from "../SearchBar";
import { Badge } from "../ui";

const icons: Record<string, ReactNode> = {
  overview: <LayoutDashboard className="h-4 w-4" />,
  profile: <UserRound className="h-4 w-4" />,
  ideas: <Lightbulb className="h-4 w-4" />,
  explore: <Compass className="h-4 w-4" />,
  people: <Users className="h-4 w-4" />,
  biz: <Building2 className="h-4 w-4" />,
  messages: <MessageSquare className="h-4 w-4" />,
  alerts: <Bell className="h-4 w-4" />,
  plan: <CircleDollarSign className="h-4 w-4" />,
  settings: <Settings className="h-4 w-4" />,
  match: <GitMerge className="h-4 w-4" />,
  verify: <ShieldCheck className="h-4 w-4" />,
  spark: <Sparkles className="h-4 w-4" />,
  admin: <ShieldAlert className="h-4 w-4" />,
  categories: <FolderKanban className="h-4 w-4" />,
  reports: <AlertTriangle className="h-4 w-4" />,
};

function item(to: string, label: string, icon: string) {
  return { to, label, icon };
}

export const NAV = {
  pitcher: [
    item("overview", "Overview", "overview"),
    item("profile", "My Profile", "profile"),
    item("ideas/new", "Submit New Idea", "spark"),
    item("ideas", "My Ideas", "ideas"),
    item("investors", "Explore Investors", "people"),
    item("businesses", "Explore Businesses", "biz"),
    item("matches", "Three-way matches", "match"),
    item("connections", "My Connections", "people"),
    item("messages", "Messages", "messages"),
    item("notifications", "Notifications", "alerts"),
    item("verification", "Verification", "verify"),
    item("subscription", "Subscription", "plan"),
    item("settings", "Settings", "settings"),
  ],
  investor: [
    item("overview", "Overview", "overview"),
    item("profile", "My Profile", "profile"),
    item("ideas", "Explore Ideas", "ideas"),
    item("businesses", "Explore Businesses", "biz"),
    item("saved", "Saved Ideas", "ideas"),
    item("interested", "Interested Ideas", "spark"),
    item("matches", "Three-way matches", "match"),
    item("connections", "My Connections", "people"),
    item("messages", "Messages", "messages"),
    item("notifications", "Notifications", "alerts"),
    item("preferences", "Investment Preferences", "plan"),
    item("verification", "Verification", "verify"),
    item("subscription", "Subscription", "plan"),
    item("settings", "Settings", "settings"),
  ],
  business: [
    item("overview", "Overview", "overview"),
    item("profile", "Company Profile", "profile"),
    item("requirements", "Business Requirements", "spark"),
    item("ideas", "Explore Ideas", "ideas"),
    item("investors", "Explore Investors", "people"),
    item("matches", "Three-way matches", "match"),
    item("connections", "My Connections", "people"),
    item("messages", "Messages", "messages"),
    item("collaborations", "Collaboration Requests", "biz"),
    item("notifications", "Notifications", "alerts"),
    item("verification", "Verification", "verify"),
    item("subscription", "Subscription", "plan"),
    item("settings", "Settings", "settings"),
  ],
  admin: [
    item("overview", "Super Admin Overview", "admin"),
    item("users", "All Users & Roles", "people"),
    item("ideas", "Ideas Moderation", "ideas"),
    item("requirements", "Business Requirements", "biz"),
    item("categories", "Categories", "categories"),
    item("reports", "Reports & Safety", "reports"),
    item("messages", "Messages", "messages"),
    item("notifications", "Notifications", "alerts"),
    item("settings", "Platform Settings", "settings"),
  ],
};

export function DashboardLayout({ role }: { role: "pitcher" | "investor" | "business" | "admin" }) {
  const [open, setOpen] = useState(false);
  const { currentUser, logout, notifications } = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const items = NAV[role];
  const unread = notifications.filter((n) => n.userId === currentUser?.id && !n.read).length;
  const base = role === "admin" ? "/admin" : `/app/${role}`;

  return (
    <div className="min-h-screen bg-canvas">
      <div className="flex min-h-screen">
        {open ? (
          <div
            className="fixed inset-0 z-30 bg-navy/40 backdrop-blur-xs lg:hidden"
            onClick={() => setOpen(false)}
          />
        ) : null}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto border-r border-slate-100 bg-white p-4 transition duration-200 lg:sticky lg:top-0 lg:h-screen ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <Link to="/">
              <Logo />
            </Link>
            <button className="lg:hidden" onClick={() => setOpen(false)}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mb-4 rounded-2xl bg-slate-50 p-3 text-xs">
            <div className="flex items-center gap-2.5">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="h-9 w-9 rounded-full border border-slate-200 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate font-semibold text-navy">{currentUser?.name}</div>
                <div className="text-muted">
                  {role === "admin" ? "Super Admin" : role} · {currentUser?.plan}
                </div>
              </div>
            </div>
            <div className="mt-2">
              <Badge tone={role === "admin" ? "violet" : "green"}>
                {role === "admin" ? "Full Platform Access" : "Active Workspace"}
              </Badge>
            </div>
          </div>
          <nav className="grid gap-1 text-sm">
            {items.map((it) => (
              <NavLink
                key={it.to}
                to={`${base}/${it.to}`}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2 font-medium transition ${isActive || loc.pathname === `${base}/${it.to}`
                    ? "bg-royal/10 text-royal"
                    : "text-slate-600 hover:bg-slate-50"
                  }`
                }
              >
                {icons[it.icon]}
                <span className="flex-1">{it.label}</span>
                {it.to === "notifications" && unread ? (
                  <span className="rounded-full bg-royal px-1.5 text-[10px] text-white">{unread}</span>
                ) : null}
              </NavLink>
            ))}
            <button
              className="mt-2 flex items-center gap-2 rounded-xl px-3 py-2 text-left font-medium text-danger hover:bg-red-50"
              onClick={() => {
                logout();
                nav("/");
              }}
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 backdrop-blur">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <div className="flex items-center gap-3">
                <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
                  <Menu />
                </button>
                <div className="text-xs font-medium text-muted">
                  {role === "admin" ? "Super Admin Control Center" : `${role.toUpperCase()} Workspace`}
                </div>
              </div>
              <div className="hidden flex-1 max-w-xl md:block">
                <SearchBar placeholder="Quick search ideas, users, or voice search..." />
              </div>
              <Link to={`${base}/notifications`} className="relative rounded-full p-2 hover:bg-slate-100">
                <Bell className="h-5 w-5 text-navy" />
                {unread ? <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-royal" /> : null}
              </Link>
            </div>
            <div className="border-t border-slate-100 px-4 py-2 md:hidden">
              <SearchBar placeholder="Search or tap mic..." />
            </div>
          </header>
          <main className="p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
