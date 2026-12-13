import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout } from "./components/layouts/PublicLayout";
import { DashboardLayout } from "./components/layouts/DashboardLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Public pages
import { Home } from "./pages/public/Home";
import { ExploreIdeas, IdeaDetail, InvestorDirectory, BusinessDirectory, PersonProfile } from "./pages/public/Marketplace";
import { About, HowItWorks, PricingPage, Legal } from "./pages/public/StaticPages";
import { DocumentsPage } from "./pages/public/DocumentsPage";

// Auth pages
import { Login, Register, PostLogin } from "./pages/auth/Auth";

// Pitcher pages
import { PitcherOverview, IdeaForm, MyIdeas, ProfileEditor } from "./pages/app/PitcherPages";

// Investor pages
import { InvestorOverview, SavedIdeas, Preferences } from "./pages/app/InvestorPages";

// Business pages
import { BusinessOverview, BusinessRequirements, CollaborationRequests } from "./pages/app/BusinessPages";

// Super Admin pages
import {
  AdminOverview,
  AdminUsers,
  AdminIdeas,
  AdminRequirements,
  AdminCategories,
  AdminReports,
} from "./pages/app/AdminPages";

// Shared dashboard pages
import {
  MessagesPage,
  NotificationsPage,
  ConnectionsPage,
  MatchesPage,
  SubscriptionPage,
  SettingsPage,
  VerificationPage,
  DirectoryExplore,
} from "./pages/app/Shared";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ─── Public ─── */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="explore-ideas" element={<ExploreIdeas />} />
          <Route path="explore-ideas/:id" element={<IdeaDetail />} />
          <Route path="ideas/:id" element={<IdeaDetail />} />
          <Route path="investors" element={<InvestorDirectory />} />
          <Route path="investors/:id" element={<PersonProfile role="investor" />} />
          <Route path="businesses" element={<BusinessDirectory />} />
          <Route path="businesses/:id" element={<PersonProfile role="business" />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<About />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="privacy" element={<Legal kind="privacy" />} />
          <Route path="terms" element={<Legal kind="terms" />} />
          <Route path="help" element={<Legal kind="help" />} />
          <Route path="contact" element={<Legal kind="contact" />} />
        </Route>

        {/* ─── Auth ─── */}
        <Route element={<PublicLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="post-login" element={<PostLogin />} />
        </Route>

        {/* ─── 1. Pitcher Dashboard ─── */}
        <Route element={<ProtectedRoute roles={["pitcher"]} />}>
          <Route element={<DashboardLayout role="pitcher" />}>
            <Route path="app/pitcher" element={<Navigate to="overview" replace />} />
            <Route path="app/pitcher/overview" element={<PitcherOverview />} />
            <Route path="app/pitcher/profile" element={<ProfileEditor kind="pitcher" />} />
            <Route path="app/pitcher/ideas/new" element={<IdeaForm />} />
            <Route path="app/pitcher/ideas/:id/edit" element={<IdeaForm />} />
            <Route path="app/pitcher/ideas" element={<MyIdeas />} />
            <Route path="app/pitcher/investors" element={<DirectoryExplore kind="investors" />} />
            <Route path="app/pitcher/businesses" element={<DirectoryExplore kind="businesses" />} />
            <Route path="app/pitcher/matches" element={<MatchesPage />} />
            <Route path="app/pitcher/connections" element={<ConnectionsPage />} />
            <Route path="app/pitcher/messages" element={<MessagesPage />} />
            <Route path="app/pitcher/notifications" element={<NotificationsPage />} />
            <Route path="app/pitcher/verification" element={<VerificationPage />} />
            <Route path="app/pitcher/subscription" element={<SubscriptionPage />} />
            <Route path="app/pitcher/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* ─── 2. Investor Dashboard ─── */}
        <Route element={<ProtectedRoute roles={["investor"]} />}>
          <Route element={<DashboardLayout role="investor" />}>
            <Route path="app/investor" element={<Navigate to="overview" replace />} />
            <Route path="app/investor/overview" element={<InvestorOverview />} />
            <Route path="app/investor/profile" element={<ProfileEditor kind="investor" />} />
            <Route path="app/investor/ideas" element={<DirectoryExplore kind="ideas" />} />
            <Route path="app/investor/businesses" element={<DirectoryExplore kind="businesses" />} />
            <Route path="app/investor/saved" element={<SavedIdeas mode="saved" />} />
            <Route path="app/investor/interested" element={<SavedIdeas mode="interested" />} />
            <Route path="app/investor/matches" element={<MatchesPage />} />
            <Route path="app/investor/connections" element={<ConnectionsPage />} />
            <Route path="app/investor/messages" element={<MessagesPage />} />
            <Route path="app/investor/notifications" element={<NotificationsPage />} />
            <Route path="app/investor/preferences" element={<Preferences />} />
            <Route path="app/investor/verification" element={<VerificationPage />} />
            <Route path="app/investor/subscription" element={<SubscriptionPage />} />
            <Route path="app/investor/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* ─── 3. Business Owner Dashboard ─── */}
        <Route element={<ProtectedRoute roles={["business"]} />}>
          <Route element={<DashboardLayout role="business" />}>
            <Route path="app/business" element={<Navigate to="overview" replace />} />
            <Route path="app/business/overview" element={<BusinessOverview />} />
            <Route path="app/business/profile" element={<ProfileEditor kind="business" />} />
            <Route path="app/business/requirements" element={<BusinessRequirements />} />
            <Route path="app/business/ideas" element={<DirectoryExplore kind="ideas" />} />
            <Route path="app/business/investors" element={<DirectoryExplore kind="investors" />} />
            <Route path="app/business/matches" element={<MatchesPage />} />
            <Route path="app/business/connections" element={<ConnectionsPage />} />
            <Route path="app/business/messages" element={<MessagesPage />} />
            <Route path="app/business/collaborations" element={<CollaborationRequests />} />
            <Route path="app/business/notifications" element={<NotificationsPage />} />
            <Route path="app/business/verification" element={<VerificationPage />} />
            <Route path="app/business/subscription" element={<SubscriptionPage />} />
            <Route path="app/business/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* ─── 4. Super Admin Dashboard ─── */}
        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route element={<DashboardLayout role="admin" />}>
            <Route path="admin" element={<Navigate to="overview" replace />} />
            <Route path="admin/overview" element={<AdminOverview />} />
            <Route path="admin/users" element={<AdminUsers />} />
            <Route path="admin/ideas" element={<AdminIdeas />} />
            <Route path="admin/requirements" element={<AdminRequirements />} />
            <Route path="admin/categories" element={<AdminCategories />} />
            <Route path="admin/reports" element={<AdminReports />} />
            <Route path="admin/messages" element={<MessagesPage />} />
            <Route path="admin/notifications" element={<NotificationsPage />} />
            <Route path="admin/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
