import { Link } from "react-router-dom";
import { Button, Card, PageHeader, Stat } from "../../components/ui";
import { IdeaCard } from "../../components/IdeaCard";
import { useStore } from "../../lib/store";
import { IndustryPie, PerformanceChart } from "./Shared";

export function InvestorOverview() {
  const { currentUser, ideas, connections, users } = useStore();
  const saved = ideas.filter((i) => currentUser && i.bookmarks.includes(currentUser.id));
  const interested = ideas.filter((i) => currentUser && i.interestedInvestors.includes(currentUser.id));
  const disc = ideas.filter((i) => i.status !== "draft").length;
  const talks = connections.filter((c) => c.fromId === currentUser?.id || c.toId === currentUser?.id).length;
  const rec = ideas.filter((i) => currentUser?.preferredIndustries?.includes(i.category)).slice(0, 3);
  return (
    <div>
      <PageHeader title="Investor overview" subtitle="Discovery only — no live funding or return claims." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Ideas discovered" value={disc} />
        <Stat label="Saved opportunities" value={saved.length} />
        <Stat label="Active discussions" value={talks} />
        <Stat label="Connected pitchers" value={users.filter((u) => u.role === "pitcher").length} />
        <Stat label="Interested businesses" value={ideas.reduce((s, i) => s + i.interestedBusinesses.length, 0)} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-bold">Industry interest</h3>
          <IndustryPie
            data={(currentUser?.preferredIndustries ?? ["Agriculture", "AI"]).map((n, i) => ({ name: n, value: 3 - i || 1 }))}
          />
        </Card>
        <Card>
          <h3 className="font-bold">Activity</h3>
          <PerformanceChart data={[{ name: "Jul", views: 12 }, { name: "Aug", views: 18 }, { name: "Sep", views: 25 }, { name: "Oct", views: 31 }]} />
        </Card>
      </div>
      <h3 className="mt-8 font-bold">Recommended opportunities</h3>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        {(rec.length ? rec : ideas.slice(0, 3)).map((i) => (
          <IdeaCard key={i.id} idea={i} href={`/ideas/${i.id}`} />
        ))}
      </div>
    </div>
  );
}

export function SavedIdeas({ mode }: { mode: "saved" | "interested" }) {
  const { currentUser, ideas } = useStore();
  const list =
    mode === "saved"
      ? ideas.filter((i) => currentUser && i.bookmarks.includes(currentUser.id))
      : ideas.filter((i) => currentUser && i.interestedInvestors.includes(currentUser.id));
  return (
    <div>
      <PageHeader title={mode === "saved" ? "Saved ideas" : "Interested ideas"} />
      <div className="grid gap-4 md:grid-cols-3">
        {list.map((i) => (
          <IdeaCard key={i.id} idea={i} href={`/ideas/${i.id}`} />
        ))}
      </div>
    </div>
  );
}

export function Preferences() {
  const { currentUser, updateUser } = useStore();
  if (!currentUser) return null;
  return (
    <div>
      <PageHeader title="Investment preferences" subtitle="Used only for demo matching. Not a commitment to invest." />
      <Card className="space-y-3">
        <p className="text-sm text-muted">
          Ticket: {currentUser.investmentRange ? currentUser.investmentRange.join(" – ") : "Not set"} · {currentUser.collaborationType}
        </p>
        <p className="text-sm">{currentUser.preferredIndustries?.join(", ")}</p>
        <p className="text-sm">{currentUser.geoPreferences?.join(", ")}</p>
        <Link to="../profile">
          <Button>Edit on profile</Button>
        </Link>
      </Card>
    </div>
  );
}
