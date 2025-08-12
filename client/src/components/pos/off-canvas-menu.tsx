import { 
  Home, 
  Users, 
  CreditCard, 
  Package, 
  BarChart3, 
  Settings, 
  Lock, 
  LogOut,
  Menu,
  X,
  FileText,
  History,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";

interface OffCanvasMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onLockScreen: () => void;
  onLogout: () => void;
}

export default function OffCanvasMenu({ isOpen, onClose, onLockScreen, onLogout }: OffCanvasMenuProps) {
  const quickActions = [
    {
      label: "Admin Dashboard",
      icon: Home,
      href: "/admin",
      description: "System overview & controls"
    },
    {
      label: "View Analytics",
      icon: BarChart3,
      href: "/analytics-dashboard",
      description: "Sales reports & insights"
    }
  ];

  const managementItems = [
    {
      label: "Members Management",
      icon: Users,
      href: "/members-management"
    },
    {
      label: "Cards Management", 
      icon: CreditCard,
      href: "/cards-management"
    },
    {
      label: "Inventory Management",
      icon: Package,
      href: "/inventory-management"
    },
    {
      label: "Sales History",
      icon: History,
      href: "/sales-history"
    },
    {
      label: "Reports & Analytics",
      icon: BarChart3,
      href: "/analytics-dashboard"
    },
    {
      label: "System Settings",
      icon: Settings,
      href: "/settings-management"
    }
  ];

  const systemActions = [
    {
      label: "Lock Screen",
      icon: Lock,
      action: () => {
        onLockScreen();
        onClose();
      },
      variant: "secondary" as const
    },
    {
      label: "Logout",
      icon: LogOut,
      action: () => {
        onLogout();
        onClose();
      },
      variant: "destructive" as const
    }
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-80 p-0 border-0 flex flex-col">
        {/* Header */}
        <SheetHeader className="p-6 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white border-b border-blue-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-cash-register text-white text-lg"></i>
            </div>
            <div>
              <SheetTitle className="text-white text-xl font-semibold">RestoCash</SheetTitle>
              <p className="text-blue-200 text-sm">Point of Sale System</p>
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
                      onClick={onClose}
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

          {/* Management Tools */}
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Management Tools</h3>
            <div className="space-y-1">
              {managementItems.map((item, index) => {
                const IconComponent = item.icon;

                return (
                  <Link key={index} href={item.href}>
                    <div
                      onClick={onClose}
                      className="group flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                          <IconComponent className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
                        </div>
                        <span className="font-medium text-gray-700 text-sm group-hover:text-blue-700 transition-colors">{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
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
                <i className="fas fa-cash-register text-white text-xs"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">RestoCash POS</span>
            </div>
            <p className="text-xs text-gray-500">Version 2.0.0 • © 2024</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}