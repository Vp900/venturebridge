import { BrainCircuit, Code2, GraduationCap, Lightbulb, Mail, MapPin, Phone, Send, ShieldCheck, Target, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, Card, Field, Input, Select, Textarea } from "../../components/ui";
import { isSupabaseConfigured, supabase } from "../../lib/supabase";
import { useToast } from "../../lib/toast";

export function About() {
  const leaders = [
    {
      name: "Mr. Vaibhav Singh",
      role: "Founder",
      photo: "/founder-vaibhav-singh.jpg",
      qualification: "MCA (Post Graduation)",
      specialization: "Data Science & AI Specialist",
      icon: <BrainCircuit className="h-4 w-4 text-accent" />,
      badgeTone: "violet" as const,
      bio: "Spearheading AI-driven three-way matching, data intelligence, and strategic venture growth.",
    },
    {
      name: "Mr. Vikas Pal",
      role: "CEO & Co-Founder",
      photo: "/ceo-vikas-pal.jpg",
      qualification: "MCA (Post Graduation)",
      specialization: "Full-Stack Developer Specialist",
      icon: <Code2 className="h-4 w-4 text-royal" />,
      badgeTone: "amber" as const,
      bio: "Leading product vision, full-stack platform architecture, and startup ecosystem execution.",
    },
  ];

  const stats = [
    { value: "4", label: "Role Dashboards" },
    { value: "3-Way", label: "Smart Matching" },
    { value: "Pan-India", label: "Startup Network" },
    { value: "100%", label: "Structured Workflow" },
  ];

  const pillars = [
    {
      icon: <Target className="h-5 w-5 text-royal" />,
      bg: "bg-royal/10",
      title: "Vision & Mission",
      desc: "Uniting pitchers, investors, and businesses through transparent roles and structured collaboration.",
    },
    {
      icon: <Lightbulb className="h-5 w-5 text-amber-600" />,
      bg: "bg-amber-500/10",
      title: "Problem We Solve",
      desc: "Bridging great ideas with funding capital and real enterprises ready to run pilots.",
    },
    {
      icon: <Users className="h-5 w-5 text-accent" />,
      bg: "bg-accent/10",
      title: "Three-Sided Ecosystem",
      desc: "Founders pitch ideas, investors share theses, and businesses post operational needs.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-emerald-600" />,
      bg: "bg-emerald-500/10",
      title: "Trusted Governance",
      desc: "Verified profiles and Super Admin oversight keep discovery credible across cities.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 md:py-14">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <Badge tone="violet">Pitch · Connect · Grow</Badge>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Bridging Ideas, Investors and Opportunities.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              VentureBridge brings Pitchers, Investors, Business Owners, and Super Admins into one structured ecosystem — turning bold concepts into real-world ventures.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/explore-ideas">
                <Button>Explore Opportunities</Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline">Contact Us</Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
              alt="Founders, investors and businesses collaborating"
              className="h-64 w-full rounded-2xl object-cover shadow-md sm:h-72"
            />
          </div>
        </div>

        {/* Clean Stats Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-slate-50 px-4 py-3 text-center">
              <div className="text-xl font-extrabold text-navy sm:text-2xl">{s.value}</div>
              <div className="text-xs font-medium text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team — Founder First, then CEO & Co-Founder */}
      <section className="space-y-6">
        <div className="text-center">
          <Badge tone="blue">Leadership Team</Badge>
          <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
            Meet Our Founder &amp; CEO
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-muted">
            Combining AI-driven intelligence and full-stack engineering to power India&apos;s venture ecosystem.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Framed Studio Portrait with Matching Border */}
              <div className="bg-linear-to-b from-slate-100 via-slate-50 to-white px-6 pt-7 pb-2">
                <div className="mx-auto aspect-[4/5] max-w-[215px] overflow-hidden rounded-2xl border-2 border-navy/85 bg-white ring-4 ring-indigo-100 shadow-md">
                  <img
                    src={leader.photo}
                    alt={`${leader.name} — ${leader.role}`}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Clean Profile Details */}
              <div className="p-6 pt-4 text-center">
                <Badge tone={leader.badgeTone}>{leader.role}</Badge>
                <h3 className="mt-2.5 text-xl font-extrabold text-navy">{leader.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{leader.bio}</p>

                <div className="mt-4 space-y-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 text-left text-xs">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-4 w-4 shrink-0 text-royal" />
                    <span className="font-semibold text-navy">{leader.qualification}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {leader.icon}
                    <span className="font-semibold text-navy">{leader.specialization}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Ecosystem & Core Pillars */}
      <section className="grid items-center gap-8 md:grid-cols-[1fr_1.25fr]">
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
            alt="Startup strategy and pilot planning session"
            className="h-72 w-full rounded-2xl object-cover sm:h-80"
          />
          <div className="px-2 pt-3 pb-1">
            <div className="text-sm font-bold text-navy">Built for Real Collaboration</div>
            <p className="text-xs text-muted">
              From initial pitch to investor diligence and enterprise co-pilots — all in one workspace.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p) => (
            <Card key={p.title} className="p-5">
              <div className="flex items-center gap-3">
                <div className={`rounded-xl p-2 ${p.bg}`}>{p.icon}</div>
                <strong className="text-sm font-bold text-navy">{p.title}</strong>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">{p.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-3xl bg-navy px-6 py-10 text-center text-white shadow-md sm:px-10">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to Pitch, Connect &amp; Grow?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/75">
          Join VentureBridge as a Pitcher, Investor, or Business Partner and explore opportunities across India.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/register">
            <Button>Get Started Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
              Talk to Our Team
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export function HowItWorks() {
  const roles = [
    {
      title: "Pitchers",
      steps: ["Create a profile and verification checklist", "Submit an idea with problem, solution and INR ask", "Get discovered by investors and businesses", "Join three-way discussions when a match appears"],
    },
    {
      title: "Investors",
      steps: ["Set industry and ticket preferences", "Browse the idea marketplace and save shortlists", "Express interest — no commitment implied", "Enter a group chat with pitcher and operator"],
    },
    {
      title: "Business owners",
      steps: ["Publish a company profile", "Post an operational requirement", "Scan ideas in your industry", "Invite a pitcher and investor into one thread"],
    },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">How VentureBridge works</h1>
      <p className="mt-3 max-w-2xl text-muted">Separate journeys, one smart matching layer built for real startup-investor-business collaboration.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {roles.map((r) => (
          <Card key={r.title}>
            <h2 className="text-xl font-bold">{r.title}</h2>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              {r.steps.map((s, i) => (
                <li key={s}>
                  <span className="font-semibold text-royal">0{i + 1}.</span> {s}
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function PricingPage() {
  const rows = [
    ["Idea / requirement slots", "1", "8", "Unlimited"],
    ["Advanced matching", "Basic", "Yes", "Priority"],
    ["Analytics", "Lite", "Full", "Full + Export"],
    ["Connections / month", "10", "60", "200"],
    ["Group discussions", "1", "10", "Unlimited"],
    ["Directory visibility", "Standard", "Boosted", "Featured"],
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Plans for every role</h1>
      <p className="mt-2 text-muted">Transparent INR plans designed for founders, investors, and enterprise partners.</p>
      <div className="mt-8 overflow-auto rounded-2xl border border-slate-100 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-50 text-muted">
            <tr>
              <th className="p-4">Feature</th>
              <th className="p-4">Free</th>
              <th className="p-4">Premium monthly</th>
              <th className="p-4">Premium yearly</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-slate-100">
                {r.map((c) => (
                  <td key={c} className="p-4">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-slate-100 font-semibold">
              <td className="p-4">Pitcher</td>
              <td className="p-4">₹0</td>
              <td className="p-4">₹1,499</td>
              <td className="p-4">₹14,999</td>
            </tr>
            <tr className="border-t border-slate-100 font-semibold">
              <td className="p-4">Investor</td>
              <td className="p-4">₹0</td>
              <td className="p-4">₹2,499</td>
              <td className="p-4">₹24,999</td>
            </tr>
            <tr className="border-t border-slate-100 font-semibold">
              <td className="p-4">Business owner</td>
              <td className="p-4">₹0</td>
              <td className="p-4">₹2,499</td>
              <td className="p-4">₹24,999</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Link to="/register">
        <Button className="mt-6">Start on the free plan</Button>
      </Link>
    </div>
  );
}

function ContactPage() {
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Pitcher",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.push("error", "Please fill in your name, email, and message.");
      return;
    }

    setSubmitting(true);
    try {
      if (!isSupabaseConfigured || !supabase) {
        toast.push("error", "Supabase keys are not configured in this build. Please check /documents.");
        return;
      }
      const { error } = await supabase.from("contact_messages").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        subject: form.subject.trim() || "Website Inquiry",
        message: form.message.trim(),
      });
      if (error) {
        console.error("Supabase contact insert error:", error);
        toast.push("error", `Database error: ${error.message}`);
        return;
      }
      toast.push("success", "Thank you! Your message has been saved and sent to our team.");
      setForm({ name: "", email: "", role: "Pitcher", subject: "", message: "" });
    } catch (err) {
      console.error("Contact submit error:", err);
      toast.push("error", "Could not submit online right now. Please email us at info@venturebridgly.com.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <Badge tone="blue">Contact Us</Badge>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Get in touch with VentureBridge</h1>
          <p className="mt-3 text-muted">
            Questions about pitching an idea, investing, enterprise pilots, or platform access? Reach out directly or send us a message.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Card className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-muted">Email Support</div>
                <a href="mailto:info@venturebridgly.com" className="block truncate text-sm font-bold text-navy hover:text-royal">
                  info@venturebridgly.com
                </a>
                <a href="mailto:venturebridgly@gmail.com" className="mt-0.5 block truncate text-xs font-semibold text-muted hover:text-royal">
                  venturebridgly@gmail.com
                </a>
              </div>
            </Card>
            <Card className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted">Phone &amp; Service Desk</div>
                <a href="tel:+919004207813" className="block text-sm font-bold text-navy hover:text-royal">
                  +91 9004207813
                </a>
                <a href="tel:+918737814426" className="mt-0.5 block text-sm font-bold text-navy hover:text-royal">
                  +91 8737814426
                </a>
              </div>
            </Card>
            <Card className="flex items-start gap-3 sm:col-span-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted">Office Address</div>
                <div className="text-sm font-bold text-navy">
                  Maharishi Nagar, IIM Road, Lucknow, UP – 226013
                </div>
                <div className="mt-0.5 text-xs text-muted">Mon–Sat, 10:00 AM – 6:30 PM IST</div>
              </div>
            </Card>
          </div>

          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85"
            alt="VentureBridge Office"
            className="mt-6 h-52 w-full rounded-2xl object-cover shadow-sm"
          />
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-navy">Send us a message</h2>
          <p className="mt-1 text-xs text-muted">Our team responds within 24 business hours.</p>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name">
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                />
              </Field>
              <Field label="Email Address">
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  required
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="I am a">
                <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option>Pitcher</option>
                  <option>Investor</option>
                  <option>Business Owner</option>
                  <option>Partner / Media</option>
                </Select>
              </Field>
              <Field label="Subject">
                <Input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="How can we help?"
                />
              </Field>
            </div>
            <Field label="Message">
              <Textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your idea, investment thesis, or partnership request..."
                required
              />
            </Field>
            <Button type="submit" className="w-full" disabled={submitting}>
              <Send className="h-4 w-4" /> {submitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export function Legal({ kind }: { kind: "privacy" | "terms" | "help" | "contact" }) {
  if (kind === "contact") return <ContactPage />;
  const copy = {
    privacy: {
      title: "Privacy Policy",
      body: "VentureBridge respects your privacy. Profile details, startup pitches, and collaboration messages are securely managed using encrypted authentication and row-level access controls. For data requests, email info@venturebridgly.com.",
    },
    terms: {
      title: "Terms & Conditions",
      body: "VentureBridge provides a structured discovery and collaboration platform connecting pitchers, investors, and businesses. Users are responsible for due diligence and formal agreements executed outside the platform.",
    },
    help: {
      title: "Help Center",
      body: "Need assistance with onboarding, verification, or setup? Reach out at info@venturebridgly.com or call +91 9004207813 / +91 8737814426. Technical & platform documentation is available at /documents.",
    },
  }[kind];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">{copy.title}</h1>
      <p className="mt-6 text-muted">{copy.body}</p>
    </div>
  );
}
