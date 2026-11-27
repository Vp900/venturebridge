import {
  CheckCircle2,
  Eye,
  Plus,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserX,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
} from "../../components/ui";
import { inr, roleLabel } from "../../lib/format";
import { useStore } from "../../lib/store";
import type { IdeaStatus, Role } from "../../types";
import { IndustryPie, PerformanceChart } from "./Shared";

export function AdminOverview() {
  const { users, ideas, requirements, reports, billing, matches, adminIdeaStatus, resolveReport } =
    useStore();

  const pitchers = users.filter((u) => u.role === "pitcher").length;
  const investors = users.filter((u) => u.role === "investor").length;
  const businesses = users.filter((u) => u.role === "business").length;
  const pendingIdeas = ideas.filter((i) => i.status === "pending");
  const openReports = reports.filter((r) => r.status === "open");
  const totalRevenue = billing.reduce((acc, b) => acc + b.amount, 0);

  const rolePie = [
    { name: "Pitchers", value: pitchers },
    { name: "Investors", value: investors },
    { name: "Businesses", value: businesses },
  ];

  const topIdeasChart = [...ideas]
    .sort((a, b) => b.views - a.views)
    .slice(0, 6)
    .map((i) => ({
      name: i.title.split("—")[0].trim().slice(0, 12),
      views: i.views,
    }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Super Admin Command Center"
        subtitle="Full platform access across Pitchers, Investors, Businesses, Ideas, Reports & Categories."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/admin/users">
              <Button>Manage All Users</Button>
            </Link>
            <Link to="/admin/ideas">
              <Button variant="outline">Moderate Ideas</Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total Platform Users" value={users.length} />
        <Stat label="Total Startup Ideas" value={ideas.length} />
        <Stat label="Business Requirements" value={requirements.length} />
        <Stat label="Simulated Revenue" value={inr(totalRevenue)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Pitchers" value={pitchers} />
        <Stat label="Investors" value={investors} />
        <Stat label="Businesses" value={businesses} />
        <Stat label="Open Reports / Matches" value={`${openReports.length} / ${matches.length}`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="mb-3 font-bold">Platform-wide Top Idea Engagement (Views)</h2>
          <PerformanceChart data={topIdeasChart} />
        </Card>
        <Card>
          <h2 className="mb-3 font-bold">User Role Distribution</h2>
          <IndustryPie data={rolePie} />
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">Pending Idea Approvals ({pendingIdeas.length})</h2>
            <Link to="/admin/ideas" className="text-xs font-semibold text-royal">
              All ideas
            </Link>
          </div>
          {pendingIdeas.length ? (
            <div className="space-y-3">
              {pendingIdeas.map((i) => (
                <div key={i.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{i.title}</div>
                    <div className="text-xs text-muted">
                      {i.category} · {inr(i.requiredInvestment)}
                    </div>
                  </div>
                  <Button onClick={() => adminIdeaStatus(i.id, "published")}>Approve</Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">All submitted ideas are currently moderated.</p>
          )}
        </Card>

        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">Open Safety Reports ({openReports.length})</h2>
            <Link to="/admin/reports" className="text-xs font-semibold text-royal">
              View all
            </Link>
          </div>
          {openReports.length ? (
            <div className="space-y-3">
              {openReports.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-3 rounded-xl border border-amber-100 bg-amber-50/40 p-3">
                  <div>
                    <div className="text-sm font-semibold">
                      {r.targetType.toUpperCase()} · {r.targetId}
                    </div>
                    <div className="text-xs text-muted">{r.reason}</div>
                  </div>
                  <Button variant="outline" onClick={() => resolveReport(r.id)}>
                    Resolve
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">No open safety reports.</p>
          )}
        </Card>
      </div>
    </div>
  );
}

export function AdminUsers() {
  const { users, adminSetUserStatus, adminVerify, switchDemo } = useStore();
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [q, setQ] = useState("");
  const nav = useNavigate();

  const filtered = users.filter((u) => {
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    const matchQ =
      !q ||
      u.name.toLowerCase().includes(q.toLowerCase()) ||
      u.email.toLowerCase().includes(q.toLowerCase()) ||
      (u.companyName?.toLowerCase().includes(q.toLowerCase()) ?? false);
    return matchRole && matchQ;
  });

  const impersonate = (email: string, role: Role) => {
    switchDemo(email);
    nav(role === "admin" ? "/admin/overview" : `/app/${role}/overview`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Users & Roles"
        subtitle="Super Admin access to inspect, verify, suspend, or switch into any user dashboard."
      />

      <Card className="flex flex-wrap gap-3">
        <Input
          className="max-w-sm"
          placeholder="Search name, email or company..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Select className="max-w-[180px]" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All Roles ({users.length})</option>
          <option value="pitcher">Pitchers</option>
          <option value="investor">Investors</option>
          <option value="business">Businesses</option>
          <option value="admin">Admins</option>
        </Select>
      </Card>

      <div className="grid gap-3">
        {filtered.map((u) => (
          <Card key={u.id} className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={u.avatar} alt={u.name} className="h-11 w-11 rounded-full border border-slate-200 object-cover" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">{u.name}</span>
                  <Badge tone={u.role === "admin" ? "violet" : u.role === "investor" ? "green" : "blue"}>
                    {roleLabel(u.role)}
                  </Badge>
                  <Badge tone={u.status === "active" ? "green" : "red"}>{u.status}</Badge>
                </div>
                <div className="text-xs text-muted">
                  {u.email} · {u.city} · {u.industry} · Verified: {u.verified.join(", ")}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {!u.verified.includes("business") && u.role === "business" ? (
                <Button variant="outline" onClick={() => adminVerify(u.id, "business")}>
                  <ShieldCheck className="h-4 w-4" /> Verify Biz
                </Button>
              ) : null}
              {!u.verified.includes("investor") && u.role === "investor" ? (
                <Button variant="outline" onClick={() => adminVerify(u.id, "investor")}>
                  <ShieldCheck className="h-4 w-4" /> Verify Investor
                </Button>
              ) : null}
              {u.role !== "admin" ? (
                <Button
                  variant="outline"
                  onClick={() => adminSetUserStatus(u.id, u.status === "active" ? "suspended" : "active")}
                >
                  {u.status === "active" ? (
                    <>
                      <UserX className="h-4 w-4" /> Suspend
                    </>
                  ) : (
                    <>
                      <UserCheck className="h-4 w-4" /> Activate
                    </>
                  )}
                </Button>
              ) : null}
              <Button onClick={() => impersonate(u.email, u.role)}>
                <Eye className="h-4 w-4" /> Open Dashboard
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AdminIdeas() {
  const { ideas, users, adminIdeaStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = ideas.filter((i) => statusFilter === "all" || i.status === statusFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ideas Moderation"
        subtitle="Approve, review, or archive startup pitches across the platform."
      />

      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "published", "interested", "draft", "archived"] as const).map((s) => (
          <Button
            key={s}
            variant={statusFilter === s ? "primary" : "outline"}
            onClick={() => setStatusFilter(s)}
          >
            {s.toUpperCase()}
          </Button>
        ))}
      </div>

      <div className="grid gap-4">
        {filtered.map((idea) => {
          const pitcher = users.find((u) => u.id === idea.pitcherId);
          return (
            <Card key={idea.id} className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={idea.image} alt={idea.title} className="h-14 w-20 rounded-xl object-cover" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold">{idea.title}</span>
                    <Badge tone="blue">{idea.category}</Badge>
                    <Badge tone={idea.status === "published" ? "green" : idea.status === "pending" ? "amber" : "slate"}>
                      {idea.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted">
                    By {pitcher?.name ?? "Unknown"} · {inr(idea.requiredInvestment)} · {idea.views} views
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to={`/explore-ideas/${idea.id}`}>
                  <Button variant="outline">View</Button>
                </Link>
                {(["published", "discussion", "archived"] as IdeaStatus[]).map((st) =>
                  idea.status !== st ? (
                    <Button key={st} variant="outline" onClick={() => adminIdeaStatus(idea.id, st)}>
                      Mark {st}
                    </Button>
                  ) : null,
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function AdminRequirements() {
  const { requirements, users } = useStore();
  return (
    <div className="space-y-6">
      <PageHeader
        title="All Business Requirements"
        subtitle="Overview of every operational requirement posted by established businesses."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {requirements.map((r) => {
          const biz = users.find((u) => u.id === r.businessId);
          return (
            <Card key={r.id}>
              <div className="flex items-start justify-between">
                <div>
                  <Badge tone="blue">{r.industry}</Badge>
                  <h3 className="mt-2 font-bold">{r.title}</h3>
                </div>
                <Badge tone={r.status === "open" ? "green" : "slate"}>{r.status}</Badge>
              </div>
              <p className="mt-2 text-sm text-muted">{r.description}</p>
              <div className="mt-3 text-xs text-muted">
                Posted by <span className="font-semibold text-navy">{biz?.companyName || biz?.name}</span> · {r.location}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function AdminCategories() {
  const { categories, adminCategory } = useStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Industry Categories"
        subtitle="Manage marketplace categories available to pitchers, investors, and businesses."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Card key={c.id}>
            <div className="font-bold text-navy">{c.name}</div>
            <p className="mt-1 text-xs text-muted">{c.description}</p>
          </Card>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Add Industry Category">
        <div className="space-y-3">
          <Field label="Category Name">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Climate Tech" />
          </Field>
          <Field label="Description">
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description..."
            />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!name.trim()) return;
                adminCategory("", name.trim(), description.trim());
                setName("");
                setDescription("");
                setOpen(false);
              }}
            >
              Save Category
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function AdminReports() {
  const { reports, users, resolveReport } = useStore();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Trust Safety"
        subtitle="Review flagged users and ideas across VentureBridge."
      />
      <div className="grid gap-4">
        {reports.map((r) => {
          const reporter = users.find((u) => u.id === r.reporterId);
          return (
            <Card key={r.id} className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className={`mt-1 h-5 w-5 ${r.status === "open" ? "text-warn" : "text-ok"}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">
                      {r.targetType.toUpperCase()} · {r.targetId}
                    </span>
                    <Badge tone={r.status === "open" ? "amber" : "green"}>{r.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{r.reason}</p>
                  <div className="mt-1 text-xs text-muted">
                    Reported by {reporter?.name ?? r.reporterId} on {r.createdAt}
                  </div>
                </div>
              </div>
              {r.status === "open" ? (
                <Button onClick={() => resolveReport(r.id)}>
                  <CheckCircle2 className="h-4 w-4" /> Mark Resolved
                </Button>
              ) : (
                <Badge tone="green">Resolved</Badge>
              )}
            </Card>
          );
        })}
        {!reports.length ? <Empty title="No reports" body="Everything looks clean." /> : null}
      </div>
    </div>
  );
}
