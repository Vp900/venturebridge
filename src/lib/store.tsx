import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createInitialState, DEMO_PASSWORDS } from "../data/seed";
import type {
  AppState,
  Connection,
  Idea,
  PlanId,
  Requirement,
  Role,
  User,
} from "../types";
import { uid } from "./format";
import { useToast } from "./toast";

const KEY = "venturebridge-demo-v1";

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as AppState;
    const seed = createInitialState();
    return {
      ...seed,
      ...parsed,
      testimonials: seed.testimonials,
      categories: parsed.categories?.length ? parsed.categories : seed.categories,
    };
  } catch {
    return createInitialState();
  }
}

type Store = AppState & {
  currentUser: User | null;
  persist: (next: AppState) => void;
  login: (email: string, password: string) => string | null;
  logout: () => void;
  register: (data: Partial<User> & { password: string; email: string; name: string; role: Role }) => string | null;
  switchDemo: (email: string) => void;
  updateUser: (id: string, patch: Partial<User>) => void;
  saveIdea: (idea: Partial<Idea> & { id?: string }, status: Idea["status"]) => string;
  deleteIdea: (id: string) => void;
  saveRequirement: (req: Partial<Requirement> & { id?: string }) => string;
  toggleBookmark: (ideaId: string, userId: string) => void;
  expressInterest: (ideaId: string, userId: string) => void;
  requestConnection: (toId: string, ideaId?: string) => void;
  respondConnection: (id: string, status: Connection["status"]) => void;
  sendMessage: (conversationId: string, text: string) => void;
  startConversation: (participantIds: string[], title: string, ideaId?: string, isGroup?: boolean) => string;
  markConversationRead: (id: string) => void;
  markNotification: (id: string, read: boolean) => void;
  markAllNotifications: () => void;
  selectPlan: (plan: PlanId) => void;
  cancelPlan: () => void;
  adminSetUserStatus: (id: string, status: User["status"]) => void;
  adminVerify: (id: string, level: User["verified"][number]) => void;
  adminIdeaStatus: (id: string, status: Idea["status"]) => void;
  adminCategory: (id: string, name: string, description: string) => void;
  resolveReport: (id: string) => void;
  resetDemo: () => void;
};

const StoreCtx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => createInitialState());
  const [hydrated, setHydrated] = useState(false);
  const toast = useToast();

  useEffect(() => {
    setState(load());
    setHydrated(true);
  }, []);

  const persist = (next: AppState) => {
    setState(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId],
  );

  const notify = (userId: string, title: string, body: string, type: AppState["notifications"][number]["type"]) => {
    return {
      id: uid("n"),
      userId,
      title,
      body,
      type,
      read: false,
      createdAt: new Date().toISOString(),
    };
  };

  const api: Store = {
    ...state,
    currentUser,
    persist,
    login: (email, password) => {
      const user = state.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!user) return "No demo account found for that email.";
      if (user.password !== password) return "Incorrect password. Try Demo@123.";
      if (user.status === "suspended") return "This demo account is suspended.";
      persist({ ...state, currentUserId: user.id });
      toast.push("success", `Signed in as ${user.name} (${user.role}).`);
      return null;
    },
    logout: () => {
      persist({ ...state, currentUserId: null });
      toast.push("info", "Signed out of the demo session.");
    },
    register: (data) => {
      if (state.users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        return "Email already registered in this demo.";
      }
      const user: User = {
        id: uid("u"),
        role: data.role,
        name: data.name,
        email: data.email,
        phone: data.phone ?? "",
        password: data.password,
        country: data.country ?? "India",
        state: data.state ?? "",
        city: data.city ?? "",
        industry: data.industry ?? "Technology",
        avatar: data.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
        bio: data.bio ?? "New VentureBridge member (demo).",
        verified: ["basic"],
        status: "active",
        plan: "free",
        createdAt: new Date().toISOString().slice(0, 10),
        companyName: data.companyName,
        collaborationType: data.collaborationType,
      };
      persist({ ...state, users: [user, ...state.users], currentUserId: user.id });
      toast.push("success", "Account created. Welcome to VentureBridge (demo).");
      return null;
    },
    switchDemo: (email) => {
      const user = state.users.find((u) => u.email === email);
      if (!user) return;
      persist({ ...state, currentUserId: user.id });
      toast.push("success", `Switched to ${user.name}.`);
    },
    updateUser: (id, patch) => {
      persist({ ...state, users: state.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) });
      toast.push("success", "Profile updated (saved locally).");
    },
    saveIdea: (idea, status) => {
      const id = idea.id ?? uid("idea");
      const existing = state.ideas.find((i) => i.id === id);
      const pitcherId = idea.pitcherId ?? currentUser?.id ?? "";
      const next: Idea = {
        id,
        pitcherId,
        title: idea.title ?? "Untitled idea",
        image: idea.image ?? "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        category: idea.category ?? "Technology",
        shortDescription: idea.shortDescription ?? "",
        detailedDescription: idea.detailedDescription ?? "",
        problem: idea.problem ?? "",
        solution: idea.solution ?? "",
        audience: idea.audience ?? "",
        businessModel: idea.businessModel ?? "",
        market: idea.market ?? "",
        requiredInvestment: idea.requiredInvestment ?? 0,
        useOfFunds: idea.useOfFunds ?? "",
        stage: idea.stage ?? "Idea",
        startupStatus: idea.startupStatus ?? "Idea stage",
        collaborationType: idea.collaborationType ?? "Pilot",
        location: idea.location ?? "",
        confidentiality: idea.confidentiality ?? "public",
        status,
        views: existing?.views ?? 0,
        bookmarks: existing?.bookmarks ?? [],
        interestedInvestors: existing?.interestedInvestors ?? [],
        interestedBusinesses: existing?.interestedBusinesses ?? [],
        createdAt: existing?.createdAt ?? new Date().toISOString().slice(0, 10),
        popularity: existing?.popularity ?? 10,
      };
      const ideas = existing ? state.ideas.map((i) => (i.id === id ? next : i)) : [next, ...state.ideas];
      persist({ ...state, ideas });
      toast.push("success", status === "draft" ? "Draft saved." : status === "pending" ? "Idea submitted for review." : "Idea saved.");
      return id;
    },
    deleteIdea: (id) => {
      persist({ ...state, ideas: state.ideas.filter((i) => i.id !== id) });
      toast.push("success", "Idea removed from this demo.");
    },
    saveRequirement: (req) => {
      const id = req.id ?? uid("req");
      const existing = state.requirements.find((r) => r.id === id);
      const next: Requirement = {
        id,
        businessId: req.businessId ?? currentUser?.id ?? "",
        title: req.title ?? "Untitled requirement",
        industry: req.industry ?? "Technology",
        description: req.description ?? "",
        innovationType: req.innovationType ?? "",
        ideaCategory: req.ideaCategory ?? "Technology",
        objective: req.objective ?? "",
        fundingNeed: req.fundingNeed,
        partnerType: req.partnerType ?? "Pitcher",
        location: req.location ?? "",
        extra: req.extra ?? "",
        status: req.status ?? "open",
        createdAt: existing?.createdAt ?? new Date().toISOString().slice(0, 10),
      };
      const requirements = existing
        ? state.requirements.map((r) => (r.id === id ? next : r))
        : [next, ...state.requirements];
      persist({ ...state, requirements });
      toast.push("success", "Business requirement published (demo).");
      return id;
    },
    toggleBookmark: (ideaId, userId) => {
      persist({
        ...state,
        ideas: state.ideas.map((i) =>
          i.id === ideaId
            ? {
                ...i,
                bookmarks: i.bookmarks.includes(userId) ? i.bookmarks.filter((x) => x !== userId) : [...i.bookmarks, userId],
              }
            : i,
        ),
      });
    },
    expressInterest: (ideaId, userId) => {
      const user = state.users.find((u) => u.id === userId);
      persist({
        ...state,
        ideas: state.ideas.map((i) => {
          if (i.id !== ideaId) return i;
          if (user?.role === "investor" && !i.interestedInvestors.includes(userId)) {
            return { ...i, interestedInvestors: [...i.interestedInvestors, userId], status: i.status === "published" ? "interested" : i.status };
          }
          if (user?.role === "business" && !i.interestedBusinesses.includes(userId)) {
            return { ...i, interestedBusinesses: [...i.interestedBusinesses, userId], status: i.status === "published" ? "interested" : i.status };
          }
          return i;
        }),
        notifications: [
          notify(
            state.ideas.find((i) => i.id === ideaId)?.pitcherId ?? "",
            "New interest",
            `${user?.name} expressed interest in your idea.`,
            "interest",
          ),
          ...state.notifications,
        ],
      });
      toast.push("success", "Interest recorded. This is a simulated action.");
    },
    requestConnection: (toId, ideaId) => {
      if (!currentUser) return;
      const exists = state.connections.some(
        (c) =>
          ((c.fromId === currentUser.id && c.toId === toId) || (c.fromId === toId && c.toId === currentUser.id)) &&
          c.status !== "rejected",
      );
      if (exists) {
        toast.push("info", "A connection already exists.");
        return;
      }
      const cn: Connection = {
        id: uid("cn"),
        fromId: currentUser.id,
        toId,
        ideaId,
        status: "pending",
        createdAt: new Date().toISOString().slice(0, 10),
      };
      persist({
        ...state,
        connections: [cn, ...state.connections],
        notifications: [notify(toId, "Connection request", `${currentUser.name} sent a connection request.`, "connection"), ...state.notifications],
      });
      toast.push("success", "Connection request sent (demo).");
    },
    respondConnection: (id, status) => {
      persist({
        ...state,
        connections: state.connections.map((c) => (c.id === id ? { ...c, status } : c)),
      });
      toast.push("success", status === "accepted" ? "Connection accepted." : "Request declined.");
    },
    sendMessage: (conversationId, text) => {
      if (!currentUser) return;
      persist({
        ...state,
        messages: [
          ...state.messages,
          { id: uid("msg"), conversationId, senderId: currentUser.id, text, createdAt: new Date().toISOString() },
        ],
        conversations: state.conversations.map((c) => {
          if (c.id !== conversationId) return c;
          const unread = { ...c.unread };
          c.participantIds.forEach((pid) => {
            if (pid !== currentUser.id) unread[pid] = (unread[pid] ?? 0) + 1;
          });
          return { ...c, unread };
        }),
      });
    },
    startConversation: (participantIds, title, ideaId, isGroup) => {
      const existing = state.conversations.find(
        (c) =>
          c.participantIds.length === participantIds.length &&
          participantIds.every((p) => c.participantIds.includes(p)),
      );
      if (existing) return existing.id;
      const id = uid("c");
      persist({
        ...state,
        conversations: [{ id, title, participantIds, ideaId, isGroup: Boolean(isGroup), unread: {} }, ...state.conversations],
      });
      toast.push("success", "Discussion opened (messages stay on this device).");
      return id;
    },
    markConversationRead: (id) => {
      if (!currentUser) return;
      persist({
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === id ? { ...c, unread: { ...c.unread, [currentUser.id]: 0 } } : c,
        ),
      });
    },
    markNotification: (id, read) => {
      persist({ ...state, notifications: state.notifications.map((n) => (n.id === id ? { ...n, read } : n)) });
    },
    markAllNotifications: () => {
      if (!currentUser) return;
      persist({
        ...state,
        notifications: state.notifications.map((n) => (n.userId === currentUser.id ? { ...n, read: true } : n)),
      });
    },
    selectPlan: (plan) => {
      if (!currentUser) return;
      persist({
        ...state,
        users: state.users.map((u) =>
          u.id === currentUser.id
            ? { ...u, plan, planExpires: plan === "free" ? undefined : "2027-11-26" }
            : u,
        ),
        billing: [
          {
            id: uid("bill"),
            userId: currentUser.id,
            plan,
            amount: plan === "premium-yearly" ? 14999 : plan === "premium-monthly" ? 1499 : 0,
            date: new Date().toISOString().slice(0, 10),
            status: "paid",
          },
          ...state.billing,
        ],
      });
      toast.push("success", "Plan updated in this demo. No payment was taken.");
    },
    cancelPlan: () => {
      if (!currentUser) return;
      persist({
        ...state,
        users: state.users.map((u) => (u.id === currentUser.id ? { ...u, plan: "free", planExpires: undefined } : u)),
      });
      toast.push("info", "Subscription cancelled (simulated).");
    },
    adminSetUserStatus: (id, status) => {
      persist({ ...state, users: state.users.map((u) => (u.id === id ? { ...u, status } : u)) });
      toast.push("success", `User marked ${status}.`);
    },
    adminVerify: (id, level) => {
      persist({
        ...state,
        users: state.users.map((u) =>
          u.id === id ? { ...u, verified: u.verified.includes(level) ? u.verified : [...u.verified, level] } : u,
        ),
      });
      toast.push("success", "Verification badge added (demo).");
    },
    adminIdeaStatus: (id, status) => {
      persist({ ...state, ideas: state.ideas.map((i) => (i.id === id ? { ...i, status } : i)) });
      toast.push("success", `Idea marked ${status}.`);
    },
    adminCategory: (id, name, description) => {
      const existing = state.categories.find((c) => c.id === id);
      const categories = existing
        ? state.categories.map((c) => (c.id === id ? { ...c, name, description } : c))
        : [...state.categories, { id: id || uid("cat"), name, description }];
      persist({ ...state, categories });
      toast.push("success", "Category saved.");
    },
    resolveReport: (id) => {
      persist({ ...state, reports: state.reports.map((r) => (r.id === id ? { ...r, status: "resolved" } : r)) });
      toast.push("success", "Report resolved.");
    },
    resetDemo: () => {
      const fresh = createInitialState();
      persist(fresh);
      toast.push("info", "Demo data reset.");
    },
  };

  if (!hydrated) {
    return <div className="grid min-h-screen place-items-center text-sm text-muted">Loading VentureBridge…</div>;
  }

  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("store");
  return ctx;
}

export { DEMO_PASSWORDS };
