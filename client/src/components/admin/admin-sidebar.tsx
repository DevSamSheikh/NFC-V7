import { 
  Home, 
  Users, 
  CreditCard, 
  Package, 
  FileText, 
  BarChart3, 
  Settings, 
  ShoppingCart, 
  Lock, 
  LogOut,
  Menu,
  ChevronRight,
  Percent
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";

interface AdminSidebarProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  currentPage?: string;
}

export default function AdminSidebar({ isOpen, onOpenChange, currentPage }: AdminSidebarProps) {
  const quickActions = [
    {
      label: "Open POS System",
      icon: ShoppingCart,
      href: "/pos",
      description: "Launch Point of Sale"
    },
    {
      label: "View Analytics",
      icon: BarChart3,
      href: "/analytics",
      description: "Business insights & reports"
    }
  ];

  const navigationItems = [
    {
      label: "Dashboard Overview",
      icon: Home,
      href: "/admin",
      isActive: currentPage === "dashboard"
    },
    {
      label: "Members Management",
      icon: Users,
      href: "/members-management",
      isActive: currentPage === "members"
    },
    {
      label: "Cards Management",
      icon: CreditCard,
      href: "/cards-management",
      isActive: currentPage === "cards"
    },
    {
      label: "Inventory Management",
      icon: Package,
      href: "/inventory-management",
      isActive: currentPage === "inventory"
    },
    {
      label: "Deals Management", 
      icon: Percent,
      href: "/deals-management",
      isActive: currentPage === "deals"
    },
    {
      label: "Sales History",
      icon: FileText,
      href: "/sales-history",
      isActive: currentPage === "sales"
    },
    {
      label: "Analytics & Reports",
      icon: BarChart3,
      href: "/analytics-dashboard",
      isActive: currentPage === "analytics"
    },
    {
      label: "System Settings",
      icon: Settings,
      href: "/settings-management",
      isActive: currentPage === "settings"
    }
  ];

  const systemActions = [
    {
      label: "Lock Screen",
      icon: Lock,
      action: () => {
        console.log("Lock screen");
        onOpenChange(false);
      },
      variant: "secondary" as const
    },
    {
      label: "Logout",
      icon: LogOut,
      action: () => {
        window.location.reload();
        onOpenChange(false);
      },
      variant: "destructive" as const
    }
  ];

  return (
    <>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="hover:bg-gray-100 rounded-full transition-colors"
        >
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>

      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent side="left" className="w-80 p-0 border-0 flex flex-col">
          {/* Header */}
          <SheetHeader className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white border-b border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="text-white w-5 h-5" />
              </div>
              <div>
                <SheetTitle className="text-white text-xl font-semibold">RestoCash</SheetTitle>
                <p className="text-slate-300 text-sm">Admin Dashboard</p>
              </div>
            </div>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 bg-white overflow-y-auto">
            {/* Quick Actions */}
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Actions</h3>
              <div className="space-y-1">
                {quickActions.map((action, index) => {
                  const IconComponent = action.icon;
                  return (
                    <Link key={index} href={action.href}>
                      <div
                        onClick={() => onOpenChange(false)}
                        className="group flex items-center justify-between p-3 rounded-lg hover:bg-blue-50 transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <IconComponent className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm group-hover:text-blue-700">{action.label}</p>
                            <p className="text-xs text-gray-500">{action.description}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Navigation</h3>
              <div className="space-y-1">
                {navigationItems.map((item, index) => {
                  const IconComponent = item.icon;

                  return (
                    <Link key={index} href={item.href}>
                      <div
                        onClick={() => onOpenChange(false)}
                        className={`group flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer ${
                          item.isActive 
                            ? 'bg-blue-50 border-l-4 border-blue-600' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            item.isActive
                              ? 'bg-blue-100'
                              : 'bg-gray-100 group-hover:bg-blue-100'
                          }`}>
                            <IconComponent className={`w-4 h-4 transition-colors ${
                              item.isActive 
                                ? 'text-blue-600' 
                                : 'text-gray-600 group-hover:text-blue-600'
                            }`} />
                          </div>
                          <span className={`font-medium text-sm transition-colors ${
                            item.isActive 
                              ? 'text-blue-700' 
                              : 'text-gray-700 group-hover:text-blue-700'
                          }`}>
                            {item.label}
                          </span>
                        </div>
                        {item.isActive && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* System Actions */}
            <div className="p-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">System</h3>
              <div className="space-y-1">
                {systemActions.map((item, index) => {
                  const IconComponent = item.icon;

                  return (
                    <button
                      key={index}
                      onClick={item.action}
                      className={`group w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                        item.variant === 'destructive' 
                          ? 'hover:bg-red-50' 
                          : 'hover:bg-orange-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                          item.variant === 'destructive'
                            ? 'bg-red-100 group-hover:bg-red-200'
                            : 'bg-orange-100 group-hover:bg-orange-200'
                        }`}>
                          <IconComponent className={`w-4 h-4 transition-colors ${
                            item.variant === 'destructive'
                              ? 'text-red-600'
                              : 'text-orange-600'
                          }`} />
                        </div>
                        <span className={`font-medium text-sm transition-colors ${
                          item.variant === 'destructive' 
                            ? 'text-gray-700 group-hover:text-red-700' 
                            : 'text-gray-700 group-hover:text-orange-700'
                        }`}>
                          {item.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                  <BarChart3 className="text-white w-3 h-3" />
                </div>
                <span className="text-sm font-medium text-gray-700">RestoCash Admin</span>
              </div>
              <p className="text-xs text-gray-500">Version 2.0.0 • © 2024</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}