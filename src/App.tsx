import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MemberLayout } from "./layouts/MemberLayout";
import { MemberStudioLayout } from "./layouts/MemberStudioLayout";
import { ManagementLayout } from "./layouts/ManagementLayout";
import { PortalPicker } from "./pages/PortalPicker";
import { MemberHome } from "./pages/member/Home";
import { MemberStudio } from "./pages/member/Studio";
import { MemberRequestStatus } from "./pages/member/RequestStatus";
import { ManagementQueue } from "./pages/management/Queue";
import { ManagementRequestDetail } from "./pages/management/RequestDetail";
import { ManagementOverview } from "./pages/management/Overview";
import { ManagementMemberAssist } from "./pages/management/MemberAssist";
import { ManagementEnquiries } from "./pages/management/Enquiries";
import { ManagementMessages } from "./pages/management/Messages";
import { ManagementMembers } from "./pages/management/Members";
import { ManagementOnboarding } from "./pages/management/Onboarding";
import { ManagementIntroductions } from "./pages/management/Introductions";
import { ManagementArrangements } from "./pages/management/Arrangements";
import { ManagementCalendar } from "./pages/management/Calendar";
import { ManagementVendors } from "./pages/management/Vendors";
import { ManagementPayments } from "./pages/management/Payments";
import { ManagementPaymentHistory } from "./pages/management/PaymentHistory";
import { ManagementSla } from "./pages/management/Sla";
import { ManagementInsights } from "./pages/management/Insights";
import { ManagementSettings } from "./pages/management/Settings";
import { RequestStoreProvider } from "./store/RequestStore";

export default function App() {
  return (
    <RequestStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortalPicker />} />
          <Route path="/member" element={<MemberLayout />}>
            <Route index element={<MemberHome />} />
            <Route path="requests/:id" element={<MemberRequestStatus />} />
          </Route>
          <Route path="/member-studio" element={<MemberStudioLayout />}>
            <Route index element={<MemberStudio />} />
          </Route>
          <Route path="/management" element={<ManagementLayout />}>
            <Route index element={<ManagementQueue />} />
            <Route path="overview" element={<ManagementOverview />} />
            <Route path="member-assist" element={<ManagementMemberAssist />} />
            <Route path="requests/:id" element={<ManagementRequestDetail />} />
            <Route path="enquiries" element={<ManagementEnquiries />} />
            <Route path="messages" element={<ManagementMessages />} />
            <Route path="members" element={<ManagementMembers />} />
            <Route path="onboarding" element={<ManagementOnboarding />} />
            <Route path="introductions" element={<ManagementIntroductions />} />
            <Route path="arrangements" element={<ManagementArrangements />} />
            <Route path="calendar" element={<ManagementCalendar />} />
            <Route path="vendors" element={<ManagementVendors />} />
            <Route path="payments" element={<ManagementPayments />} />
            <Route path="payment-history" element={<ManagementPaymentHistory />} />
            <Route path="sla" element={<ManagementSla />} />
            <Route path="insights" element={<ManagementInsights />} />
            <Route path="settings" element={<ManagementSettings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </RequestStoreProvider>
  );
}
