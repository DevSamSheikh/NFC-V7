import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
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
import { Sheet } from "@/components/ui/sheet";
import AdminSidebar from "@/components/admin/admin-sidebar";
import { 
  Users, 
  CreditCard, 
  DollarSign, 
  TrendingUp,
  Search,
  BarChart3,
  Settings,
  FileText,
  IdCard,
  ArrowRight,
  Plus,
  Package,
  ShoppingCart,
  Activity
} from "lucide-react";

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: members = [] } = useQuery<any[]>({
    queryKey: ["/api/members"],
  });

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: menuItems = [] } = useQuery<any[]>({
    queryKey: ["/api/menu-items"],
  });

  const totalMembers = members.length;
  const activeMembers = members.filter((m: any) => m.isActive).length;
  const totalBalance = members.reduce((sum: number, m: any) => sum + parseFloat(m.balance), 0);
  const totalCashback = members.reduce((sum: number, m: any) => sum + parseFloat(m.cashback), 0);
  const totalRevenue = transactions.reduce((sum: number, t: any) => sum + parseFloat(t.total || 0), 0);

  const quickActions = [
    {
      title: "New Transaction",
      icon: <Plus className="w-5 h-5" />,
      href: "/pos",
      color: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
    },
    {
      title: "Add Member",
      icon: <Users className="w-5 h-5" />,
      href: "/members-management",
      color: "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
    },
    {
      title: "Add Item",
      icon: <Package className="w-5 h-5" />,
      href: "/inventory-management",
      color: "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
    },
    {
      title: "View Analytics",
      icon: <BarChart3 className="w-5 h-5" />,
      href: "/analytics-dashboard",
      color: "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
    }
  ];



  const adminModules = [
    {
      title: "Members Management",
      description: "Manage member accounts, plans, and balances",
      icon: <Users className="w-8 h-8" />,
      href: "/members-management",
      stats: `${totalMembers} total members`,
      color: "from-blue-50 to-blue-100",
      iconColor: "text-blue-600"
    },
    {
      title: "Inventory Management",
      description: "Manage menu items, categories, and stock",
      icon: <Package className="w-8 h-8" />,
      href: "/inventory-management",
      stats: `${menuItems.length} menu items`,
      color: "from-green-50 to-green-100",
      iconColor: "text-green-600"
    },
    {
      title: "Sales History",
      description: "View transaction history and sales reports",
      icon: <ShoppingCart className="w-8 h-8" />,
      href: "/sales-history",
      stats: `${transactions.length} transactions`,
      color: "from-purple-50 to-purple-100",
      iconColor: "text-purple-600"
    },
    {
      title: "Analytics Dashboard",
      description: "Business insights and performance metrics",
      icon: <BarChart3 className="w-8 h-8" />,
      href: "/analytics-dashboard",
      stats: `$${totalRevenue.toFixed(2)} revenue`,
      color: "from-orange-50 to-orange-100",
      iconColor: "text-orange-600"
    },
    {
      title: "Cards Management",
      description: "Manage NFC cards and QR codes", 
      icon: <IdCard className="w-8 h-8" />,
      href: "/cards-management",
      stats: `${activeMembers} active cards`,
      color: "from-rose-50 to-rose-100",
      iconColor: "text-rose-600"
    },
    {
      title: "System Settings",
      description: "Configure system preferences and parameters",
      icon: <Settings className="w-8 h-8" />,
      href: "/settings-management",
      stats: "System configuration",
      color: "from-gray-50 to-gray-100",
      iconColor: "text-gray-600"
    }
  ];

  const filteredMembers = members.filter((member: any) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">


      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <AdminSidebar 
                  isOpen={sidebarOpen} 
                  onOpenChange={setSidebarOpen} 
                  currentPage="dashboard"
                />
              </Sheet>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                  <p className="text-sm text-gray-500">Restaurant Management System</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/pos">
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Open POS
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-responsive prevent-mobile-scroll py-4 sm:py-6 lg:py-8">
        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1 sm:mb-2">Welcome back, Admin!</h2>
                <p className="text-blue-100 text-sm sm:text-base">Here's what's happening with your restaurant today.</p>
              </div>
              <div className="hidden sm:block ml-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.href}>
                <Button 
                  className={`${action.color} text-white shadow-lg hover:shadow-xl transition-all duration-200 h-12 sm:h-14 w-full justify-center sm:justify-start text-sm sm:text-base`}
                >
                  {action.icon}
                  <span className="ml-2 sm:ml-3">{action.title}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Members</p>
                  <p className="text-3xl font-bold text-gray-900">{totalMembers}</p>
                  <p className="text-sm text-green-600">{activeMembers} active</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
                  <p className="text-sm text-green-600">All transactions</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Card Balance</p>
                  <p className="text-3xl font-bold text-gray-900">${totalBalance.toFixed(2)}</p>
                  <p className="text-sm text-blue-600">Member balances</p>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Cashback</p>
                  <p className="text-3xl font-bold text-gray-900">${totalCashback.toFixed(2)}</p>
                  <p className="text-sm text-orange-600">Available rewards</p>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Modules */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Management Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminModules.map((module, index) => (
              <Link key={index} href={module.href}>
                <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200 group cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 bg-gradient-to-br ${module.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                        <div className={module.iconColor}>
                          {module.icon}
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-200" />
                    </div>
                    <div className="pt-2">
                      <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {module.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-gray-600 mt-1">
                        {module.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm font-medium text-gray-500">{module.stats}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Members */}
          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="flex items-center text-lg font-semibold text-gray-900">
                <Users className="w-5 h-5 mr-2 text-blue-600" />
                Recent Members
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search members..."
                  className="pl-10 bg-gray-50 border-0"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {(searchTerm ? filteredMembers : members).slice(0, 5).map((member: any) => (
                  <div key={member.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{member.plan} Plan</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${member.balance}</p>
                      <p className="text-sm text-green-600">${member.cashback} cashback</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="flex items-center text-lg font-semibold text-gray-900">
                <FileText className="w-5 h-5 mr-2 text-green-600" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {transactions.slice(0, 5).map((transaction: any, index: number) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{transaction.paymentMethod}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">${transaction.total}</p>
                      <p className="text-sm text-green-600">Completed</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}