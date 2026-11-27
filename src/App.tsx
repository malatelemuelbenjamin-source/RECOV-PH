import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout, AppLayout, OfflineBanner, PublicLayout } from './components/Layout';
import {
  AboutPage, AnnouncementDetailPage, AnnouncementsPage, CategoriesPage, CommunityPage, ContactPage,
  ClothingHelpPage, DocumentHelpPage, ElectronicsHelpPage, EquipmentHelpPage, ExplorerPage, FinancialHelpPage, SportsHobbyHelpPage, MissingPersonHelpPage, PetHelpPage, SchoolHelpPage, TransportHelpPage, ValuablesHelpPage, VehicleHelpPage, HelpArticlePage, HelpPage, HomePage, LegalPage, LostFoundPage, OrganizationDetailPage,
  OrganizationsPage, PublicCasePage, ResourceDetailPage, ResourcesPage, SafetyCenterPage, SearchResultsPage,
  VolunteersPage,
} from './pages/Public';
import {
  ForgotPasswordPage, LoginPage, RegisterPage, ResetPasswordPage, VerifyEmailPage,
} from './pages/Auth';
import { DonationDetailPage, DonationsPage } from './pages/Donations';
import {
  ActivityPage, DashboardPage, NotificationsPage, PrivacyPage, ProfilePage, SettingsPage,
} from './pages/AppPages';
import { EditReportPage, NewReportPage, ReportDetailPage, ReportsPage } from './pages/ReportsPages';
import {
  AssistancePage, ConversationPage, MessagesPage, OrganizationPage, SafetyPage, SupportPage, TicketPage,
  VerificationPage, VolunteerPage,
} from './pages/MiscPages';
import {
  AdminAbusePage, AdminAnnouncementsPage, AdminAppealsPage, AdminAssistancePage, AdminAuditPage,
  AdminCategoriesPage, AdminEvidencePage, AdminGeographyPage, AdminHelpPage, AdminIntegrationsPage,
  AdminMatchesPage, AdminModerationPage, AdminOrganizationsPage, AdminOverviewPage, AdminPrivacyPage,
  AdminResourcesPage, AdminRolesPage, AdminSettingsPage, AdminSupportPage, AdminUserDetailPage,
  AdminUsersPage, AdminVerificationsPage, AdminVolunteersPage,
} from './pages/Admin';
import { AdminDisputesPage, AdminDonationsPage } from './pages/AdminExtra';
import {
  AdminClaimsPage, AdminItemCatalogPage, AdminMissingPersonsPage, InstitutionReportsPage, MissingPersonCasePage, MyClaimsPage, SavedSearchesPage,
} from './pages/PhaseTwoPages';
import { RecoveryDomainPage, RecoveryDomainsPage } from './pages/RecoveryDomainPages';
import {
  Phase3AdminPage, Phase3CommunitiesPage, Phase3CommunityDetailPage, Phase3CreatePage, Phase3ExperiencePage,
  Phase3HubPage, Phase3MinePage, Phase3ModulePage, Phase3RecordPage,
} from './pages/Phase3Pages';
import { Phase3MapPage } from './pages/Phase3ExtraPages';
import { ContributionsPage, RecoveryWorkspacePage } from './pages/RecoveryWorkspacePage';
import { ForbiddenPage, NotFoundPage, ServerErrorPage } from './pages/Errors';

export default function App() {
  return (
    <>
    <OfflineBanner />
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="legal/:type" element={<LegalPage />} />
        <Route path="lost-and-found" element={<LostFoundPage />} />
        <Route path="document-help" element={<DocumentHelpPage />} />
        <Route path="electronics-help" element={<ElectronicsHelpPage />} />
        <Route path="valuables-help" element={<ValuablesHelpPage />} />
        <Route path="school-help" element={<SchoolHelpPage />} />
        <Route path="transport-help" element={<TransportHelpPage />} />
        <Route path="pet-help" element={<PetHelpPage />} />
        <Route path="missing-help" element={<MissingPersonHelpPage />} />
        <Route path="vehicle-help" element={<VehicleHelpPage />} />
        <Route path="financial-help" element={<FinancialHelpPage />} />
        <Route path="equipment-help" element={<EquipmentHelpPage />} />
        <Route path="clothing-help" element={<ClothingHelpPage />} />
        <Route path="sports-hobby-help" element={<SportsHobbyHelpPage />} />
        <Route path="recovery-domains" element={<RecoveryDomainsPage />} />
        <Route path="recovery-domains/:slug" element={<RecoveryDomainPage />} />
        <Route path="reports" element={<Navigate to="/lost-and-found" replace />} />
        <Route path="reports/:reference" element={<PublicCasePage />} />
        <Route path="donations" element={<DonationsPage />} />
        <Route path="donations/:slug" element={<DonationDetailPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="explorer" element={<ExplorerPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="resources/:slug" element={<ResourceDetailPage />} />
        <Route path="organizations" element={<OrganizationsPage />} />
        <Route path="organizations/:slug" element={<OrganizationDetailPage />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="announcements/:slug" element={<AnnouncementDetailPage />} />
        <Route path="help" element={<HelpPage />} />
        <Route path="help/:slug" element={<HelpArticlePage />} />
        <Route path="safety" element={<SafetyCenterPage />} />
        <Route path="volunteers" element={<VolunteersPage />} />
        <Route path="search" element={<SearchResultsPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="phase3" element={<Phase3HubPage />} />
        <Route path="phase3/communities" element={<Phase3CommunitiesPage />} />
        <Route path="phase3/communities/:level/:code" element={<Phase3CommunityDetailPage />} />
        <Route path="phase3/map-view" element={<Phase3MapPage />} />
        <Route path="phase3/records/:id" element={<Phase3RecordPage />} />
        <Route path="phase3/:moduleKey/new" element={<Phase3CreatePage />} />
        <Route path="phase3/:moduleKey" element={<Phase3ModulePage />} />
      </Route>

      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="verify-email" element={<VerifyEmailPage />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      <Route path="reset-password" element={<ResetPasswordPage />} />

      <Route path="app" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="claims" element={<MyClaimsPage />} />
        <Route path="saved-searches" element={<SavedSearchesPage />} />
        <Route path="institution" element={<InstitutionReportsPage />} />
        <Route path="missing-person/:id" element={<MissingPersonCasePage />} />
        <Route path="reports/new" element={<NewReportPage />} />
        <Route path="reports/:id" element={<ReportDetailPage />} />
        <Route path="reports/:id/edit" element={<EditReportPage />} />
        <Route path="reports/:id/workspace" element={<RecoveryWorkspacePage />} />
        <Route path="contributions" element={<ContributionsPage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="messages/:id" element={<ConversationPage />} />
        <Route path="verification" element={<VerificationPage />} />
        <Route path="safety" element={<SafetyPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="support/:id" element={<TicketPage />} />
        <Route path="volunteer" element={<VolunteerPage />} />
        <Route path="organization" element={<OrganizationPage />} />
        <Route path="assistance" element={<AssistancePage />} />
        <Route path="phase3" element={<Phase3MinePage />} />
        <Route path="experience" element={<Phase3ExperiencePage />} />
      </Route>

      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="reports" element={<AdminModerationPage />} />
        <Route path="claims" element={<AdminClaimsPage />} />
        <Route path="item-catalog" element={<AdminItemCatalogPage />} />
        <Route path="matches" element={<AdminMatchesPage />} />
        <Route path="missing-persons" element={<AdminMissingPersonsPage />} />
        <Route path="evidence" element={<AdminEvidencePage />} />
        <Route path="disputes" element={<AdminDisputesPage />} />
        <Route path="verifications" element={<AdminVerificationsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="users/:id" element={<AdminUserDetailPage />} />
        <Route path="roles" element={<AdminRolesPage />} />
        <Route path="abuse" element={<AdminAbusePage />} />
        <Route path="appeals" element={<AdminAppealsPage />} />
        <Route path="privacy" element={<AdminPrivacyPage />} />
        <Route path="resources" element={<AdminResourcesPage />} />
        <Route path="organizations" element={<AdminOrganizationsPage />} />
        <Route path="volunteers" element={<AdminVolunteersPage />} />
        <Route path="assistance" element={<AdminAssistancePage />} />
        <Route path="donations" element={<AdminDonationsPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
        <Route path="help" element={<AdminHelpPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="geography" element={<AdminGeographyPage />} />
        <Route path="support" element={<AdminSupportPage />} />
        <Route path="audit" element={<AdminAuditPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="integrations" element={<AdminIntegrationsPage />} />
        <Route path="phase3" element={<Phase3AdminPage />} />
      </Route>

      <Route path="403" element={<ForbiddenPage />} />
      <Route path="500" element={<ServerErrorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </>
  );
}
