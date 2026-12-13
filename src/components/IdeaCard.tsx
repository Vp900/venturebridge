import { Bookmark, Building2, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import type { Idea } from "../types";
import { inr } from "../lib/format";
import { useStore } from "../lib/store";
import { Badge, Button, Card } from "./ui";

const HD_FALLBACK_IDEA =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85";

export function IdeaCard({ idea, href }: { idea: Idea; href?: string }) {
  const { users, currentUser, toggleBookmark } = useStore();
  const pitcher = users.find((u) => u.id === idea.pitcherId);
  const to = href ?? `/explore-ideas/${idea.id}`;
  const saved = currentUser ? idea.bookmarks.includes(currentUser.id) : false;
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={idea.image || HD_FALLBACK_IDEA}
          alt={idea.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = HD_FALLBACK_IDEA;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone="blue">{idea.category}</Badge>
          <Badge tone="slate">{idea.stage}</Badge>
        </div>
        {currentUser ? (
          <button
            className="absolute right-3 top-3 rounded-full bg-white/95 p-2 shadow-xs transition hover:scale-105"
            onClick={() => toggleBookmark(idea.id, currentUser.id)}
            aria-label="Bookmark"
          >
            <Bookmark className={`h-4 w-4 ${saved ? "fill-royal text-royal" : "text-navy"}`} />
          </button>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold leading-snug text-navy">{idea.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{idea.shortDescription}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="font-semibold text-royal">{inr(idea.requiredInvestment)}</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {idea.location}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-700">{pitcher?.name}</span>
          <span className="inline-flex items-center gap-1 text-ok">
            <Building2 className="h-3 w-3" /> {idea.interestedBusinesses.length} businesses interested
          </span>
        </div>
        <Link to={to} className="mt-4">
          <Button className="w-full" variant="outline">
            View details
          </Button>
        </Link>
      </div>
    </Card>
  );
}
