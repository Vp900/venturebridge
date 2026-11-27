import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Select, Textarea } from "../../components/ui";
import { formatTime, inr, roleLabel } from "../../lib/format";
import { useStore } from "../../lib/store";
import { IdeaCard } from "../../components/IdeaCard";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell } from "recharts";

export function MessagesPage() {
  const { currentUser, conversations, messages, users, sendMessage, markConversationRead } = useStore();
  const mine = conversations.filter((c) => currentUser && c.participantIds.includes(currentUser.id));
  const [active, setActive] = useState(mine[0]?.id ?? "");
  const [text, setText] = useState("");
  const [q, setQ] = useState("");
  const conv = mine.find((c) => c.id === active);
  const thread = messages.filter((m) => m.conversationId === active);
  const visible = mine.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader title="Messages" subtitle="Conversations are stored locally. They are not delivered to real users." />
      <Badge tone="amber">Demo messaging</Badge>
      <div className="mt-4 grid overflow-hidden rounded-2xl border border-slate-100 bg-white md:grid-cols-[280px_1fr]">
        <div className="border-b border-slate-100 md:border-b-0 md:border-r">
          <div className="p-3">
            <Input placeholder="Search conversations" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          {visible.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActive(c.id);
                markConversationRead(c.id);
              }}
              className={`block w-full border-t border-slate-50 px-4 py-3 text-left text-sm ${active === c.id ? "bg-royal/5" : ""}`}
            >
              <div className="flex justify-between">
                <span className="font-semibold">{c.title}</span>
                {currentUser && c.unread[currentUser.id] ? (
                  <span className="rounded-full bg-royal px-2 text-[10px] text-white">{c.unread[currentUser.id]}</span>
                ) : null}
              </div>
              <div className="text-xs text-muted">{c.isGroup ? "Group" : "Direct"} · {c.participantIds.length} people</div>
            </button>
          ))}
        </div>
        <div className="flex min-h-[420px] flex-col">
          {conv ? (
            <>
              <div className="border-b border-slate-100 p-4 text-sm">
                <div className="font-bold">{conv.title}</div>
                <div className="text-muted">{conv.participantIds.map((id) => users.find((u) => u.id === id)?.name).join(" · ")}</div>
              </div>
              <div className="flex-1 space-y-3 overflow-auto p-4">
                {thread.map((m) => (
                  <div key={m.id} className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.senderId === currentUser?.id ? "ml-auto bg-royal text-white" : "bg-slate-100"}`}>
                    <div>{m.text}</div>
                    <div className={`mt-1 text-[10px] ${m.senderId === currentUser?.id ? "text-white/70" : "text-muted"}`}>{formatTime(m.createdAt)}</div>
                  </div>
                ))}
              </div>
              <form
                className="flex gap-2 border-t border-slate-100 p-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!text.trim()) return;
                  sendMessage(conv.id, text.trim());
                  setText("");
                }}
              >
                <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a demo message" />
                <Button type="submit">Send</Button>
              </form>
            </>
          ) : (
            <Empty title="No conversation selected" body="Pick a thread from the left." />
          )}
        </div>
      </div>
    </div>
  );
}

export function NotificationsPage() {
  const { currentUser, notifications, markNotification, markAllNotifications } = useStore();
  const [filter, setFilter] = useState("all");
  const list = notifications.filter((n) => n.userId === currentUser?.id).filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter !== "all") return n.type === filter;
    return true;
  });
  return (
    <div>
      <PageHeader
        title="Notifications"
        actions={
          <Button variant="outline" onClick={markAllNotifications}>
            Mark all as read
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {["all", "unread", "interest", "match", "view", "connection", "collab", "billing"].map((f) => (
          <Button key={f} variant={filter === f ? "primary" : "outline"} onClick={() => setFilter(f)}>
            {f}
          </Button>
        ))}
      </div>
      <div className="space-y-2">
        {list.map((n) => (
          <Card key={n.id} className={n.read ? "opacity-70" : ""}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{n.title}</div>
                <p className="text-sm text-muted">{n.body}</p>
                <div className="mt-1 text-xs text-muted">{formatTime(n.createdAt)}</div>
              </div>
              <Button variant="ghost" onClick={() => markNotification(n.id, !n.read)}>
                {n.read ? "Unread" : "Read"}
              </Button>
            </div>
          </Card>
        ))}
        {!list.length ? <Empty title="All caught up" body="No notifications in this filter." /> : null}
      </div>
    </div>
  );
}

export function ConnectionsPage() {
  const { currentUser, connections, users, respondConnection, startConversation } = useStore();
  const nav = useNavigate();
  const related = connections.filter((c) => c.fromId === currentUser?.id || c.toId === currentUser?.id);
  return (
    <div>
      <PageHeader title="Connections" subtitle="Accept or decline demo requests." />
      <div className="space-y-3">
        {related.map((c) => {
          const otherId = c.fromId === currentUser?.id ? c.toId : c.fromId;
          const other = users.find((u) => u.id === otherId);
          return (
            <Card key={c.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{other?.name}</div>
                <div className="text-xs text-muted">
                  {roleLabel(other?.role ?? "")} · {c.status}
                </div>
              </div>
              <div className="flex gap-2">
                {c.status === "pending" && c.toId === currentUser?.id ? (
                  <>
                    <Button onClick={() => respondConnection(c.id, "accepted")}>Accept</Button>
                    <Button variant="danger" onClick={() => respondConnection(c.id, "rejected")}>
                      Reject
                    </Button>
                  </>
                ) : null}
                {c.status === "accepted" ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      const id = startConversation([c.fromId, c.toId], `${other?.name} chat`);
                      nav(`../messages`);
                      void id;
                    }}
                  >
                    Message
                  </Button>
                ) : null}
              </div>
            </Card>
          );
        })}
        {!related.length ? <Empty title="No connections yet" body="Explore directories and send a request." /> : null}
      </div>
    </div>
  );
}

export function MatchesPage() {
  const { currentUser, matches, users, ideas, startConversation } = useStore();
  const nav = useNavigate();
  const list = matches.filter(
    (m) => m.pitcherId === currentUser?.id || m.investorId === currentUser?.id || m.businessId === currentUser?.id,
  );
  return (
    <div>
      <PageHeader title="Three-way matches" subtitle="Compatibility scores are demo heuristics. They do not predict investment success." />
      <div className="space-y-4">
        {list.map((m) => {
          const p = users.find((u) => u.id === m.pitcherId);
          const i = users.find((u) => u.id === m.investorId);
          const b = users.find((u) => u.id === m.businessId);
          const idea = ideas.find((x) => x.id === m.ideaId);
          return (
            <Card key={m.id} className="border-royal/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge tone="violet">Potential three-way match found</Badge>
                <div className="text-2xl font-extrabold text-royal">{m.score}%</div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-4">
                <div>
                  <div className="text-xs text-muted">Pitcher</div>
                  <div className="font-semibold">{p?.name}</div>
                </div>
                <div>
                  <div className="text-xs text-muted">Investor</div>
                  <div className="font-semibold">{i?.name}</div>
                </div>
                <div>
                  <div className="text-xs text-muted">Business</div>
                  <div className="font-semibold">{b?.companyName || b?.name}</div>
                </div>
                <div>
                  <div className="text-xs text-muted">Idea</div>
                  <div className="font-semibold">{idea?.title}</div>
                </div>
              </div>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted">
                {m.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <Button
                className="mt-4"
                onClick={() => {
                  startConversation([m.pitcherId, m.investorId, m.businessId], `Match: ${idea?.title}`, m.ideaId, true);
                  nav("../messages");
                }}
              >
                Connect all participants
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function SubscriptionPage() {
  const { currentUser, billing, selectPlan, cancelPlan } = useStore();
  const [yearly, setYearly] = useState(currentUser?.plan === "premium-yearly");
  const price = currentUser?.role === "pitcher" ? (yearly ? 14999 : 1499) : yearly ? 24999 : 2499;
  return (
    <div>
      <PageHeader title="Subscription" subtitle="Dummy prices in INR. No payment gateway." />
      <Card className="mb-4">
        Current plan: <strong>{currentUser?.plan}</strong> {currentUser?.planExpires ? `· until ${currentUser.planExpires}` : null}
      </Card>
      <div className="mb-4 flex items-center gap-3 text-sm">
        Monthly
        <button className={`h-7 w-12 rounded-full ${yearly ? "bg-royal" : "bg-slate-300"}`} onClick={() => setYearly(!yearly)}>
          <span className={`block h-6 w-6 rounded-full bg-white transition ${yearly ? "translate-x-6" : "translate-x-1"}`} />
        </button>
        Yearly
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <h3 className="font-bold">Free</h3>
          <div className="text-2xl font-extrabold">₹0</div>
          <Button className="mt-4 w-full" variant="outline" onClick={() => selectPlan("free")}>
            Stay free
          </Button>
        </Card>
        <Card className="border-royal">
          <h3 className="font-bold">Premium {yearly ? "yearly" : "monthly"}</h3>
          <div className="text-2xl font-extrabold">{inr(price)}</div>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {currentUser?.role === "pitcher" ? (
              <>
                <li>More idea submissions</li>
                <li>Advanced idea analytics</li>
                <li>Advanced matching</li>
              </>
            ) : currentUser?.role === "investor" ? (
              <>
                <li>Advanced opportunity filters</li>
                <li>Saved collections</li>
                <li>Personalized recommendations</li>
              </>
            ) : (
              <>
                <li>Multiple business requirements</li>
                <li>Company analytics</li>
                <li>Priority discovery</li>
              </>
            )}
          </ul>
          <Button className="mt-4 w-full" onClick={() => selectPlan(yearly ? "premium-yearly" : "premium-monthly")}>
            Upgrade (simulated)
          </Button>
        </Card>
        <Card>
          <h3 className="font-bold">Cancel</h3>
          <p className="text-sm text-muted">Returns you to the free plan in this demo.</p>
          <Button className="mt-4 w-full" variant="danger" onClick={cancelPlan}>
            Cancel subscription
          </Button>
        </Card>
      </div>
      <h3 className="mt-8 font-bold">Billing history</h3>
      <div className="mt-3 space-y-2">
        {billing
          .filter((b) => b.userId === currentUser?.id)
          .map((b) => (
            <Card key={b.id} className="flex justify-between text-sm">
              <span>
                {b.plan} · {b.date}
              </span>
              <span>
                {inr(b.amount)} · {b.status}
              </span>
            </Card>
          ))}
      </div>
    </div>
  );
}

export function SettingsPage() {
  const { currentUser, updateUser, logout, resetDemo } = useStore();
  const nav = useNavigate();
  const [confirm, setConfirm] = useState(false);
  if (!currentUser) return null;
  return (
    <div>
      <PageHeader title="Settings" />
      <Card className="grid max-w-xl gap-3">
        <Field label="Email">
          <Input defaultValue={currentUser.email} onBlur={(e) => updateUser(currentUser.id, { email: e.target.value })} />
        </Field>
        <Field label="Phone">
          <Input defaultValue={currentUser.phone} onBlur={(e) => updateUser(currentUser.id, { phone: e.target.value })} />
        </Field>
        <Button
          variant="danger"
          onClick={() => {
            logout();
            nav("/");
          }}
        >
          Logout
        </Button>
        <Button variant="outline" onClick={() => setConfirm(true)}>
          Reset all demo data
        </Button>
      </Card>
      <Modal open={confirm} title="Reset demo data?" onClose={() => setConfirm(false)}>
        <p className="text-sm text-muted">This restores original dummy records in localStorage.</p>
        <Button
          className="mt-4"
          variant="danger"
          onClick={() => {
            resetDemo();
            setConfirm(false);
            nav("/");
          }}
        >
          Reset
        </Button>
      </Modal>
    </div>
  );
}

export function VerificationPage() {
  const { currentUser } = useStore();
  const checks = [
    ["basic", "Basic profile"],
    ["email", "Email verified"],
    ["phone", "Phone verified"],
    ["business", "Business verified"],
    ["investor", "Investor profile reviewed"],
  ] as const;
  return (
    <div>
      <PageHeader title="Verification & trust" subtitle="No identity documents are collected in this demo. Checklists are illustrative." />
      <Card className="space-y-3">
        {checks.map(([id, label]) => (
          <div key={id} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2">
            <span>{label}</span>
            {currentUser?.verified.includes(id) ? <Badge tone="green">Complete</Badge> : <Badge tone="amber">Pending</Badge>}
          </div>
        ))}
      </Card>
      <Card className="mt-4">
        <div className="font-semibold">Verified documents</div>
        <p className="text-sm text-muted">Placeholder only — PAN / GST / CIN uploads are disabled in the prototype.</p>
      </Card>
    </div>
  );
}

export function DirectoryExplore({ kind }: { kind: "investors" | "businesses" | "ideas" }) {
  const { users, ideas, currentUser } = useStore();
  if (kind === "ideas") {
    const list = ideas.filter((i) => i.status !== "draft");
    return (
      <div>
        <PageHeader title="Explore ideas" />
        <div className="grid gap-4 md:grid-cols-3">
          {list.map((i) => (
            <IdeaCard key={i.id} idea={i} href={`/ideas/${i.id}`} />
          ))}
        </div>
      </div>
    );
  }
  const list = users.filter((u) => u.role === (kind === "investors" ? "investor" : "business"));
  return (
    <div>
      <PageHeader title={kind === "investors" ? "Explore investors" : "Explore businesses"} />
      <div className="grid gap-4 md:grid-cols-3">
        {list.map((u) => (
          <Card key={u.id}>
            <div className="font-bold">{u.companyName || u.name}</div>
            <p className="text-sm text-muted">
              {u.industry} · {u.city}
            </p>
            <Link to={`/${kind}/${u.id}`}>
              <Button variant="outline" className="mt-3 w-full">
                View
              </Button>
            </Link>
          </Card>
        ))}
      </div>
      {currentUser ? null : null}
    </div>
  );
}

export function PerformanceChart({ data }: { data: { name: string; views: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" fontSize={12} />
          <YAxis fontSize={12} />
          <Tooltip />
          <Area type="monotone" dataKey="views" stroke="#315EFB" fill="#315EFB33" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IndustryPie({ data }: { data: { name: string; value: number }[] }) {
  const colors = ["#315EFB", "#7657F6", "#111827", "#16A34A", "#F59E0B"];
  return (
    <div className="h-56">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function useUserIdeas() {
  const { currentUser, ideas } = useStore();
  return useMemo(() => ideas.filter((i) => i.pitcherId === currentUser?.id), [ideas, currentUser]);
}
