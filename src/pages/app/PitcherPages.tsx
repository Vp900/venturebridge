import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Badge, Button, Card, Field, Input, Modal, PageHeader, Select, Stat, Textarea } from "../../components/ui";
import { inr } from "../../lib/format";
import { useStore } from "../../lib/store";
import { PerformanceChart, useUserIdeas } from "./Shared";
import type { Idea } from "../../types";

export function PitcherOverview() {
  const { currentUser, ideas, users, matches } = useStore();
  const mine = ideas.filter((i) => i.pitcherId === currentUser?.id);
  const views = mine.reduce((s, i) => s + i.views, 0);
  const inv = mine.reduce((s, i) => s + i.interestedInvestors.length, 0);
  const biz = mine.reduce((s, i) => s + i.interestedBusinesses.length, 0);
  const chart = mine.slice(0, 6).map((i) => ({ name: i.title.slice(0, 10), views: i.views }));
  const latestInv = users.filter((u) => u.role === "investor").slice(0, 3);
  return (
    <div>
      <PageHeader title="Pitcher overview" subtitle={`Welcome back, ${currentUser?.name}`} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Ideas submitted" value={mine.length} />
        <Stat label="Total views" value={views} />
        <Stat label="Interested investors" value={inv} />
        <Stat label="Interested businesses" value={biz} />
        <Stat label="Active matches" value={matches.filter((m) => m.pitcherId === currentUser?.id).length} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-bold">Idea performance</h3>
          <PerformanceChart data={chart.length ? chart : [{ name: "—", views: 0 }]} />
        </Card>
        <Card>
          <h3 className="font-bold">Recent activity</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>Bharat AgroTech viewed KhetEye (demo)</li>
            <li>Nikhil Khanna expressed interest</li>
            <li>Three-way match scored 92%</li>
          </ul>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card>
          <h3 className="font-bold">Latest interested investors</h3>
          {latestInv.map((u) => (
            <div key={u.id} className="mt-2 text-sm">
              {u.name} · {u.city}
            </div>
          ))}
        </Card>
        <Card>
          <h3 className="font-bold">Latest business opportunities</h3>
          <p className="mt-2 text-sm text-muted">AI crop monitoring requirement from Bharat AgroTech · Nashik</p>
          <Link to="../matches" className="text-sm font-semibold text-royal">
            Open matches
          </Link>
        </Card>
      </div>
    </div>
  );
}

const emptyIdea = (): Partial<Idea> => ({
  title: "",
  image: "",
  category: "Agriculture",
  shortDescription: "",
  detailedDescription: "",
  problem: "",
  solution: "",
  audience: "",
  businessModel: "",
  market: "",
  requiredInvestment: 5000000,
  useOfFunds: "",
  stage: "MVP",
  startupStatus: "Registered startup",
  collaborationType: "Pilot",
  location: "",
  confidentiality: "public",
});

export function IdeaForm() {
  const { id } = useParams();
  const { ideas, saveIdea } = useStore();
  const existing = ideas.find((i) => i.id === id);
  const [form, setForm] = useState<Partial<Idea>>(existing ?? emptyIdea());
  const [preview, setPreview] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const nav = useNavigate();
  const set = (k: keyof Idea, v: unknown) => setForm((f) => ({ ...f, [k]: v }));
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title) e.title = "Title required";
    if (!form.shortDescription) e.shortDescription = "Short description required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  return (
    <div>
      <PageHeader title={existing ? "Edit idea" : "Submit new idea"} subtitle="Drafts stay on this device until you submit for review." />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Idea title" error={errors.title}>
          <Input value={form.title ?? ""} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Idea image URL">
          <Input value={form.image ?? ""} onChange={(e) => set("image", e.target.value)} />
        </Field>
        <Field label="Industry category">
          <Select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {["Technology", "Healthcare", "Agriculture", "Education", "Manufacturing", "Food & Beverage", "E-commerce", "Renewable Energy", "Real Estate", "Logistics", "Finance", "Artificial Intelligence"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </Field>
        <Field label="Required investment (INR)">
          <Input type="number" value={form.requiredInvestment ?? 0} onChange={(e) => set("requiredInvestment", Number(e.target.value))} />
        </Field>
        <Field label="Short description" error={errors.shortDescription}>
          <Textarea rows={3} value={form.shortDescription ?? ""} onChange={(e) => set("shortDescription", e.target.value)} />
        </Field>
        <Field label="Detailed description">
          <Textarea rows={3} value={form.detailedDescription ?? ""} onChange={(e) => set("detailedDescription", e.target.value)} />
        </Field>
        <Field label="Problem statement">
          <Textarea rows={2} value={form.problem ?? ""} onChange={(e) => set("problem", e.target.value)} />
        </Field>
        <Field label="Proposed solution">
          <Textarea rows={2} value={form.solution ?? ""} onChange={(e) => set("solution", e.target.value)} />
        </Field>
        <Field label="Target audience">
          <Input value={form.audience ?? ""} onChange={(e) => set("audience", e.target.value)} />
        </Field>
        <Field label="Business model">
          <Input value={form.businessModel ?? ""} onChange={(e) => set("businessModel", e.target.value)} />
        </Field>
        <Field label="Market opportunity">
          <Input value={form.market ?? ""} onChange={(e) => set("market", e.target.value)} />
        </Field>
        <Field label="Expected use of funds">
          <Input value={form.useOfFunds ?? ""} onChange={(e) => set("useOfFunds", e.target.value)} />
        </Field>
        <Field label="Development stage">
          <Select value={form.stage} onChange={(e) => set("stage", e.target.value)}>
            {["Idea", "Prototype", "MVP", "Pilot", "Revenue"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="Startup status">
          <Input value={form.startupStatus ?? ""} onChange={(e) => set("startupStatus", e.target.value)} />
        </Field>
        <Field label="Preferred collaboration">
          <Input value={form.collaborationType ?? ""} onChange={(e) => set("collaborationType", e.target.value)} />
        </Field>
        <Field label="Location">
          <Input value={form.location ?? ""} onChange={(e) => set("location", e.target.value)} />
        </Field>
        <Field label="Confidentiality">
          <Select value={form.confidentiality} onChange={(e) => set("confidentiality", e.target.value as Idea["confidentiality"])}>
            <option value="public">Public listing</option>
            <option value="nda">Share after NDA (demo)</option>
          </Select>
        </Field>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => validate() && saveIdea(form, "draft")}>
          Save as draft
        </Button>
        <Button variant="outline" onClick={() => validate() && setPreview(true)}>
          Preview idea
        </Button>
        <Button
          onClick={() => {
            if (!validate()) return;
            saveIdea(form, "pending");
            nav("../ideas");
          }}
        >
          Submit idea
        </Button>
      </div>
      <Modal open={preview} title="Preview" onClose={() => setPreview(false)}>
        <h3 className="font-bold">{form.title}</h3>
        <p className="text-sm text-muted">{form.shortDescription}</p>
        <p className="mt-2 text-sm">{form.detailedDescription}</p>
        <p className="mt-2 font-semibold">{inr(Number(form.requiredInvestment ?? 0))}</p>
      </Modal>
    </div>
  );
}

export function MyIdeas() {
  const ideas = useUserIdeas();
  const { deleteIdea } = useStore();
  const [del, setDel] = useState<string | null>(null);
  const tone: Record<string, "slate" | "blue" | "violet" | "green" | "amber" | "red"> = {
    draft: "slate",
    pending: "amber",
    published: "green",
    interested: "blue",
    discussion: "violet",
    archived: "red",
  };
  return (
    <div>
      <PageHeader
        title="My ideas"
        actions={
          <Link to="new">
            <Button>Submit new idea</Button>
          </Link>
        }
      />
      <div className="overflow-auto rounded-2xl border border-slate-100 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-muted">
            <tr>
              <th className="p-3">Idea</th>
              <th className="p-3">Status</th>
              <th className="p-3">Ask</th>
              <th className="p-3">Views</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {ideas.map((i) => (
              <tr key={i.id} className="border-t border-slate-100">
                <td className="p-3 font-medium">{i.title}</td>
                <td className="p-3">
                  <Badge tone={tone[i.status]}>{i.status}</Badge>
                </td>
                <td className="p-3">{inr(i.requiredInvestment)}</td>
                <td className="p-3">{i.views}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <Link to={`/ideas/${i.id}`} className="text-royal">
                      Analytics
                    </Link>
                    <Link to={`${i.id}/edit`} className="text-royal">
                      Edit
                    </Link>
                    <button className="text-danger" onClick={() => setDel(i.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={Boolean(del)} title="Delete this idea?" onClose={() => setDel(null)}>
        <p className="text-sm text-muted">This only removes it from local demo data.</p>
        <Button
          className="mt-4"
          variant="danger"
          onClick={() => {
            if (del) deleteIdea(del);
            setDel(null);
          }}
        >
          Delete
        </Button>
      </Modal>
    </div>
  );
}

export function ProfileEditor({ kind }: { kind: "pitcher" | "investor" | "business" }) {
  const { currentUser, updateUser } = useStore();
  const [form, setForm] = useState(currentUser!);
  if (!currentUser) return null;
  return (
    <div>
      <PageHeader title={kind === "business" ? "Company profile" : "My profile"} />
      <Card className="grid gap-3 md:grid-cols-2">
        <Field label="Name">
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        {kind === "business" ? (
          <Field label="Company name">
            <Input value={form.companyName ?? ""} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
          </Field>
        ) : null}
        <Field label="City">
          <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        </Field>
        <Field label="Industry">
          <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
        </Field>
        <Field label="Bio">
          <Textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </Field>
        {kind === "investor" ? (
          <>
            <Field label="Preferred industries (comma separated)">
              <Input
                value={form.preferredIndustries?.join(", ") ?? ""}
                onChange={(e) => setForm({ ...form, preferredIndustries: e.target.value.split(",").map((x) => x.trim()) })}
              />
            </Field>
            <Field label="Experience">
              <Input value={form.experience ?? ""} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
            </Field>
          </>
        ) : null}
        {kind === "business" ? (
          <>
            <Field label="Website">
              <Input value={form.website ?? ""} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </Field>
            <Field label="Company size">
              <Input value={form.companySize ?? ""} onChange={(e) => setForm({ ...form, companySize: e.target.value })} />
            </Field>
            <Field label="Year established">
              <Input type="number" value={form.yearEstablished ?? 2015} onChange={(e) => setForm({ ...form, yearEstablished: Number(e.target.value) })} />
            </Field>
            <Field label="Products / services">
              <Textarea value={form.products ?? ""} onChange={(e) => setForm({ ...form, products: e.target.value })} />
            </Field>
          </>
        ) : null}
        <div className="md:col-span-2">
          <Button onClick={() => updateUser(currentUser.id, form)}>Save profile</Button>
        </div>
      </Card>
    </div>
  );
}
