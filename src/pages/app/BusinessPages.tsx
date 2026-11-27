import { Building2, Check, MessageSquare, Plus, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IdeaCard } from "../../components/IdeaCard";
import {
  Badge,
  Button,
  Card,
  Empty,
  Field,
  Input,
  Modal,
  PageHeader,
  Select,
  Stat,
  Textarea,
} from "../../components/ui";
import { inr } from "../../lib/format";
import { useStore } from "../../lib/store";
import { IndustryPie, PerformanceChart } from "./Shared";

export function BusinessOverview() {
  const { currentUser, requirements, ideas, matches, connections, users } = useStore();
  const myReqs = requirements.filter((r) => r.businessId === currentUser?.id);
  const myMatches = matches.filter((m) => m.businessId === currentUser?.id);
  const myConnections = connections.filter(
    (c) => c.fromId === currentUser?.id || c.toId === currentUser?.id,
  );
  const relevantIdeas = ideas
    .filter(
      (i) =>
        (i.status === "published" || i.status === "interested") &&
        (i.category === currentUser?.industry ||
          i.interestedBusinesses.includes(currentUser?.id ?? "")),
    )
    .slice(0, 3);

  const fallbackIdeas = relevantIdeas.length
    ? relevantIdeas
    : ideas.filter((i) => i.status === "published").slice(0, 3);

  const chartData = fallbackIdeas.map((i) => ({
    name: i.title.split("—")[0].trim().slice(0, 14),
    views: i.views,
  }));

  const pieData = [
    { name: "Open Reqs", value: myReqs.filter((r) => r.status === "open").length || 1 },
    { name: "Matches", value: myMatches.length || 1 },
    { name: "Connections", value: myConnections.length || 1 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${currentUser?.companyName || currentUser?.name}`}
        subtitle="Business Owner Dashboard · Post operational needs, discover startup pilots & partner with investors."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/app/business/requirements">
              <Button>
                <Plus className="h-4 w-4" /> Post Business Requirement
              </Button>
            </Link>
            <Link to="/app/business/ideas">
              <Button variant="outline">Explore Ideas</Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Open Requirements" value={myReqs.filter((r) => r.status === "open").length} />
        <Stat label="Three-way Matches" value={myMatches.length} />
        <Stat label="Active Connections" value={myConnections.filter((c) => c.status === "accepted").length} />
        <Stat label="Pending Collaborations" value={myConnections.filter((c) => c.status === "pending").length} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">Top Relevant Startup Ideas (Views)</h2>
            <Badge tone="blue">{currentUser?.industry || "All Sectors"}</Badge>
          </div>
          <PerformanceChart data={chartData} />
        </Card>
        <Card>
          <h2 className="mb-3 font-bold">Pipeline Distribution</h2>
          <IndustryPie data={pieData} />
        </Card>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Recommended Ideas for Pilot & Collaboration</h2>
          <Link to="/app/business/ideas" className="text-sm font-semibold text-royal">
            View all ideas
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {fallbackIdeas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold">Your Recent Business Requirements</h2>
          <Link to="/app/business/requirements" className="text-sm font-semibold text-royal">
            Manage all
          </Link>
        </div>
        {myReqs.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {myReqs.slice(0, 4).map((req) => (
              <div key={req.id} className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-navy">{req.title}</div>
                  <Badge tone={req.status === "open" ? "green" : "slate"}>{req.status}</Badge>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{req.description}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted">
                  <span>{req.industry}</span>
                  <span>·</span>
                  <span>{req.location}</span>
                  {req.fundingNeed ? (
                    <>
                      <span>·</span>
                      <span className="font-semibold text-royal">{inr(req.fundingNeed)}</span>
                    </>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Empty
            title="No requirements posted yet"
            body="Post an operational challenge or innovation requirement so pitchers and investors can match with your business."
            action={
              <Link to="/app/business/requirements">
                <Button>Post First Requirement</Button>
              </Link>
            }
          />
        )}
      </Card>

      <Card>
        <h2 className="mb-3 font-bold">Co-investment & Pilot Investors</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {users
            .filter((u) => u.role === "investor")
            .slice(0, 3)
            .map((inv) => (
              <Link
                key={inv.id}
                to={`/investors/${inv.id}`}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-royal/40"
              >
                <img src={inv.avatar} alt={inv.name} className="h-10 w-10 rounded-full object-cover" />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{inv.name}</div>
                  <div className="truncate text-xs text-muted">{inv.preferredIndustries?.join(", ")}</div>
                </div>
              </Link>
            ))}
        </div>
      </Card>
    </div>
  );
}

export function BusinessRequirements() {
  const { currentUser, requirements, saveRequirement, categories } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    industry: currentUser?.industry || "Technology",
    innovationType: "Pilot / Operational Tech",
    ideaCategory: currentUser?.industry || "Technology",
    objective: "",
    fundingNeed: "1500000",
    partnerType: "Pitcher + Investor",
    location: currentUser?.city || "Mumbai",
    description: "",
    extra: "",
  });

  const myReqs = requirements.filter((r) => r.businessId === currentUser?.id);
  const allOtherReqs = requirements.filter((r) => r.businessId !== currentUser?.id);

  const handleSave = () => {
    if (!form.title.trim() || !form.description.trim()) return;
    saveRequirement({
      title: form.title,
      industry: form.industry,
      innovationType: form.innovationType,
      ideaCategory: form.ideaCategory,
      objective: form.objective,
      fundingNeed: Number(form.fundingNeed) || undefined,
      partnerType: form.partnerType,
      location: form.location,
      description: form.description,
      extra: form.extra,
      status: "open",
    });
    setOpen(false);
    setForm({ ...form, title: "", objective: "", description: "", extra: "" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Business Requirements"
        subtitle="Publish innovation needs, pilot opportunities, or supply-chain challenges for pitchers and investors."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> New Requirement
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {myReqs.map((r) => (
          <Card key={r.id} className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge tone="blue">{r.industry}</Badge>
                <h3 className="mt-2 text-lg font-bold">{r.title}</h3>
              </div>
              <Badge tone={r.status === "open" ? "green" : "slate"}>{r.status}</Badge>
            </div>
            <p className="text-sm text-muted">{r.description}</p>
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
              <div>
                <span className="text-muted">Partner:</span> <span className="font-semibold">{r.partnerType}</span>
              </div>
              <div>
                <span className="text-muted">Location:</span> <span className="font-semibold">{r.location}</span>
              </div>
              <div>
                <span className="text-muted">Objective:</span>{" "}
                <span className="font-semibold">{r.objective || "Pilot"}</span>
              </div>
              {r.fundingNeed ? (
                <div>
                  <span className="text-muted">Budget:</span>{" "}
                  <span className="font-semibold text-royal">{inr(r.fundingNeed)}</span>
                </div>
              ) : null}
            </div>
          </Card>
        ))}
      </div>

      {!myReqs.length ? (
        <Empty
          title="No business requirements yet"
          body="Create your first requirement to attract relevant startup pitches."
          action={<Button onClick={() => setOpen(true)}>Create Requirement</Button>}
        />
      ) : null}

      {allOtherReqs.length ? (
        <div className="pt-4">
          <h2 className="mb-3 text-base font-bold text-muted">Market Benchmarks (Other Businesses)</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {allOtherReqs.slice(0, 4).map((r) => (
              <Card key={r.id} className="bg-slate-50/70">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{r.title}</div>
                  <Badge tone="slate">{r.industry}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted">{r.description}</p>
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      <Modal open={open} onClose={() => setOpen(false)} title="Publish Business Requirement">
        <div className="space-y-3">
          <Field label="Requirement Title">
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Cold-chain IoT monitoring for 14 warehouses"
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Industry">
              <Select
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value, ideaCategory: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Partner Type">
              <Select
                value={form.partnerType}
                onChange={(e) => setForm({ ...form, partnerType: e.target.value })}
              >
                <option>Pitcher + Investor</option>
                <option>Pitcher (Startup Pilot)</option>
                <option>Strategic Co-Investor</option>
              </Select>
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Location">
              <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </Field>
            <Field label="Estimated Pilot / Budget (INR)">
              <Input
                type="number"
                value={form.fundingNeed}
                onChange={(e) => setForm({ ...form, fundingNeed: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Objective">
            <Input
              value={form.objective}
              onChange={(e) => setForm({ ...form, objective: e.target.value })}
              placeholder="e.g. Reduce spoilage by 20% in 6 months"
            />
          </Field>
          <Field label="Detailed Description">
            <Textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the problem, scale, and expected collaboration model..."
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Sparkles className="h-4 w-4" /> Publish Requirement
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function CollaborationRequests() {
  const { currentUser, connections, users, ideas, respondConnection, startConversation } = useStore();
  const nav = useNavigate();

  const mine = connections.filter(
    (c) => c.fromId === currentUser?.id || c.toId === currentUser?.id,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Collaboration Requests"
        subtitle="Manage incoming & outgoing pilot requests with pitchers and co-investors."
      />
      <div className="grid gap-4">
        {mine.map((c) => {
          const otherId = c.fromId === currentUser?.id ? c.toId : c.fromId;
          const other = users.find((u) => u.id === otherId);
          const idea = ideas.find((i) => i.id === c.ideaId);
          const incoming = c.toId === currentUser?.id;
          return (
            <Card key={c.id} className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={other?.avatar}
                  alt={other?.name}
                  className="h-12 w-12 rounded-full border border-slate-200 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{other?.name ?? "Member"}</span>
                    <Badge tone="blue">{other?.role}</Badge>
                    <Badge tone={c.status === "accepted" ? "green" : c.status === "rejected" ? "red" : "amber"}>
                      {c.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted">
                    {other?.companyName ? (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="h-3 w-3" /> {other.companyName} ·{" "}
                      </span>
                    ) : null}
                    {other?.city} · {idea ? `Idea: ${idea.title}` : "General collaboration"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {incoming && c.status === "pending" ? (
                  <>
                    <Button onClick={() => respondConnection(c.id, "accepted")}>
                      <Check className="h-4 w-4" /> Accept
                    </Button>
                    <Button variant="outline" onClick={() => respondConnection(c.id, "rejected")}>
                      <X className="h-4 w-4" /> Decline
                    </Button>
                  </>
                ) : null}
                <Button
                  variant="outline"
                  onClick={() => {
                    if (!currentUser || !other) return;
                    startConversation(
                      [currentUser.id, other.id],
                      idea ? idea.title : `Collab with ${other.name}`,
                      idea?.id,
                    );
                    nav("/app/business/messages");
                  }}
                >
                  <MessageSquare className="h-4 w-4" /> Message
                </Button>
              </div>
            </Card>
          );
        })}
        {!mine.length ? (
          <Empty
            title="No collaboration requests yet"
            body="Explore startup ideas or investors to start a pilot conversation."
            action={
              <Link to="/app/business/ideas">
                <Button>Explore Ideas</Button>
              </Link>
            }
          />
        ) : null}
      </div>
    </div>
  );
}
