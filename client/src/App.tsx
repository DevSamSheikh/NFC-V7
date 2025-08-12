import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import POSPage from "@/pages/pos";
import MemberProfile from "@/pages/member-profile";
import UserProfile from "@/pages/user-profile";
import AdminDashboard from "@/pages/admin-dashboard";
import AnalyticsDashboard from "@/pages/analytics-dashboard";
import MembersManagement from "@/pages/members-management";
import CardsManagement from "@/pages/cards-management";
import RecordsManagement from "@/pages/records-management";
import SettingsManagement from "@/pages/settings-management";
import SalesHistory from "@/pages/sales-history";
import InventoryManagement from "./pages/inventory-management";
import DealsManagement from "./pages/deals-management";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={POSPage} />
      <Route path="/pos" component={POSPage} />
      <Route path="/member-profile/:encryptedUrl" component={MemberProfile} />
      <Route path="/user-profile/:cardNumber" component={UserProfile} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/analytics-dashboard" component={AnalyticsDashboard} />
      <Route path="/analytics" component={AnalyticsDashboard} />
      <Route path="/members-management" component={MembersManagement} />
      <Route path="/members" component={MembersManagement} />
      <Route path="/cards-management" component={CardsManagement} />
      <Route path="/records" component={RecordsManagement} />
      <Route path="/records-management" component={RecordsManagement} />
      <Route path="/settings-management" component={SettingsManagement} />
      <Route path="/settings" component={SettingsManagement} />
      <Route path="/sales-history" component={SalesHistory} />
      <Route path="/inventory-management" component={InventoryManagement} />
      <Route path="/inventory" component={InventoryManagement} />
      <Route path="/deals-management" component={DealsManagement} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}