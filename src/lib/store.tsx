import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createInitialState } from "../data/seed";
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
import { isSupabaseConfigured, supabase } from "./supabase";
import { useToast } from "./toast";

const KEY = "venturebridge-live-v1";

function loadLocal(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as AppState;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      categories: parsed.categories?.length ? parsed.categories : base.categories,
    };
  } catch {
    return createInitialState();
  }
}

type Store = AppState & {
  currentUser: User | null;
  isSupabaseReady: boolean;
  persist: (next: AppState) => void;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
  register: (data: Partial<User> & { password: string; email: string; name: string; role: Role }) => Promise<string | null>;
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
};

const StoreCtx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => createInitialState());
  const [hydrated, setHydrated] = useState(false);
  const toast = useToast();

  const persist = (next: AppState) => {
    setState(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  useEffect(() => {
    let active = true;

    async function hydrate() {
      const local = loadLocal();
      if (!isSupabaseConfigured || !supabase) {
        if (active) {
          setState(local);
          setHydrated(true);
        }
        return;
      }

      try {
        const [{ data: sessionData }, { data: profiles }, { data: ideas }, { data: requirements }, { data: categories }] =
          await Promise.all([
            supabase.auth.getSession(),
            supabase.from("profiles").select("*"),
            supabase.from("ideas").select("*").order("created_at", { ascending: false }),
            supabase.from("requirements").select("*").order("created_at", { ascending: false }),
            supabase.from("categories").select("*"),
          ]);

        if (!active) return;

        const mappedUsers: User[] = (profiles ?? []).map((p: Record<string, unknown>) => ({
          id: String(p.id),
          role: (p.role as Role) ?? "pitcher",
          name: String(p.name ?? ""),
          email: String(p.email ?? ""),
          phone: String(p.phone ?? ""),
          password: "",
          country: "India",
          state: "",
          city: String(p.location ?? "Lucknow, UP"),
          industry: String(p.industry ?? "Technology"),
          avatar:
            String(p.avatar || "") ||
            `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(String(p.name ?? "VB"))}`,
          bio: String(p.bio ?? ""),
          verified: (Array.isArray(p.verified) ? p.verified : ["basic"]) as User["verified"],
          status: (p.status as User["status"]) ?? "active",
          plan: (p.plan as PlanId) ?? "free",
          createdAt: String(p.created_at ?? new Date().toISOString()).slice(0, 10),
          companyName: p.company_name ? String(p.company_name) : undefined,
          companyLogo: p.company_logo ? String(p.company_logo) : undefined,
          website: p.website ? String(p.website) : undefined,
        }));

        const mappedIdeas: Idea[] = (ideas ?? []).map((i: Record<string, unknown>) => ({
          id: String(i.id),
          pitcherId: String(i.pitcher_id ?? ""),
          title: String(i.title ?? ""),
          image:
            String(i.image_url || "") ||
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
          category: String(i.industry ?? "Technology"),
          shortDescription: String(i.summary ?? ""),
          detailedDescription: String(i.detailed_description ?? ""),
          problem: String(i.problem ?? ""),
          solution: String(i.solution ?? ""),
          audience: "",
          businessModel: "",
          market: "",
          requiredInvestment: Number(i.funding_required ?? 0),
          useOfFunds: String(i.use_of_funds ?? ""),
          stage: (i.stage as Idea["stage"]) ?? "Idea",
          startupStatus: (i.startup_status as Idea["startupStatus"]) ?? "Idea stage",
          collaborationType: "Pilot",
          location: String(i.location ?? "India"),
          confidentiality: "public",
          status: (i.status as Idea["status"]) ?? "published",
          views: 0,
          bookmarks: (Array.isArray(i.bookmarks) ? i.bookmarks : []) as string[],
          interestedInvestors: (Array.isArray(i.interested_investors) ? i.interested_investors : []) as string[],
          interestedBusinesses: (Array.isArray(i.interested_businesses) ? i.interested_businesses : []) as string[],
          createdAt: String(i.created_at ?? new Date().toISOString()).slice(0, 10),
          popularity: 10,
        }));

        const mappedReqs: Requirement[] = (requirements ?? []).map((r: Record<string, unknown>) => ({
          id: String(r.id),
          businessId: String(r.business_id ?? ""),
          title: String(r.title ?? ""),
          industry: String(r.industry ?? "Technology"),
          description: String(r.description ?? ""),
          innovationType: "",
          ideaCategory: String(r.industry ?? "Technology"),
          objective: "",
          fundingNeed: String(r.budget ?? ""),
          partnerType: "Pitcher",
          location: String(r.location ?? "India"),
          extra: String(r.extra ?? ""),
          status: (r.status as Requirement["status"]) ?? "open",
          createdAt: String(r.created_at ?? new Date().toISOString()).slice(0, 10),
        }));

        setState({
          ...local,
          users: mappedUsers.length ? mappedUsers : local.users,
          ideas: mappedIdeas.length ? mappedIdeas : local.ideas,
          requirements: mappedReqs.length ? mappedReqs : local.requirements,
          categories: categories?.length
            ? categories.map((c: Record<string, unknown>) => ({
                id: String(c.id),
                name: String(c.name),
                description: String(c.description ?? ""),
              }))
            : local.categories,
          currentUserId: sessionData.session?.user?.id ?? local.currentUserId,
        });
      } catch {
        if (active) setState(local);
      } finally {
        if (active) setHydrated(true);
      }
    }

    hydrate();
    return () => {
      active = false;
    };
  }, []);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId],
  );

  const notify = (userId: string, title: string, body: string, type: AppState["notifications"][number]["type"]) => ({
    id: uid("n"),
    userId,
    title,
    body,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  });

  const api: Store = {
    ...state,
    currentUser,
    isSupabaseReady: isSupabaseConfigured,
    persist,
    login: async (email, password) => {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) return error.message;
        const authUser = data.user;
        if (authUser) {
          const exists = state.users.some((u) => u.id === authUser.id);
          if (!exists) {
            const { data: profile } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", authUser.id)
              .maybeSingle();
            const nextUser: User = {
              id: authUser.id,
              role: (profile?.role as Role) ?? (authUser.user_metadata?.role as Role) ?? "pitcher",
              name: profile?.name ?? authUser.user_metadata?.name ?? authUser.email?.split("@")[0] ?? "Member",
              email: authUser.email ?? email.trim(),
              phone: "",
              password: "",
              country: "India",
              state: "",
              city: profile?.location ?? "Lucknow, UP",
              industry: profile?.industry ?? "Technology",
              avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                profile?.name ?? authUser.email ?? "VB",
              )}`,
              bio: profile?.bio ?? "",
              verified: ["email"],
              status: "active",
              plan: (profile?.plan as PlanId) ?? "free",
              createdAt: new Date().toISOString().slice(0, 10),
            };
            persist({ ...state, users: [nextUser, ...state.users], currentUserId: nextUser.id });
          } else {
            persist({ ...state, currentUserId: authUser.id });
          }
        }
        toast.push("success", "Signed in successfully.");
        return null;
      }

      const user = state.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!user) return "No account found for that email. Please create an account first.";
      if (user.password !== password) return "Incorrect password.";
      if (user.status === "suspended") return "This account has been suspended.";
      persist({ ...state, currentUserId: user.id });
      toast.push("success", `Signed in as ${user.name}.`);
      return null;
    },
    logout: async () => {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut();
      }
      persist({ ...state, currentUserId: null });
      toast.push("info", "Signed out.");
    },
    register: async (data) => {
      if (isSupabaseConfigured && supabase) {
        const { data: signUpData, error } = await supabase.auth.signUp({
          email: data.email.trim(),
          password: data.password,
          options: {
            data: {
              name: data.name,
              role: data.role,
              location: data.city || "Lucknow, UP",
              industry: data.industry || "Technology",
            },
          },
        });
        if (error) return error.message;
        const authUser = signUpData.user;
        if (authUser) {
          const user: User = {
            id: authUser.id,
            role: data.role,
            name: data.name,
            email: data.email.trim(),
            phone: data.phone ?? "",
            password: "",
            country: data.country ?? "India",
            state: data.state ?? "",
            city: data.city ?? "Lucknow, UP",
            industry: data.industry ?? "Technology",
            avatar: data.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
            bio: data.bio ?? "",
            verified: ["basic"],
            status: "active",
            plan: "free",
            createdAt: new Date().toISOString().slice(0, 10),
            companyName: data.companyName,
            collaborationType: data.collaborationType,
          };
          persist({
            ...state,
            users: [user, ...state.users.filter((u) => u.id !== user.id)],
            currentUserId: signUpData.session ? user.id : null,
          });
        }
        toast.push(
          "success",
          signUpData.session
            ? "Account created! Welcome to VentureBridge."
            : "Account created! Please check your email to verify and sign in.",
        );
        return null;
      }

      if (state.users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        return "Email is already registered.";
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
        bio: data.bio ?? "",
        verified: ["basic"],
        status: "active",
        plan: "free",
        createdAt: new Date().toISOString().slice(0, 10),
        companyName: data.companyName,
        collaborationType: data.collaborationType,
      };
      persist({ ...state, users: [user, ...state.users], currentUserId: user.id });
      toast.push("success", "Account created. Welcome to VentureBridge.");
      return null;
    },
    updateUser: (id, patch) => {
      persist({ ...state, users: state.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) });
      if (isSupabaseConfigured && supabase) {
        void supabase
          .from("profiles")
          .update({
            name: patch.name,
            bio: patch.bio,
            location: patch.city,
            industry: patch.industry,
            company_name: patch.companyName,
            website: patch.website,
          })
          .eq("id", id);
      }
      toast.push("success", "Profile updated.");
    },
    saveIdea: (idea, status) => {
      const id = idea.id ?? uid("idea");
      const existing = state.ideas.find((i) => i.id === id);
      const pitcherId = idea.pitcherId ?? currentUser?.id ?? "";
      const next: Idea = {
        id,
        pitcherId,
        title: idea.title ?? "Untitled idea",
        image:
          idea.image ??
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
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
      if (isSupabaseConfigured && supabase) {
        void supabase.from("ideas").upsert({
          id: next.id,
          pitcher_id: next.pitcherId || null,
          title: next.title,
          summary: next.shortDescription,
          problem: next.problem,
          solution: next.solution,
          detailed_description: next.detailedDescription,
          industry: next.category,
          stage: next.stage,
          startup_status: next.startupStatus,
          funding_required: next.requiredInvestment,
          use_of_funds: next.useOfFunds,
          location: next.location,
          status: next.status === "pending" ? "published" : next.status,
          image_url: next.image,
        });
      }
      toast.push("success", status === "draft" ? "Draft saved." : "Idea saved successfully.");
      return id;
    },
    deleteIdea: (id) => {
      persist({ ...state, ideas: state.ideas.filter((i) => i.id !== id) });
      if (isSupabaseConfigured && supabase) {
        void supabase.from("ideas").delete().eq("id", id);
      }
      toast.push("success", "Idea deleted.");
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
      if (isSupabaseConfigured && supabase) {
        void supabase.from("requirements").upsert({
          id: next.id,
          business_id: next.businessId || null,
          title: next.title,
          description: next.description,
          industry: next.industry,
          budget: next.fundingNeed ?? "",
          location: next.location,
          status: next.status,
          extra: next.extra,
        });
      }
      toast.push("success", "Business requirement published.");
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
            `${user?.name ?? "A member"} expressed interest in your idea.`,
            "interest",
          ),
          ...state.notifications,
        ],
      });
      toast.push("success", "Interest recorded.");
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
      toast.push("success", "Connection request sent.");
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
      toast.push("success", "Discussion opened.");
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
            ? { ...u, plan, planExpires: plan === "free" ? undefined : "2027-12-31" }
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
      toast.push("success", "Plan updated successfully.");
    },
    cancelPlan: () => {
      if (!currentUser) return;
      persist({
        ...state,
        users: state.users.map((u) => (u.id === currentUser.id ? { ...u, plan: "free", planExpires: undefined } : u)),
      });
      toast.push("info", "Subscription cancelled.");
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
      toast.push("success", "Verification badge updated.");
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
