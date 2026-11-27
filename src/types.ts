export type Role = "pitcher" | "investor" | "business" | "admin";

export type IdeaStatus =
  | "draft"
  | "pending"
  | "published"
  | "interested"
  | "discussion"
  | "archived";

export type VerificationLevel =
  | "basic"
  | "email"
  | "phone"
  | "business"
  | "investor";

export type PlanId = "free" | "premium-monthly" | "premium-yearly";

export type ConnectionStatus = "pending" | "accepted" | "rejected";

export interface User {
  id: string;
  role: Role;
  name: string;
  email: string;
  phone: string;
  password: string;
  country: string;
  state: string;
  city: string;
  industry: string;
  avatar: string;
  bio: string;
  verified: VerificationLevel[];
  status: "active" | "suspended";
  plan: PlanId;
  planExpires?: string;
  createdAt: string;
  companyName?: string;
  companyLogo?: string;
  website?: string;
  companySize?: string;
  yearEstablished?: number;
  products?: string;
  investmentRange?: [number, number];
  preferredIndustries?: string[];
  geoPreferences?: string[];
  experience?: string;
  collaborationType?: string;
}

export interface Idea {
  id: string;
  pitcherId: string;
  title: string;
  image: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  problem: string;
  solution: string;
  audience: string;
  businessModel: string;
  market: string;
  requiredInvestment: number;
  useOfFunds: string;
  stage: string;
  startupStatus: string;
  collaborationType: string;
  location: string;
  confidentiality: "public" | "nda";
  status: IdeaStatus;
  views: number;
  bookmarks: string[];
  interestedInvestors: string[];
  interestedBusinesses: string[];
  createdAt: string;
  popularity: number;
}

export interface Requirement {
  id: string;
  businessId: string;
  title: string;
  industry: string;
  description: string;
  innovationType: string;
  ideaCategory: string;
  objective: string;
  fundingNeed?: number;
  partnerType: string;
  location: string;
  extra: string;
  status: "open" | "closed";
  createdAt: string;
}

export interface MatchOpportunity {
  id: string;
  pitcherId: string;
  investorId: string;
  businessId: string;
  ideaId: string;
  score: number;
  reasons: string[];
  createdAt: string;
}

export interface Connection {
  id: string;
  fromId: string;
  toId: string;
  ideaId?: string;
  status: ConnectionStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  title: string;
  participantIds: string[];
  ideaId?: string;
  isGroup: boolean;
  unread: Record<string, number>;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: "interest" | "match" | "view" | "connection" | "collab" | "billing";
  read: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: Role;
  city: string;
  quote: string;
  avatar: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface BillingRecord {
  id: string;
  userId: string;
  plan: PlanId;
  amount: number;
  date: string;
  status: "paid" | "cancelled";
}

export interface Report {
  id: string;
  reporterId: string;
  targetType: "user" | "idea";
  targetId: string;
  reason: string;
  status: "open" | "resolved";
  createdAt: string;
}

export interface AppState {
  users: User[];
  ideas: Idea[];
  requirements: Requirement[];
  matches: MatchOpportunity[];
  connections: Connection[];
  conversations: Conversation[];
  messages: Message[];
  notifications: AppNotification[];
  testimonials: Testimonial[];
  categories: Category[];
  billing: BillingRecord[];
  reports: Report[];
  currentUserId: string | null;
}
