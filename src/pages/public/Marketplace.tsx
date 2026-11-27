import { LayoutGrid, List } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { IdeaCard } from "../../components/IdeaCard";
import { Badge, Button, Card, DemoTag, Empty, Input, PageHeader, Select } from "../../components/ui";
import { inr, roleLabel } from "../../lib/format";
import { useStore } from "../../lib/store";
import type { Idea } from "../../types";

export function filterIdeas(ideas: Idea[], q: string, category: string, min: string, max: string, stage: string, sort: string) {
  let list = ideas.filter((i) => i.status !== "draft" && i.status !== "archived");
  if (q) {
    const s = q.toLowerCase();
    list = list.filter((i) => `${i.title} ${i.shortDescription} ${i.category} ${i.location}`.toLowerCase().includes(s));
  }
  if (category) list = list.filter((i) => i.category === category);
  if (stage) list = list.filter((i) => i.stage === stage);
  const minN = Number(min) || 0;
  const maxN = Number(max) || Infinity;
  list = list.filter((i) => i.requiredInvestment >= minN && i.requiredInvestment <= maxN);
  if (sort === "popular") list = [...list].sort((a, b) => b.popularity - a.popularity);
  else list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return list;
}

export function ExploreIdeas() {
  const { ideas, categories } = useStore();
  const [params, setParams] = useSearchParams();
  const [grid, setGrid] = useState(true);
  const [page, setPage] = useState(1);
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const min = params.get("min") ?? "";
  const max = params.get("max") ?? "";
  const sort = params.get("sort") ?? "new";
  const stage = params.get("stage") ?? "";
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params);
    if (v) n.set(k, v);
    else n.delete(k);
    setParams(n);
    setPage(1);
  };
  const filtered = useMemo(() => filterIdeas(ideas, q, category, min, max, stage, sort), [ideas, q, category, min, max, stage, sort]);
  const pageSize = 9;
  const slice = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Explore ideas" subtitle="Searchable marketplace of dummy business ideas. Not an investment offer." />
      <Card className="mb-6 grid gap-3 md:grid-cols-6">
        <Input placeholder="Search ideas, cities, keywords" value={q} onChange={(e) => set("q", e.target.value)} className="md:col-span-2" />
        <Select value={category} onChange={(e) => set("category", e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id}>{c.name}</option>
          ))}
        </Select>
        <Select value={stage} onChange={(e) => set("stage", e.target.value)}>
          <option value="">Any stage</option>
          {["Idea", "Prototype", "MVP", "Pilot", "Revenue"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        <Select value={sort} onChange={(e) => set("sort", e.target.value)}>
          <option value="new">Newest</option>
          <option value="popular">Popularity</option>
        </Select>
        <div className="flex gap-2">
          <Input placeholder="Min ₹" value={min} onChange={(e) => set("min", e.target.value)} />
          <Input placeholder="Max ₹" value={max} onChange={(e) => set("max", e.target.value)} />
        </div>
      </Card>
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="text-muted">{filtered.length} ideas · demo</span>
        <div className="flex gap-2">
          <Button variant={grid ? "primary" : "outline"} onClick={() => setGrid(true)}>
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button variant={!grid ? "primary" : "outline"} onClick={() => setGrid(false)}>
            <List className="h-4 w-4" />
          </Button>
          <Button variant="ghost" onClick={() => setParams(new URLSearchParams())}>
            Clear filters
          </Button>
        </div>
      </div>
      {slice.length === 0 ? (
        <Empty title="No ideas match" body="Try clearing filters or searching another category." />
      ) : grid ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {slice.map((idea) => (
            <Card key={idea.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-bold">{idea.title}</div>
                <div className="text-sm text-muted">
                  {idea.category} · {inr(idea.requiredInvestment)} · {idea.location}
                </div>
              </div>
              <Link to={`/ideas/${idea.id}`}>
                <Button variant="outline">View</Button>
              </Link>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: pages }, (_, i) => (
          <Button key={i} variant={page === i + 1 ? "primary" : "outline"} onClick={() => setPage(i + 1)}>
            {i + 1}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function IdeaDetail() {
  const { id } = useParams();
  const { ideas, users, currentUser, expressInterest, requestConnection, toggleBookmark } = useStore();
  const idea = ideas.find((i) => i.id === id);
  if (!idea) return <div className="p-10">Idea not found.</div>;
  const pitcher = users.find((u) => u.id === idea.pitcherId);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <img
        src={idea.image}
        alt={idea.title}
        onError={(e) => {
          e.currentTarget.src =
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85";
        }}
        className="h-56 w-full rounded-3xl object-cover shadow-md sm:h-72 md:h-80"
      />
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge tone="blue">{idea.category}</Badge>
        <Badge>{idea.stage}</Badge>
        <DemoTag />
      </div>
      <h1 className="mt-3 text-3xl font-extrabold">{idea.title}</h1>
      <p className="mt-2 text-muted">{idea.shortDescription}</p>
      <div className="mt-4 text-xl font-bold text-royal">Required investment {inr(idea.requiredInvestment)}</div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[
          ["Problem", idea.problem],
          ["Solution", idea.solution],
          ["Audience", idea.audience],
          ["Business model", idea.businessModel],
          ["Market", idea.market],
          ["Use of funds", idea.useOfFunds],
        ].map(([k, v]) => (
          <Card key={k}>
            <div className="text-xs uppercase text-muted">{k}</div>
            <p className="mt-2 text-sm">{v}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link to={`/pitchers/${pitcher?.id}`} className="flex items-center gap-3">
          <img src={pitcher?.avatar} className="h-12 w-12 rounded-full" alt="" />
          <div>
            <div className="font-semibold">{pitcher?.name}</div>
            <div className="text-xs text-muted">
              {pitcher?.city} · {idea.location}
            </div>
          </div>
        </Link>
        {currentUser && currentUser.id !== pitcher?.id ? (
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => toggleBookmark(idea.id, currentUser.id)}>
              Bookmark
            </Button>
            <Button variant="outline" onClick={() => expressInterest(idea.id, currentUser.id)}>
              Express interest
            </Button>
            <Button onClick={() => requestConnection(pitcher!.id, idea.id)}>Connect with pitcher</Button>
          </div>
        ) : (
          <Link to="/login">
            <Button>Sign in to connect</Button>
          </Link>
        )}
      </Card>
    </div>
  );
}

export function InvestorDirectory() {
  const { users, categories } = useStore();
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState("");
  const [verified, setVerified] = useState("");
  const list = users.filter((u) => u.role === "investor").filter((u) => {
    const hay = `${u.name} ${u.city} ${u.preferredIndustries?.join(" ")}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (industry && !u.preferredIndustries?.includes(industry) && u.industry !== industry) return false;
    if (verified === "yes" && !u.verified.includes("investor")) return false;
    return true;
  });
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Investor directory" subtitle="Dummy investor profiles. Interest ranges are illustrative." />
      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <Input placeholder="Search name or city" value={q} onChange={(e) => setQ(e.target.value)} />
        <Select value={industry} onChange={(e) => setIndustry(e.target.value)}>
          <option value="">All industries</option>
          {categories.map((c) => (
            <option key={c.id}>{c.name}</option>
          ))}
        </Select>
        <Select value={verified} onChange={(e) => setVerified(e.target.value)}>
          <option value="">Any verification</option>
          <option value="yes">Investor reviewed</option>
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((u) => (
          <Card key={u.id} className="transition hover:-translate-y-0.5 hover:shadow-md">
            <img src={u.avatar} alt={u.name} className="h-14 w-14 rounded-full border border-slate-200 object-cover" />
            <div className="mt-3 font-bold">{u.name}</div>
            <div className="text-xs text-muted">
              {u.city}, {u.state}
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-muted">{u.bio}</p>
            <div className="mt-2 text-xs">{u.preferredIndustries?.join(" · ")}</div>
            <div className="mt-1 text-sm font-semibold text-royal">
              {u.investmentRange ? `${inr(u.investmentRange[0])} – ${inr(u.investmentRange[1])}` : "Range on request"}
            </div>
            {u.verified.includes("investor") ? <Badge tone="green">Investor reviewed</Badge> : <Badge>Basic</Badge>}
            <Link to={`/investors/${u.id}`}>
              <Button variant="outline" className="mt-3 w-full">
                View profile
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function BusinessDirectory() {
  const { users, categories } = useStore();
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState("");
  const list = users.filter((u) => u.role === "business").filter((u) => {
    const hay = `${u.companyName} ${u.city} ${u.industry} ${u.products}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (industry && u.industry !== industry) return false;
    return true;
  });
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Established businesses" subtitle="Companies looking for ideas and collaboration. Demo profiles." />
      <div className="mb-5 grid gap-3 md:grid-cols-2">
        <Input placeholder="Search companies" value={q} onChange={(e) => setQ(e.target.value)} />
        <Select value={industry} onChange={(e) => setIndustry(e.target.value)}>
          <option value="">All industries</option>
          {categories.map((c) => (
            <option key={c.id}>{c.name}</option>
          ))}
        </Select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((u) => (
          <Card key={u.id} className="transition hover:-translate-y-0.5 hover:shadow-md">
            <img src={u.companyLogo} alt={u.companyName} className="h-12 w-12 rounded-xl border border-slate-200 object-cover" />
            <div className="mt-3 font-bold">{u.companyName}</div>
            <div className="text-xs text-muted">
              {u.industry} · {u.city}
            </div>
            <p className="mt-2 line-clamp-3 text-sm text-muted">{u.products}</p>
            {u.verified.includes("business") ? <Badge tone="green">Business verified</Badge> : <Badge>Unverified</Badge>}
            <Link to={`/businesses/${u.id}`}>
              <Button variant="outline" className="mt-3 w-full">
                View company
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function PersonProfile({ role }: { role: "investor" | "business" | "pitcher" }) {
  const { id } = useParams();
  const { users, ideas, requirements, requestConnection, currentUser, startConversation } = useStore();
  const user = users.find((u) => u.id === id);
  if (!user) return <div className="p-10">Profile not found.</div>;
  const theirIdeas = ideas.filter((i) => i.pitcherId === user.id);
  const reqs = requirements.filter((r) => r.businessId === user.id);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Card className="flex flex-wrap items-start gap-5">
        <img src={user.companyLogo || user.avatar} alt="" className="h-20 w-20 rounded-2xl" />
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            <Badge>{roleLabel(user.role)}</Badge>
            <DemoTag />
            {user.verified.map((v) => (
              <Badge key={v} tone="green">
                {v}
              </Badge>
            ))}
          </div>
          <h1 className="mt-2 text-3xl font-extrabold">{user.companyName || user.name}</h1>
          <p className="text-muted">
            {user.city}, {user.state} · {user.industry}
          </p>
          <p className="mt-3 text-sm">{user.bio}</p>
          {user.investmentRange ? (
            <p className="mt-2 text-sm font-semibold text-royal">
              Interest range {inr(user.investmentRange[0])} – {inr(user.investmentRange[1])}
            </p>
          ) : null}
        </div>
        {currentUser && currentUser.id !== user.id ? (
          <div className="flex flex-col gap-2">
            <Button onClick={() => requestConnection(user.id)}>Connect</Button>
            <Button
              variant="outline"
              onClick={() => startConversation([currentUser.id, user.id], `${currentUser.name} × ${user.name}`)}
            >
              Message
            </Button>
          </div>
        ) : null}
      </Card>
      {theirIdeas.length ? (
        <div className="mt-8">
          <h2 className="mb-3 font-bold">Ideas</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {theirIdeas.map((i) => (
              <IdeaCard key={i.id} idea={i} />
            ))}
          </div>
        </div>
      ) : null}
      {reqs.length ? (
        <div className="mt-8 space-y-3">
          <h2 className="font-bold">Open requirements</h2>
          {reqs.map((r) => (
            <Card key={r.id}>
              <div className="font-semibold">{r.title}</div>
              <p className="text-sm text-muted">{r.description}</p>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
