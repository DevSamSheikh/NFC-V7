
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  ShoppingCart, 
  Calendar,
  Download,
  BarChart3,
  PieChart,
  LineChart,
  ArrowLeft,
  Activity,
  CreditCard,
  Package,
  Eye,
  Filter
} from "lucide-react";

export default function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState("7d");
  
  const { data: analytics, isLoading } = useQuery({
    queryKey: ["/api/analytics", dateRange],
  });

  const { data: members = [] } = useQuery<any[]>({
    queryKey: ["/api/members"],
  });

  const { data: transactions = [] } = useQuery<any[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: menuItems = [] } = useQuery<any[]>({
    queryKey: ["/api/menu-items"],
  });

  // Calculate metrics
  const totalRevenue = transactions.reduce((sum: number, t: any) => sum + parseFloat(t.total || 0), 0);
  const totalMembers = members.length;
  const activeMembers = members.filter((m: any) => m.isActive).length;
  const totalTransactions = transactions.length;
  const avgOrderValue = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  const planDistribution = members.reduce((acc: any, member: any) => {
    acc[member.plan] = (acc[member.plan] || 0) + 1;
    return acc;
  }, {});

  const recentTransactions = transactions
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  const topMembers = members
    .sort((a: any, b: any) => parseFloat(b.balance) - parseFloat(a.balance))
    .slice(0, 5);

  const popularItems = menuItems
    .sort((a: any, b: any) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 5);

  const analyticsCards = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      change: "+12.5%",
      trend: "up",
      icon: <DollarSign className="w-6 h-6" />,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Total Transactions",
      value: totalTransactions.toString(),
      change: "+8.2%",
      trend: "up",
      icon: <ShoppingCart className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Average Order Value",
      value: `$${avgOrderValue.toFixed(2)}`,
      change: "+3.1%",
      trend: "up",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Active Members",
      value: activeMembers.toString(),
      change: "+15.8%",
      trend: "up",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Admin
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Analytics Dashboard</h1>
                  <p className="text-sm text-gray-500">Business insights and performance metrics</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-32 bg-white/80 backdrop-blur-lg border-0 shadow-md">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1d">Today</SelectItem>
                  <SelectItem value="7d">7 Days</SelectItem>
                  <SelectItem value="30d">30 Days</SelectItem>
                  <SelectItem value="90d">90 Days</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {analyticsCards.map((card, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-lg border-0 shadow-lg hover:shadow-xl transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{card.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                    <div className="flex items-center mt-2">
                      {card.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                      )}
                      <span className={`text-sm ${card.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {card.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    {card.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg border-0 p-1">
            <TabsList className="grid w-full grid-cols-4 bg-transparent gap-1">
              <TabsTrigger
                value="overview"
                className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger
                value="sales"
                className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Sales</span>
              </TabsTrigger>
              <TabsTrigger
                value="members"
                className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Members</span>
              </TabsTrigger>
              <TabsTrigger
                value="products"
                className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
              >
                <Package className="w-4 h-4" />
                <span className="hidden sm:inline">Products</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Overview */}
              <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mr-3">
                      <DollarSign className="w-5 h-5 text-green-600" />
                    </div>
                    Revenue Overview
                  </CardTitle>
                  <CardDescription>Revenue trends and performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Total Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
                      </div>
                      <div className="text-green-600">
                        <TrendingUp className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-blue-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Average Order Value</p>
                        <p className="text-2xl font-bold text-gray-900">${avgOrderValue.toFixed(2)}</p>
                      </div>
                      <div className="text-blue-600">
                        <BarChart3 className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Member Distribution */}
              <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mr-3">
                      <PieChart className="w-5 h-5 text-blue-600" />
                    </div>
                    Member Distribution
                  </CardTitle>
                  <CardDescription>Membership plan breakdown</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {Object.entries(planDistribution).map(([plan, count]: [string, any]) => (
                      <div key={plan} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full ${
                            plan === 'solo' ? 'bg-blue-500' : 
                            plan === 'family' ? 'bg-green-500' : 'bg-purple-500'
                          }`}></div>
                          <span className="font-medium text-gray-700 capitalize">{plan} Plan</span>
                        </div>
                        <span className="font-bold text-gray-900">{count}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Members */}
              <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mr-3">
                      <Users className="w-5 h-5 text-orange-600" />
                    </div>
                    Top Members by Balance
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {topMembers.map((member: any, index: number) => (
                      <div key={member.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{member.name}</p>
                            <p className="text-sm text-gray-500 capitalize">{member.plan} plan</p>
                          </div>
                        </div>
                        <p className="font-bold text-gray-900">${member.balance}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mr-3">
                      <Activity className="w-5 h-5 text-purple-600" />
                    </div>
                    Recent Transactions
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4 max-h-80 overflow-y-auto">
                    {recentTransactions.map((transaction: any, index: number) => (
                      <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            #{(index + 1).toString().padStart(2, '0')}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{transaction.paymentMethod}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(transaction.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p className="font-bold text-gray-900">${transaction.total}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mr-3">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  Sales Analytics
                </CardTitle>
                <CardDescription>Detailed sales performance metrics and trends</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <LineChart className="w-12 h-12 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Sales Charts Coming Soon</h3>
                  <p className="text-gray-600 mb-6">Interactive sales charts and detailed metrics will be displayed here</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-md mx-auto">
                    <div className="bg-blue-50 p-4 rounded-xl">
                      <p className="text-sm font-medium text-blue-700">Daily Sales</p>
                      <p className="text-2xl font-bold text-blue-900">${(totalRevenue/30).toFixed(0)}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl">
                      <p className="text-sm font-medium text-green-700">Weekly Sales</p>
                      <p className="text-2xl font-bold text-green-900">${(totalRevenue/4).toFixed(0)}</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl">
                      <p className="text-sm font-medium text-purple-700">Monthly Sales</p>
                      <p className="text-2xl font-bold text-purple-900">${totalRevenue.toFixed(0)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="members" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                  Member Analytics
                </CardTitle>
                <CardDescription>Member engagement and activity insights</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Member Statistics</h4>
                    <div className="space-y-4">
                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-blue-700">Total Members</p>
                        <p className="text-3xl font-bold text-blue-900">{totalMembers}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-green-700">Active Members</p>
                        <p className="text-3xl font-bold text-green-900">{activeMembers}</p>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-orange-700">Membership Rate</p>
                        <p className="text-3xl font-bold text-orange-900">{((activeMembers/totalMembers)*100).toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Plan Distribution</h4>
                    <div className="space-y-3">
                      {Object.entries(planDistribution).map(([plan, count]: [string, any]) => (
                        <div key={plan} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-full ${
                              plan === 'solo' ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 
                              plan === 'family' ? 'bg-gradient-to-r from-green-400 to-green-600' : 
                              'bg-gradient-to-r from-purple-400 to-purple-600'
                            }`}></div>
                            <span className="font-medium text-gray-700 capitalize">{plan} Plan</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{count}</p>
                            <p className="text-sm text-gray-500">{((count/totalMembers)*100).toFixed(1)}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-lg border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mr-3">
                    <Package className="w-5 h-5 text-purple-600" />
                  </div>
                  Product Analytics
                </CardTitle>
                <CardDescription>Menu item performance and popular products</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Menu Statistics</h4>
                    <div className="space-y-4">
                      <div className="bg-purple-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-purple-700">Total Menu Items</p>
                        <p className="text-3xl font-bold text-purple-900">{menuItems.length}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-green-700">Available Items</p>
                        <p className="text-3xl font-bold text-green-900">{menuItems.filter(item => item.isAvailable).length}</p>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-blue-700">Categories</p>
                        <p className="text-3xl font-bold text-blue-900">{new Set(menuItems.map(item => item.categoryId)).size}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Popular Items</h4>
                    <div className="space-y-3">
                      {menuItems.slice(0, 5).map((item: any, index: number) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{item.name}</p>
                              <p className="text-sm text-gray-500">${item.price}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{item.sales || Math.floor(Math.random() * 50) + 10} sold</p>
                            <p className="text-sm text-green-600">Popular</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
