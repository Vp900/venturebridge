import { BookOpen, Code2, Database, FolderTree, Globe, Layers, Rocket, ShieldCheck, Terminal, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "../../components/ui";
import { isSupabaseConfigured } from "../../lib/supabase";

const TECH_STACK = [
  { layer: "Frontend Core", tech: "React 19 + TypeScript 5.9", detail: "Component-based UI with strict type safety (.tsx / .ts)" },
  { layer: "Build & Dev Tool", tech: "Vite 7", detail: "Fast HMR dev server and optimized production bundle (dist/)" },
  { layer: "Styling & Layout", tech: "Tailwind CSS v4", detail: "Responsive mobile-first utility CSS (@tailwindcss/vite)" },
  { layer: "Routing", tech: "React Router DOM v7", detail: "Public routes + 4 protected role-based dashboards" },
  { layer: "Animations & Charts", tech: "GSAP + Framer Motion + Recharts", detail: "Scroll animations, UI transitions, and dashboard analytics" },
  { layer: "Icons & Voice Search", tech: "Lucide React + Web Speech API", detail: "Crisp SVG icons + browser microphone voice search (en-IN)" },
  { layer: "Backend & Database", tech: "Supabase (PostgreSQL + Auth + RLS)", detail: "User auth, profiles, ideas, requirements, chat, contact inquiries" },
  { layer: "Hosting & CI/CD", tech: "Hostinger + GitHub Actions (FTP)", detail: "Auto-builds on git push to main and deploys dist/ to public_html/" },
];

const ROUTES_MAP = [
  { group: "Public Pages", paths: ["/", "/explore-ideas", "/explore-ideas/:id", "/investors", "/businesses", "/how-it-works", "/pricing", "/about", "/contact", "/documents", "/privacy", "/terms", "/help"] },
  { group: "Authentication", paths: ["/login", "/register", "/post-login"] },
  { group: "Pitcher Dashboard", paths: ["/app/pitcher/overview", "/app/pitcher/profile", "/app/pitcher/ideas/new", "/app/pitcher/ideas", "/app/pitcher/investors", "/app/pitcher/businesses", "/app/pitcher/matches", "/app/pitcher/messages"] },
  { group: "Investor Dashboard", paths: ["/app/investor/overview", "/app/investor/profile", "/app/investor/ideas", "/app/investor/saved", "/app/investor/interested", "/app/investor/preferences", "/app/investor/matches", "/app/investor/messages"] },
  { group: "Business Dashboard", paths: ["/app/business/overview", "/app/business/profile", "/app/business/requirements", "/app/business/ideas", "/app/business/investors", "/app/business/collaborations", "/app/business/matches", "/app/business/messages"] },
  { group: "Super Admin Control", paths: ["/admin/overview", "/admin/users", "/admin/ideas", "/admin/requirements", "/admin/categories", "/admin/reports", "/admin/settings"] },
];

export function DocumentsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 md:py-14">
      {/* Header */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">Platform Documentation</Badge>
          <Badge tone={isSupabaseConfigured ? "green" : "amber"}>
            Supabase: {isSupabaseConfigured ? "Connected" : "Setup Pending (.env / GitHub Secrets)"}
          </Badge>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
          VentureBridge — Complete System, Tech Stack &amp; Setup Guide
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Is page par poori website ka technical architecture, technology stack, har role ko use karne ka tarika, Supabase database setup, aur Hostinger auto-deployment ka complete guide diya gaya hai.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/register">
            <Button>Create Account</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline">Contact Support</Button>
          </Link>
        </div>
      </section>

      {/* 1. Technology Stack */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Code2 className="h-5 w-5 text-royal" />
          <h2 className="text-2xl font-extrabold text-navy">1. Technology Stack (Kya-Kya Use Hua Hai)</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((item) => (
            <Card key={item.layer} className="p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-royal">{item.layer}</div>
              <div className="mt-1 text-base font-bold text-navy">{item.tech}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 2. How to Use Each Role */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-accent" />
          <h2 className="text-2xl font-extrabold text-navy">2. Platform Kaise Use Karein (4 Roles Guide)</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-5">
            <Badge tone="blue">Role 1: Pitcher (Founder)</Badge>
            <ol className="mt-3 space-y-1.5 text-sm text-muted">
              <li>1. <strong className="text-navy">/register</strong> se Pitcher role select karke account banayein.</li>
              <li>2. <strong className="text-navy">Submit New Idea</strong> mein problem, solution, stage aur funding ask add karein.</li>
              <li>3. <strong className="text-navy">Explore Investors / Businesses</strong> aur <strong className="text-navy">Three-way matches</strong> mein connect karein.</li>
            </ol>
          </Card>
          <Card className="p-5">
            <Badge tone="green">Role 2: Investor</Badge>
            <ol className="mt-3 space-y-1.5 text-sm text-muted">
              <li>1. <strong className="text-navy">/register</strong> se Investor account banayein aur <strong className="text-navy">Investment Preferences</strong> set karein.</li>
              <li>2. <strong className="text-navy">Explore Ideas</strong> mein industry, stage aur budget ke hisaab se startups filter karein.</li>
              <li>3. Ideas ko bookmark karein, interest express karein, aur group chat shuru karein.</li>
            </ol>
          </Card>
          <Card className="p-5">
            <Badge tone="amber">Role 3: Business Owner</Badge>
            <ol className="mt-3 space-y-1.5 text-sm text-muted">
              <li>1. Apni company profile complete karein aur <strong className="text-navy">Business Requirements</strong> post karein.</li>
              <li>2. Relevant startup ideas scan karein aur pilot collaboration requests bhejein.</li>
              <li>3. Pitcher aur Investor ke saath three-way discussion join karein.</li>
            </ol>
          </Card>
          <Card className="p-5">
            <Badge tone="violet">Role 4: Super Admin</Badge>
            <ol className="mt-3 space-y-1.5 text-sm text-muted">
              <li>1. <strong className="text-navy">/admin/overview</strong> par platform analytics, users aur ideas monitor karein.</li>
              <li>2. <strong className="text-navy">All Users &amp; Roles</strong> se verification badges dein ya status manage karein.</li>
              <li>3. <strong className="text-navy">Ideas Moderation, Categories &amp; Reports</strong> control karein.</li>
            </ol>
          </Card>
        </div>
      </section>

      {/* 3. Supabase Setup Guide */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Database className="h-5 w-5 text-emerald-600" />
          <h2 className="text-2xl font-extrabold text-navy">3. Supabase Database &amp; Auth Setup (Step-by-Step)</h2>
        </div>
        <Card className="space-y-4 p-6">
          <ol className="space-y-3 text-sm text-muted">
            <li>
              <strong className="text-navy">Step 1 — Project Banao:</strong>{" "}
              <span className="font-medium text-navy">supabase.com</span> par login karke ek naya project banayein.
            </li>
            <li>
              <strong className="text-navy">Step 2 — Database Tables Run Karein:</strong>{" "}
              Supabase Dashboard → <strong className="text-navy">SQL Editor</strong> → New Query kholein aur project ki{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-navy">supabase/schema.sql</code> file ka poora SQL paste karke <strong className="text-navy">Run</strong> karein. Isse{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-navy">profiles, categories, ideas, requirements, connections, conversations, messages, notifications, reports, contact_messages</code> tables aur RLS policies ban jayengi.
            </li>
            <li>
              <strong className="text-navy">Step 3 — API Keys Copy Karein:</strong>{" "}
              Supabase → <strong className="text-navy">Project Settings → API</strong> se <strong className="text-navy">Project URL</strong> aur <strong className="text-navy">anon public key</strong> copy karein.
            </li>
            <li>
              <strong className="text-navy">Step 4 — Local &amp; GitHub Secrets Mein Add Karein:</strong>{" "}
              Local ke liye <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-navy">.env</code> file mein aur Hostinger live deploy ke liye GitHub Repo → <strong className="text-navy">Settings → Secrets and variables → Actions</strong> mein ye 2 secrets add karein:
              <div className="mt-2 rounded-xl bg-navy p-3 font-mono text-xs text-white">
                <div>VITE_SUPABASE_URL=https://your-project-id.supabase.co</div>
                <div>VITE_SUPABASE_ANON_KEY=your-supabase-anon-key</div>
              </div>
            </li>
            <li>
              <strong className="text-navy">Step 5 — Super Admin Account Banayein:</strong>{" "}
              Pehle website ke <strong className="text-navy">/register</strong> page se apna account sign up karein, phir Supabase SQL Editor mein ye command run karein:
              <div className="mt-2 rounded-xl bg-navy p-3 font-mono text-xs text-amber-300">
                update public.profiles set role = &apos;admin&apos; where email = &apos;venturebridgly@gmail.com&apos;;
              </div>
            </li>
          </ol>
        </Card>
      </section>

      {/* 4. All Routes & Pages */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Globe className="h-5 w-5 text-royal" />
          <h2 className="text-2xl font-extrabold text-navy">4. Complete URL &amp; Pages Map (Kahan Kya Hai)</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROUTES_MAP.map((group) => (
            <Card key={group.group} className="p-5">
              <div className="flex items-center gap-2 font-bold text-navy">
                <Layers className="h-4 w-4 text-royal" />
                {group.group}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.paths.map((p) => (
                  <code key={p} className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-medium text-navy">
                    {p}
                  </code>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. File Structure & Hostinger Deploy */}
      <section className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center gap-2 font-bold text-navy">
            <FolderTree className="h-5 w-5 text-royal" />
            5. Key Project Files Structure
          </div>
          <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs leading-relaxed text-slate-200">
{`src/
├── main.tsx                # App entry point
├── App.tsx                 # All public & 4-dashboard routes
├── index.css               # Tailwind v4 theme & colors
├── lib/
│   ├── supabase.ts         # Supabase client initialization
│   └── store.tsx           # Auth + data state management
├── data/seed.ts            # Industry categories
├── components/
│   ├── Logo.tsx            # VentureBridge logo (/logo.jpg)
│   ├── SearchBar.tsx       # Header search + voice search
│   └── layouts/            # PublicLayout & DashboardLayout
└── pages/
    ├── public/             # Home, Marketplace, About, Contact, Documents
    ├── auth/               # Login, Register, PostLogin
    └── app/                # Pitcher, Investor, Business & Admin pages
public/
├── logo.jpg                # Brand logo
├── founder-vaibhav-singh.jpg
├── ceo-vikas-pal.jpg
└── .htaccess               # Hostinger SPA routing fix
supabase/schema.sql         # PostgreSQL tables & RLS`}
          </pre>
        </Card>

        <Card className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center gap-2 font-bold text-navy">
              <Rocket className="h-5 w-5 text-accent" />
              6. Hostinger Auto-Deploy Workflow
            </div>
            <p className="mt-2 text-sm text-muted">
              GitHub Actions (<code className="rounded bg-slate-100 px-1 text-xs text-navy">.github/workflows/deploy.yml</code>) har <code className="rounded bg-slate-100 px-1 text-xs text-navy">main</code> push par project build karke Hostinger <code className="rounded bg-slate-100 px-1 text-xs text-navy">/public_html/</code> mein FTP se upload karta hai.
            </p>
            <div className="mt-4 rounded-2xl bg-slate-950 p-4 font-mono text-xs text-emerald-300">
              <div className="flex items-center gap-2 text-slate-400">
                <Terminal className="h-3.5 w-3.5" /> PowerShell Deploy Commands
              </div>
              <div className="mt-2">git add .</div>
              <div>git commit -m &quot;Your update message&quot;</div>
              <div>git push</div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-muted">
            <div className="flex items-center gap-2 font-bold text-navy">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> Official VentureBridge Contact Details
            </div>
            <div className="mt-2 space-y-1">
              <div><strong className="text-navy">Email:</strong> info@venturebridgly.com · venturebridgly@gmail.com</div>
              <div><strong className="text-navy">Phone:</strong> +91 9004207813 · +91 8737814426</div>
              <div><strong className="text-navy">Office:</strong> Maharishi Nagar, IIM Road, Lucknow, UP – 226013</div>
            </div>
          </div>
        </Card>
      </section>

      <div className="flex items-center justify-center gap-2 text-xs text-muted">
        <BookOpen className="h-4 w-4" /> VentureBridge Technical &amp; Operations Documentation
      </div>
    </div>
  );
}
