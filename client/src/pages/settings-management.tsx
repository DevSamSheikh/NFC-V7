
import { useState } from "react";
import { Link } from "wouter";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Save,
  Menu,
  Sun,
  Moon,
  Monitor,
  Bell,
  Shield,
  CreditCard,
  DollarSign,
  Globe,
  Palette,
  Database,
  Mail,
  Smartphone,
  Wifi,
  Home,
  Users,
  Package,
  History,
  FileText,
  BarChart3,
  ChevronRight,
  Lock,
  LogOut
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

export default function SettingsManagement() {
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [darkMode, setDarkMode] = useState("light");
  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [wifiSync, setWifiSync] = useState(false);
  
  const { toast } = useToast();

  const quickActions = [
    {
      label: "Admin Dashboard",
      icon: Home,
      href: "/admin",
      description: "System overview & controls"
    },
    {
      label: "POS System",
      icon: CreditCard,
      href: "/pos",
      description: "Point of Sale interface"
    }
  ];

  const managementItems = [
    {
      label: "Members Management",
      icon: Users,
      href: "/members"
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
      icon: FileText,
      href: "/analytics"
    },
    {
      label: "System Settings",
      icon: Settings,
      href: "/settings"
    }
  ];

  const systemActions = [
    {
      label: "Lock Screen",
      icon: Lock,
      action: () => {
        console.log("Lock screen");
        setIsOffCanvasOpen(false);
      },
      variant: "secondary" as const
    },
    {
      label: "Logout",
      icon: LogOut,
      action: () => {
        window.location.reload();
        setIsOffCanvasOpen(false);
      },
      variant: "destructive" as const
    }
  ];

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  const getDarkModeIcon = () => {
    switch (darkMode) {
      case "dark": return <Moon className="w-4 h-4" />;
      case "light": return <Sun className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Modern Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Sheet open={isOffCanvasOpen} onOpenChange={setIsOffCanvasOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-gray-100 rounded-full">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0 border-0 flex flex-col">
                  {/* Header */}
                  <SheetHeader className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white border-b border-slate-700">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <BarChart3 className="text-white w-5 h-5" />
                      </div>
                      <div>
                        <SheetTitle className="text-white text-xl font-semibold">RestoCash</SheetTitle>
                        <p className="text-slate-300 text-sm">Settings Management</p>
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
                                onClick={() => setIsOffCanvasOpen(false)}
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
                          const isActive = item.href === "/settings-management";
                          
                          return (
                            <Link key={index} href={item.href}>
                              <div
                                onClick={() => setIsOffCanvasOpen(false)}
                                className={`group flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer ${
                                  isActive 
                                    ? 'bg-blue-50 border-l-4 border-blue-600' 
                                    : 'hover:bg-gray-50'
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                    isActive
                                      ? 'bg-blue-100'
                                      : 'bg-gray-100 group-hover:bg-blue-100'
                                  }`}>
                                    <IconComponent className={`w-4 h-4 transition-colors ${
                                      isActive 
                                        ? 'text-blue-600' 
                                        : 'text-gray-600 group-hover:text-blue-600'
                                    }`} />
                                  </div>
                                  <span className={`font-medium text-sm transition-colors ${
                                    isActive 
                                      ? 'text-blue-700' 
                                      : 'text-gray-700 group-hover:text-blue-700'
                                  }`}>
                                    {item.label}
                                  </span>
                                </div>
                                {isActive && (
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
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Settings Management</h1>
                  <p className="text-sm text-gray-500">Configure system preferences and options</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button onClick={handleSaveSettings} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Appearance Settings */}
          <Card className="shadow-lg border-0 transform hover:scale-[1.02] transition-transform duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Palette className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Appearance</CardTitle>
                  <CardDescription>Customize the look and feel</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-medium">Theme Mode</Label>
                <Select value={darkMode} onValueChange={setDarkMode}>
                  <SelectTrigger className="w-full">
                    {getDarkModeIcon()}
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">
                      <div className="flex items-center space-x-2">
                        <Sun className="w-4 h-4" />
                        <span>Light Mode</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="dark">
                      <div className="flex items-center space-x-2">
                        <Moon className="w-4 h-4" />
                        <span>Dark Mode</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="system">
                      <div className="flex items-center space-x-2">
                        <Monitor className="w-4 h-4" />
                        <span>System Default</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger>
                    <Globe className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Compact Mode</p>
                  <p className="text-xs text-gray-500">Reduce spacing for smaller screens</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="shadow-lg border-0 transform hover:scale-[1.02] transition-transform duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Notifications</CardTitle>
                  <CardDescription>Manage alert preferences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Push Notifications</p>
                  <p className="text-xs text-gray-500">Get notified about important events</p>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="font-medium text-sm">Email Notifications</p>
                    <p className="text-xs text-gray-500">Receive updates via email</p>
                  </div>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Smartphone className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="font-medium text-sm">SMS Alerts</p>
                    <p className="text-xs text-gray-500">Critical alerts via SMS</p>
                  </div>
                </div>
                <Switch checked={smsNotifications} onCheckedChange={setSmsNotifications} />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Notification Sound</Label>
                <Select defaultValue="default">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="chime">Chime</SelectItem>
                    <SelectItem value="ping">Ping</SelectItem>
                    <SelectItem value="none">Silent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="shadow-lg border-0 transform hover:scale-[1.02] transition-transform duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Security</CardTitle>
                  <CardDescription>Manage security preferences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Auto Logout</p>
                  <p className="text-xs text-gray-500">Log out after inactivity</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Session Timeout</Label>
                <Select defaultValue="30">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Two-Factor Auth</p>
                  <p className="text-xs text-gray-500">Extra security layer</p>
                </div>
                <Badge variant="outline" className="text-green-600 border-green-200">
                  Enabled
                </Badge>
              </div>

              <Button variant="outline" className="w-full">
                <Shield className="w-4 h-4 mr-2" />
                Change Password
              </Button>
            </CardContent>
          </Card>

          {/* Payment Settings */}
          <Card className="shadow-lg border-0 transform hover:scale-[1.02] transition-transform duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Payment</CardTitle>
                  <CardDescription>Configure payment options</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-medium">Default Payment Method</Label>
                <Select defaultValue="card">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="card">Card Balance</SelectItem>
                    <SelectItem value="payroll">Payroll Deduction</SelectItem>
                    <SelectItem value="cash">Cash</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Tax Rate (%)</Label>
                <Input type="number" placeholder="8.25" step="0.01" />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Auto Apply Tax</p>
                  <p className="text-xs text-gray-500">Automatically add tax to orders</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Currency</Label>
                <Select defaultValue="usd">
                  <SelectTrigger>
                    <DollarSign className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD ($)</SelectItem>
                    <SelectItem value="eur">EUR (€)</SelectItem>
                    <SelectItem value="gbp">GBP (£)</SelectItem>
                    <SelectItem value="cad">CAD (C$)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* System Settings */}
          <Card className="shadow-lg border-0 transform hover:scale-[1.02] transition-transform duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Database className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">System</CardTitle>
                  <CardDescription>System and data management</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Auto Backup</p>
                  <p className="text-xs text-gray-500">Daily data backup</p>
                </div>
                <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Wifi className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="font-medium text-sm">WiFi Sync</p>
                    <p className="text-xs text-gray-500">Sync data over WiFi</p>
                  </div>
                </div>
                <Switch checked={wifiSync} onCheckedChange={setWifiSync} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm">
                  <Database className="w-4 h-4 mr-2" />
                  Backup Now
                </Button>
                <Button variant="outline" size="sm">
                  <Database className="w-4 h-4 mr-2" />
                  Restore Data
                </Button>
              </div>

              <Separator />
              
              <div className="space-y-2">
                <p className="text-sm font-medium">System Info</p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>Version: 1.0.0</p>
                  <p>Last Backup: Today, 2:30 PM</p>
                  <p>Storage Used: 2.4 GB / 10 GB</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Settings */}
          <Card className="shadow-lg border-0 transform hover:scale-[1.02] transition-transform duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Advanced</CardTitle>
                  <CardDescription>Developer and advanced options</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Debug Mode</p>
                  <p className="text-xs text-gray-500">Enable debugging features</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Analytics</p>
                  <p className="text-xs text-gray-500">Anonymous usage analytics</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">API Endpoint</Label>
                <Input placeholder="https://api.restocash.com" />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Sync Interval</Label>
                <Select defaultValue="5">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 minute</SelectItem>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button variant="destructive" size="sm" className="w-full">
                Reset to Defaults
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
