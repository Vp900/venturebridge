import { Building2, Lightbulb, ShieldCheck, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "../../components/Logo";
import { Badge, Button, Card, Field, Input, Select } from "../../components/ui";
import { STATES } from "../../lib/format";
import { useStore } from "../../lib/store";
import type { Role } from "../../types";

const roles: { id: Role; title: string; desc: string }[] = [
  { id: "pitcher", title: "Pitcher", desc: "Have an innovative idea? Present it to potential investors and established businesses." },
  { id: "investor", title: "Investor", desc: "Discover promising ideas and connect with entrepreneurs and businesses." },
  { id: "business", title: "Business Owner", desc: "Find innovative ideas, explore funding conversations and grow your existing business." },
];

const ecosystemRoles = [
  {
    icon: Lightbulb,
    label: "Pitcher Workspace",
    badge: "Founders",
    tone: "blue" as const,
    desc: "Submit structured startup pitches, upload details, and connect directly with investors & businesses.",
  },
  {
    icon: Wallet,
    label: "Investor Desk",
    badge: "Capital",
    tone: "green" as const,
    desc: "Filter curated startups by sector, stage, and ticket size, and manage your deal pipeline.",
  },
  {
    icon: Building2,
    label: "Business Partner Hub",
    badge: "Enterprises",
    tone: "amber" as const,
    desc: "Post operational requirements, run startup pilots, and collaborate on new ventures.",
  },
  {
    icon: ShieldCheck,
    label: "Super Admin Control",
    badge: "Governance",
    tone: "violet" as const,
    desc: "Verify members, moderate startup ideas, manage categories, and oversee platform safety.",
  },
];

export function Login() {
  const { login, isSupabaseReady } = useStore();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="mx-auto grid min-h-[82vh] max-w-5xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
      <Card className="w-full">
        <Logo />
        <h1 className="mt-4 text-2xl font-extrabold">Sign in to VentureBridge</h1>
        <p className="mt-1 text-sm text-muted">
          Access your dedicated Pitcher, Investor, Business Owner, or Super Admin dashboard.
        </p>

        {!isSupabaseReady ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            Supabase environment keys are not configured yet. See{" "}
            <Link to="/documents" className="font-semibold underline">
              /documents
            </Link>{" "}
            for setup instructions.
          </div>
        ) : null}

        <form
          className="mt-5 space-y-3"
          onSubmit={async (e) => {
            e.preventDefault();
            setSubmitting(true);
            const err = await login(email, password);
            setSubmitting(false);
            if (err) setError(err);
            else {
              setError("");
              nav("/post-login");
            }
          }}
        >
          <Field label="Email" error={error}>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </Field>
          <Field label="Password">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </Field>
          <Button className="w-full" type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
        </form>
        <p className="mt-4 text-sm text-muted">
          New to VentureBridge?{" "}
          <Link to="/register" className="font-semibold text-royal">
            Create an account
          </Link>
        </p>
      </Card>

      <div className="space-y-3">
        <div>
          <Badge tone="violet">Role-Based Platform</Badge>
          <h2 className="mt-2 text-xl font-extrabold text-navy">Built for every participant in the deal</h2>
          <p className="text-sm text-muted">
            Sign in with your account to automatically enter your role-specific workspace.
          </p>
        </div>
        <div className="grid gap-3">
          {ecosystemRoles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-navy">{item.label}</span>
                    <Badge tone={item.tone}>{item.badge}</Badge>
                  </div>
                  <div className="mt-1 text-xs text-muted">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const { register } = useStore();
  const nav = useNavigate();
  const [role, setRole] = useState<Role>("pitcher");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    country: "India",
    state: "Uttar Pradesh",
    city: "",
    industry: "Technology",
    avatar: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold">Create your VentureBridge profile</h1>
      <p className="mt-1 text-sm text-muted">Select your role and complete your profile to join the ecosystem.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRole(r.id)}
            className={`rounded-2xl border p-4 text-left transition ${
              role === r.id ? "border-royal bg-royal/5" : "border-slate-200 bg-white"
            }`}
          >
            <div className="font-bold">{r.title}</div>
            <p className="mt-1 text-xs text-muted">{r.desc}</p>
          </button>
        ))}
      </div>
      <Card className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <Input value={form.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <Input value={form.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label="Password" error={errors.password}>
          <Input type="password" value={form.password} onChange={(e) => set("password", e.target.value)} />
        </Field>
        <Field label="Country">
          <Input value={form.country} onChange={(e) => set("country", e.target.value)} />
        </Field>
        <Field label="State">
          <Select value={form.state} onChange={(e) => set("state", e.target.value)}>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="City" error={errors.city}>
          <Input value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Lucknow" />
        </Field>
        <Field label="Industry category">
          <Select value={form.industry} onChange={(e) => set("industry", e.target.value)}>
            {[
              "Technology",
              "Healthcare",
              "Agriculture",
              "Education",
              "Manufacturing",
              "Food & Beverage",
              "E-commerce",
              "Renewable Energy",
              "Real Estate",
              "Logistics",
              "Finance",
              "Artificial Intelligence",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="Profile picture URL (optional)">
          <Input value={form.avatar} onChange={(e) => set("avatar", e.target.value)} placeholder="https://…" />
        </Field>
        <div className="md:col-span-2">
          <Button
            disabled={submitting}
            onClick={async () => {
              const e: Record<string, string> = {};
              if (!form.name) e.name = "Name is required";
              if (!form.email.includes("@")) e.email = "Enter a valid email";
              if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit phone";
              if (form.password.length < 6) e.password = "Minimum 6 characters";
              if (!form.city) e.city = "City is required";
              setErrors(e);
              if (Object.keys(e).length) return;
              setSubmitting(true);
              const err = await register({ ...form, role });
              setSubmitting(false);
              if (err) setErrors({ email: err });
              else nav("/post-login");
            }}
          >
            {submitting ? "Creating account…" : "Create account"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export function PostLogin() {
  const { currentUser } = useStore();
  const nav = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      nav("/login", { replace: true });
      return;
    }
    const to = currentUser.role === "admin" ? "/admin/overview" : `/app/${currentUser.role}/overview`;
    const t = setTimeout(() => nav(to, { replace: true }), 250);
    return () => clearTimeout(t);
  }, [currentUser, nav]);

  if (!currentUser) return null;
  return (
    <div className="grid min-h-[50vh] place-items-center text-sm text-muted">
      Opening your {currentUser.role === "admin" ? "Super Admin" : currentUser.role} dashboard…
    </div>
  );
}
