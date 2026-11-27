import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, Card, Field, Input, Select, Textarea } from "../../components/ui";
import { useToast } from "../../lib/toast";

export function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <Badge tone="violet">About VentureBridge</Badge>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            A quieter way for ideas, capital and operators to meet.
          </h1>
          <p className="mt-4 text-muted">
            India has no shortage of ideas, capital or operating businesses — they simply sit in different rooms. VentureBridge brings all 4 roles into one structured ecosystem.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
          alt="Founders and investors collaborating"
          className="h-64 w-full rounded-3xl object-cover shadow-md sm:h-72"
        />
      </div>
      <div className="mt-10 grid gap-6 text-muted md:grid-cols-2">
        <Card>
          <strong className="text-navy">Vision &amp; Mission</strong>
          <p className="mt-2 text-sm">
            Help pitchers, investors and established companies discover each other with clear roles, no return promises, and a three-way collaboration path.
          </p>
        </Card>
        <Card>
          <strong className="text-navy">Problem We Solve</strong>
          <p className="mt-2 text-sm">
            Pitch decks go to investors who cannot operationalise the idea. Corporates hunt for innovation without a structured pitcher pipeline.
          </p>
        </Card>
        <Card>
          <strong className="text-navy">The Three-Sided Ecosystem</strong>
          <p className="mt-2 text-sm">
            Pitchers publish ideas. Investors state theses. Businesses post requirements. Simple matching logic highlights overlaps and invites a group discussion.
          </p>
        </Card>
        <Card>
          <strong className="text-navy">Long-Term Vision</strong>
          <p className="mt-2 text-sm">
            A trusted discovery network for Indian cities — governed cleanly by Super Admins while keeping expectations transparent.
          </p>
        </Card>
      </div>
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
      <p className="mt-3 max-w-2xl text-muted">Separate journeys, one matching layer. All flows below are simulated with dummy data.</p>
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
    ["Idea / requirement slots", "1", "8", "Unlimited (demo)"],
    ["Advanced matching", "Basic", "Yes", "Priority"],
    ["Analytics", "Lite", "Full", "Full + export UI"],
    ["Connections / month", "10", "60", "200"],
    ["Group discussions", "1", "10", "Unlimited"],
    ["Directory visibility", "Standard", "Boosted", "Featured"],
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Plans for every role</h1>
      <p className="mt-2 text-muted">Dummy INR pricing. Selecting a plan only updates local demo state.</p>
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
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Pitcher",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.push("error", "Please fill in your name, email, and message.");
      return;
    }
    toast.push("success", "Thank you! Your message has been received (demo).");
    setForm({ name: "", email: "", role: "Pitcher", subject: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <Badge tone="blue">Contact Us</Badge>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Get in touch with VentureBridge</h1>
          <p className="mt-3 text-muted">
            Questions about pitching an idea, investing, enterprise pilots, or platform access? Send us a message and our team will respond.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Card className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted">Email</div>
                <div className="text-sm font-bold text-navy">hello@venturebridge.demo</div>
              </div>
            </Card>
            <Card className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted">Phone</div>
                <div className="text-sm font-bold text-navy">+91 22 4000 1234</div>
              </div>
            </Card>
            <Card className="flex items-start gap-3 sm:col-span-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted">Office</div>
                <div className="text-sm font-bold text-navy">
                  Bandra Kurla Complex, Mumbai, Maharashtra 400051 · Mon–Fri, 10 AM – 6 PM IST
                </div>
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
          <p className="mt-1 text-xs text-muted">Demo contact form — submissions trigger instant confirmation.</p>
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
            <Button type="submit" className="w-full">
              <Send className="h-4 w-4" /> Send Message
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
      body: "This prototype stores demo profiles, ideas and messages in your browser’s localStorage. Do not enter real identity documents, bank details or live credentials. No data is sent to a production backend.",
    },
    terms: {
      title: "Terms & Conditions",
      body: "VentureBridge is a demonstration product. Match scores are illustrative. Nothing on this site is an offer to invest, a solicitation, or a promise of returns. Collaboration buttons do not create legal contracts.",
    },
    help: {
      title: "Help Center",
      body: "Use pitcher@venturebridge.demo, investor@venturebridge.demo, business@venturebridge.demo or admin@venturebridge.demo with password Demo@123. Reset demo data from Settings if the workspace feels messy.",
    },
  }[kind];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">{copy.title}</h1>
      <p className="mt-6 text-muted">{copy.body}</p>
    </div>
  );
}
