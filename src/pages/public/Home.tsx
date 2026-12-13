import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { IdeaCard } from "../../components/IdeaCard";
import { Badge, Button, Card } from "../../components/ui";
import { roleLabel } from "../../lib/format";
import { useStore } from "../../lib/store";

gsap.registerPlugin(ScrollTrigger);

const HERO_HD_IMG =
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=90";

const SHOWCASE_SPACES = [
  {
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    tag: "Pitcher Hub",
    title: "Structured Pitch Decks & NDA Rooms",
    desc: "Founders showcase problem, solution, unit economics, and required capital cleanly.",
  },
  {
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    tag: "Investor Desk",
    title: "Curated Deal Flow & Sector Filters",
    desc: "Investors filter vetted ideas by ticket size, geography, and pilot readiness.",
  },
  {
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    tag: "Business Pilots",
    title: "Enterprise Requirements & Co-Pilots",
    desc: "Established businesses post real operational pain points and partner with startups.",
  },
];

const HD_PORTRAITS = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=85",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=85",
];

export function Home() {
  const { ideas, users, testimonials, categories } = useStore();
  const rootRef = useRef<HTMLDivElement>(null);

  const featuredIdeas = ideas
    .filter((i) => i.status === "published" || i.status === "interested")
    .slice(0, 6);
  const investors = users.filter((u) => u.role === "investor").slice(0, 4);
  const businesses = users.filter((u) => u.role === "business").slice(0, 4);

  const faqs = [
    [
      "How does VentureBridge work?",
      "VentureBridge connects Pitchers, Investors, and Established Businesses in one structured ecosystem to pitch ideas, explore deals, and launch pilots.",
    ],
    [
      "Who can join?",
      "Pitchers, investors, established business owners, and super admins — each with a dedicated role-based dashboard.",
    ],
    [
      "How does three-way matching work?",
      "We compare industry, location, and stated preferences to highlight high-compatibility matches across founders, investors, and enterprises.",
    ],
    [
      "Can I use Voice Search?",
      "Yes! Click the microphone icon inside the header search bar to search ideas, investors, or industries by voice.",
    ],
    [
      "How do I get started?",
      "Click Get Started to register your role (Pitcher, Investor, or Business Owner) and access your dedicated workspace.",
    ],
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 18, opacity: 0.9 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" },
      );

      gsap.fromTo(
        ".hero-visual",
        { scale: 0.97, opacity: 0.92 },
        { scale: 1, opacity: 1, duration: 0.75, ease: "power3.out" },
      );

      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((section) => {
        const items = section.querySelectorAll(".gsap-card");
        gsap.fromTo(
          items.length ? items : section,
          { y: 20, opacity: 0.95 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-indigo-50/70">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:py-12">
          <div>
            <div className="hero-stagger mb-4 flex flex-wrap items-center gap-2">
              <Badge tone="violet">Pitch · Connect · Grow</Badge>
              <Badge tone="blue">4-Role Ecosystem</Badge>
            </div>
            <h1 className="hero-stagger text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Where Ideas Meet{" "}
              <span className="bg-gradient-to-r from-royal to-accent bg-clip-text text-transparent">
                Investors &amp; Businesses
              </span>
              .
            </h1>
            <p className="hero-stagger mt-5 text-base leading-relaxed text-muted md:text-lg">
              A unified ecosystem connecting innovative Pitchers, strategic Investors, established Business Owners, and Super Admins to turn high-potential concepts into real pilots.
            </p>
            <div className="hero-stagger mt-8 flex flex-wrap gap-3">
              <Link to="/explore-ideas">
                <Button className="px-6 py-3">
                  Explore Opportunities <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="px-6 py-3">
                  Try All 4 Dashboards
                </Button>
              </Link>
            </div>
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-6 text-xs text-muted">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-royal" />
                <span>
                  <strong className="text-navy">148+</strong> Active Members
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-ok" />
                <span>
                  <strong className="text-navy">20+</strong> Vetted Startup Ideas
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span>
                  <strong className="text-navy">3-Way</strong> Smart Matching
                </span>
              </div>
            </div>
          </div>

          <div className="hero-visual relative">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-xl sm:p-3">
              <img
                src={HERO_HD_IMG}
                alt="VentureBridge Startup & Investor Collaboration"
                className="h-72 w-full rounded-2xl object-cover sm:h-80 md:h-96"
              />
              <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/30 bg-navy/85 p-2.5 text-white backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-3">
                <div className="text-center">
                  <div className="text-[11px] text-white/75">Pitcher</div>
                  <div className="text-xs font-bold sm:text-sm">20+ Ideas</div>
                </div>
                <div className="border-x border-white/15 text-center">
                  <div className="text-[11px] text-white/75">Investor</div>
                  <div className="text-xs font-bold sm:text-sm">12 Angels</div>
                </div>
                <div className="text-center">
                  <div className="text-[11px] text-white/75">Business</div>
                  <div className="text-xs font-bold sm:text-sm">12 Partners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4-Role Ecosystem Section ─── */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="blue">Four Dedicated Dashboards</Badge>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Built for every participant in the deal</h2>
          </div>
          <Link to="/login" className="text-sm font-semibold text-royal">
            Switch dashboards →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Lightbulb,
              title: "Pitcher Dashboard",
              text: "Present ideas to people who can fund and operationalise them. Track views, interest and matches.",
              badge: "Pitcher",
            },
            {
              icon: Wallet,
              title: "Investor Dashboard",
              text: "Discover opportunities with a business that can actually run a pilot — filter by sector & ticket size.",
              badge: "Investor",
            },
            {
              icon: Building2,
              title: "Business Dashboard",
              text: "Publish real operational needs, scan ideas, and invite investors into a three-way pilot discussion.",
              badge: "Business",
            },
            {
              icon: ShieldAlert,
              title: "Super Admin Dashboard",
              text: "Complete control over all users, verification badges, idea approvals, categories & safety reports.",
              badge: "Super Admin",
            },
          ].map((c) => (
            <Card key={c.title} className="gsap-card transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <c.icon className="h-6 w-6" />
                </div>
                <Badge tone="slate">{c.badge}</Badge>
              </div>
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─── Visual Showcase Section (HD Stock Images) ─── */}
      <section className="gsap-reveal bg-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="violet">Ecosystem Spaces</Badge>
              <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">How VentureBridge brings teams together</h2>
            </div>
            <Link to="/how-it-works" className="text-sm font-semibold text-royal">
              See full workflow →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHOWCASE_SPACES.map((item) => (
              <Card key={item.title} className="gsap-card overflow-hidden p-0">
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
                  <div className="absolute left-3 top-3">
                    <Badge tone="blue">{item.tag}</Badge>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-extrabold md:text-3xl">How it works in 4 simple steps</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            { step: "01", title: "Create your profile", desc: "Choose Pitcher, Investor, Business or Admin role." },
            { step: "02", title: "Discover opportunities", desc: "Use smart filters or voice search in the header." },
            { step: "03", title: "Three-way matching", desc: "Align startup ideas, capital & operational pilots." },
            { step: "04", title: "Launch collaboration", desc: "Message, verify, and track partnership milestones." },
          ].map((s) => (
            <Card key={s.step} className="gsap-card border-t-4 border-t-royal">
              <div className="text-xs font-extrabold uppercase tracking-wider text-royal">Step {s.step}</div>
              <div className="mt-2 text-lg font-bold">{s.title}</div>
              <p className="mt-1.5 text-sm text-muted">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ─── Featured Business Ideas ─── */}
      <section className="gsap-reveal bg-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <Badge tone="green">Live Marketplace</Badge>
              <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Featured business ideas</h2>
            </div>
            <Link to="/explore-ideas" className="text-sm font-semibold text-royal">
              View marketplace →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredIdeas.map((idea) => (
              <div key={idea.id} className="gsap-card">
                <IdeaCard idea={idea} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Investors & Businesses ─── */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">Featured investors</h2>
              <Link to="/investors" className="text-xs font-semibold text-royal">
                All investors →
              </Link>
            </div>
            <div className="grid gap-3">
              {investors.map((u, idx) => (
                <Link key={u.id} to={`/investors/${u.id}`} className="gsap-card block">
                  <Card className="flex items-center gap-3.5 transition hover:border-royal/40">
                    <img
                      src={HD_PORTRAITS[idx % HD_PORTRAITS.length]}
                      alt={u.name}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-navy">{u.name}</div>
                      <div className="truncate text-xs text-muted">
                        {u.city} · {u.preferredIndustries?.join(", ")}
                      </div>
                    </div>
                    <Badge tone="green">Verified</Badge>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">Featured businesses</h2>
              <Link to="/businesses" className="text-xs font-semibold text-royal">
                All businesses →
              </Link>
            </div>
            <div className="grid gap-3">
              {businesses.map((u, idx) => (
                <Link key={u.id} to={`/businesses/${u.id}`} className="gsap-card block">
                  <Card className="flex items-center gap-3.5 transition hover:border-royal/40">
                    <img
                      src={SHOWCASE_SPACES[idx % SHOWCASE_SPACES.length].img}
                      alt={u.companyName || u.name}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-navy">{u.companyName || u.name}</div>
                      <div className="truncate text-xs text-muted">
                        {u.industry} · {u.city}
                      </div>
                    </div>
                    <Badge tone="blue">Partner</Badge>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Categories ─── */}
      <section className="gsap-reveal bg-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl font-extrabold">Explore by industry</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {categories.map((c) => (
              <Link key={c.id} to={`/explore-ideas?category=${encodeURIComponent(c.name)}`} className="gsap-card">
                <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-navy transition hover:border-royal hover:bg-royal/5 hover:text-royal">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Stats Banner ─── */}
      <section className="gsap-reveal bg-navy py-9 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-3 lg:grid-cols-5">
          {[
            ["Registered members", "148"],
            ["Business ideas", String(ideas.length)],
            ["Investors", String(users.filter((u) => u.role === "investor").length)],
            ["Established businesses", String(users.filter((u) => u.role === "business").length)],
            ["Industry categories", String(categories.length)],
          ].map(([k, v]) => (
            <div key={k} className="gsap-card text-center">
              <div className="text-3xl font-extrabold text-white md:text-4xl">{v}</div>
              <div className="mt-1 text-xs text-white/60">{k}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-extrabold md:text-3xl">What members say</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, idx) => (
            <Card key={t.id} className="gsap-card flex flex-col justify-between">
              <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
              <div className="mt-4 flex items-center gap-3 text-sm">
                <img
                  src={HD_PORTRAITS[idx % HD_PORTRAITS.length]}
                  alt={t.name}
                  loading="lazy"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-navy">{t.name}</div>
                  <div className="text-xs text-muted">
                    {roleLabel(t.role)} · {t.city}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ─── Pricing Preview ─── */}
      <section className="gsap-reveal bg-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl font-extrabold md:text-3xl">Pricing preview</h2>
          <p className="mt-2 text-sm text-muted">Transparent INR plans for founders, investors, and businesses.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Free", "₹0", "Browse, 1 idea or requirement, basic matching"],
              ["Premium monthly", "from ₹1,499", "Advanced matching, extra connections, analytics"],
              ["Premium yearly", "from ₹14,999", "Best value · priority visibility across marketplace"],
            ].map(([t, p, d]) => (
              <Card key={t} className="gsap-card flex flex-col justify-between">
                <div>
                  <div className="text-sm font-medium text-muted">{t}</div>
                  <div className="mt-1 text-3xl font-extrabold text-navy">{p}</div>
                  <p className="mt-2 text-sm text-muted">{d}</p>
                </div>
                <Link to="/pricing" className="mt-5 block">
                  <Button className="w-full" variant="outline">
                    Compare plans
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="gsap-reveal mx-auto max-w-3xl px-4 py-8">
        <h2 className="text-2xl font-extrabold md:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-5 space-y-3">
          {faqs.map(([q, a]) => (
            <Card key={q} className="gsap-card">
              <div className="flex gap-2.5 font-semibold text-navy">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" /> {q}
              </div>
              <p className="mt-2 text-sm text-muted">{a}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
