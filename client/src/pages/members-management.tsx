import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  CreditCard, 
  Gift, 
  Calendar, 
  Clock, 
  Star, 
  Crown, 
  Heart,
  Menu,
  Home,
  Package,
  History,
  Settings,
  ArrowLeft,
  BarChart3,
  Filter,
  Download,
  UserPlus,
  Grid3X3,
  List,
  FileText,
  Lock,
  LogOut
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

// Mock data for demonstration
const mockMembers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    cardNumber: "1234567890123456",
    balance: "45.50",
    cashback: "12.30",
    plan: "solo",
    isActive: true,
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "2", 
    name: "Jane Smith",
    email: "jane@example.com",
    cardNumber: "2345678901234567",
    balance: "128.75",
    cashback: "25.60",
    plan: "vip",
    isActive: true,
    createdAt: "2024-02-20T14:15:00Z"
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com", 
    cardNumber: "3456789012345678",
    balance: "8.25",
    cashback: "3.40",
    plan: "family",
    isActive: false,
    createdAt: "2024-03-10T09:45:00Z"
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    cardNumber: "4567890123456789",
    balance: "267.90",
    cashback: "89.30",
    plan: "vip",
    isActive: true,
    createdAt: "2024-01-05T16:20:00Z"
  }
];

export default function MembersManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPlan, setFilterPlan] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('list');
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);
  const [deletingMember, setDeletingMember] = useState<any>(null);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: members = mockMembers, isLoading } = useQuery<any[]>({
    queryKey: ["/api/members"],
    initialData: mockMembers
  });

  // Filter members
  const filteredMembers = members.filter((member: any) => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.cardNumber.includes(searchTerm);
    const matchesPlan = filterPlan === "all" || member.plan === filterPlan;
    const matchesStatus = filterStatus === "all" || 
                         (filterStatus === "active" && member.isActive) ||
                         (filterStatus === "inactive" && !member.isActive);

    return matchesSearch && matchesPlan && matchesStatus;
  });

  const getPlanIcon = (plan: string) => {
    switch (plan) {
      case 'vip': return <Crown className="w-4 h-4 text-purple-600" />;
      case 'family': return <Heart className="w-4 h-4 text-blue-600" />;
      case 'solo': return <Star className="w-4 h-4 text-green-600" />;
      default: return <CreditCard className="w-4 h-4 text-gray-600" />;
    }
  };

  const getPlanBadge = (plan: string) => {
    const variants = {
      vip: "bg-purple-100 text-purple-800 border-purple-200",
      family: "bg-blue-100 text-blue-800 border-blue-200", 
      solo: "bg-green-100 text-green-800 border-green-200"
    };
    return variants[plan as keyof typeof variants] || "bg-gray-100 text-gray-800";
  };

  // Calculate statistics
  const totalMembers = members.length;
  const soloMembers = members.filter(m => m.plan === 'solo').length;
  const vipMembers = members.filter(m => m.plan === 'vip').length;
  const familyMembers = members.filter(m => m.plan === 'family').length;

  // Handler functions for member actions
  const handleViewMember = (member: any) => {
    // Navigate to user profile using card number
    window.open(`/user-profile/${member.cardNumber}`, '_blank');
  };

  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setShowEditDialog(true);
  };

  const handleDeleteMember = (member: any) => {
    setDeletingMember(member);
    setShowDeleteDialog(true);
  };

  const confirmDeleteMember = async () => {
    if (!deletingMember) return;

    try {
      // Here you would call the API to delete the member
      console.log('Deleting member:', deletingMember.id);
      toast({
        title: "Member Deleted",
        description: `${deletingMember.name} has been removed from the system.`,
      });

      // Refresh the data
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete member. Please try again.",
        variant: "destructive",
      });
    }

    setShowDeleteDialog(false);
    setDeletingMember(null);
  };

  const handleSaveEdit = async () => {
    if (!editingMember) return;

    try {
      // Here you would call the API to update the member
      console.log('Updating member:', editingMember);
      toast({
        title: "Member Updated",
        description: `${editingMember.name}'s information has been updated.`,
      });

      // Refresh the data
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update member. Please try again.",
        variant: "destructive",
      });
    }

    setShowEditDialog(false);
    setEditingMember(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Users className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-pulse" />
          <p className="text-lg text-gray-600">Loading members...</p>
        </div>
      </div>
    );
  }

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
                        <p className="text-slate-300 text-sm">Admin Dashboard</p>
                      </div>
                    </div>
                  </SheetHeader>

                  {/* Content */}
                  <div className="flex-1 bg-white overflow-y-auto">
                    {/* Navigation */}
                    <div className="p-4">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Navigation</h3>
                      <div className="space-y-1">
                        {[
                          { label: "Admin Dashboard", href: "/admin", icon: Home },
                          { label: "Members Management", href: "/members", icon: Users },
                          { label: "Cards Management", href: "/cards-management", icon: CreditCard },
                          { label: "Inventory Management", href: "/inventory-management", icon: Package },
                          { label: "Sales History", href: "/sales-history", icon: FileText },
                          { label: "Analytics & Reports", href: "/analytics", icon: BarChart3 },
                          { label: "System Settings", href: "/settings", icon: Settings }
                        ].map((item, index) => {
                          const IconComponent = item.icon;
                          const isActive = item.href === "/members";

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
                    <div className="p-4 border-t border-gray-100">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">System</h3>
                      <div className="space-y-1">
                        {[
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
                        ].map((item, index) => {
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
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Members Management</h1>
                  <p className="text-sm text-gray-500">Manage member accounts and memberships</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-full p-1">
                <Button
                  variant={viewMode === "cards" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("cards")}
                  className="rounded-full px-3"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-full px-3"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <Button size="sm" variant="outline" className="bg-white/80 backdrop-blur-lg border-0 shadow-md hover:shadow-lg">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Member
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center text-xl font-bold">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <UserPlus className="w-4 h-4 text-white" />
                      </div>
                      Add New Member
                    </DialogTitle>
                    <DialogDescription>Create a new member account with card details.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input placeholder="Full Name" />
                    <Input placeholder="Email Address" type="email" />
                    <Input placeholder="Phone Number" />
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Plan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">Solo Plan (2% Cashback)</SelectItem>
                        <SelectItem value="family">Family Plan (5% Cashback)</SelectItem>
                        <SelectItem value="vip">VIP Plan (10% Cashback)</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex space-x-2">
                      <Button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">Create Member</Button>
                      <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container-responsive prevent-mobile-scroll py-4 sm:py-6 lg:py-8">
        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Members</p>
                  <p className="text-3xl font-bold">{totalMembers}</p>
                  <p className="text-blue-200 text-xs mt-1">Registered users</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Solo Members</p>
                  <p className="text-3xl font-bold">{soloMembers}</p>
                  <p className="text-green-200 text-xs mt-1">2% Cashback</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">VIP Members</p>
                  <p className="text-3xl font-bold">{vipMembers}</p>
                  <p className="text-purple-200 text-xs mt-1">10% Cashback</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Family Members</p>
                  <p className="text-3xl font-bold">{familyMembers}</p>
                  <p className="text-orange-200 text-xs mt-1">5% Cashback</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Filters */}
        <Card className="mb-6 shadow-lg border-0">
          <CardHeader className="border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-gray-900">Members Directory</CardTitle>
                  <CardDescription>Manage member accounts and memberships</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="mobile-stack">
              <div className="mobile-full-width">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <Input
                    placeholder="Search by name, email, or card number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 sm:pl-10 border-gray-300 focus:border-blue-500 h-10 sm:h-11 text-sm sm:text-base"
                  />
                </div>
              </div>

              <div className="mobile-button-group sm:w-auto lg:w-auto">
                <Select value={filterPlan} onValueChange={setFilterPlan}>
                  <SelectTrigger className="w-full sm:w-48 border-gray-300 focus:border-blue-500">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Plan Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Plans</SelectItem>
                    <SelectItem value="solo">Solo</SelectItem>
                    <SelectItem value="family">Family</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-48 border-gray-300 focus:border-blue-500">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members Display */}
        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member: any) => (
              <Card key={member.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <Badge variant={member.isActive ? "default" : "secondary"}>
                      {member.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{member.email}</p>
                    <p className="text-gray-500 text-xs font-mono">{member.cardNumber}</p>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      {getPlanIcon(member.plan)}
                      <Badge className={getPlanBadge(member.plan)}>
                        {member.plan.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Balance</p>
                      <p className="font-bold text-lg text-gray-900">${member.balance}</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Cashback</p>
                      <p className="font-bold text-lg text-green-600">${member.cashback}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleViewMember(member)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleEditMember(member)}
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-red-600 hover:bg-red-50"
                      onClick={() => handleDeleteMember(member)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="shadow-lg border-0">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Member</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Card Number</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Cashback</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMembers.map((member: any) => (
                      <TableRow key={member.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                              {member.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-medium">{member.name}</div>
                              <div className="text-sm text-gray-500">{member.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getPlanIcon(member.plan)}
                            <Badge className={getPlanBadge(member.plan)}>
                              {member.plan.toUpperCase()}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono">{member.cardNumber}</TableCell>
                        <TableCell className="font-semibold">${member.balance}</TableCell>
                        <TableCell className="font-semibold text-green-600">${member.cashback}</TableCell>
                        <TableCell>
                          <Badge variant={member.isActive ? "default" : "secondary"}>
                            {member.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewMember(member)}
                            >
                              <Eye className="w-3 h-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleEditMember(member)}
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-red-600 hover:bg-red-50"
                              onClick={() => handleDeleteMember(member)}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {filteredMembers.length === 0 && (
          <Card className="shadow-lg border-0">
            <CardContent className="text-center py-16">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No members found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || filterPlan !== "all" || filterStatus !== "all"
                  ? "Try adjusting your search filters to find what you're looking for."
                  : "Get started by adding your first member."
                }
              </p>
              {!searchTerm && filterPlan === "all" && filterStatus === "all" && (
                <Button 
                  onClick={() => setShowAddDialog(true)} 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Your First Member
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Edit Member Dialog */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <Edit className="w-4 h-4 text-white" />
                </div>
                Edit Member
              </DialogTitle>
              <DialogDescription>Update member information and settings.</DialogDescription>
            </DialogHeader>
            {editingMember && (
              <div className="space-y-4">
                <Input 
                  placeholder="Full Name"
                  value={editingMember.name}
                  onChange={(e) => setEditingMember({...editingMember, name: e.target.value})}
                />
                <Input 
                  placeholder="Email Address"
                  type="email"
                  value={editingMember.email}
                  onChange={(e) => setEditingMember({...editingMember, email: e.target.value})}
                />
                <Input 
                  placeholder="Balance"
                  value={editingMember.balance}
                  onChange={(e) => setEditingMember({...editingMember, balance: e.target.value})}
                />
                <Input 
                  placeholder="Cashback"
                  value={editingMember.cashback}
                  onChange={(e) => setEditingMember({...editingMember, cashback: e.target.value})}
                />
                <Select 
                  value={editingMember.plan} 
                  onValueChange={(value) => setEditingMember({...editingMember, plan: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solo">Solo Plan (2% Cashback)</SelectItem>
                    <SelectItem value="family">Family Plan (5% Cashback)</SelectItem>
                    <SelectItem value="vip">VIP Plan (10% Cashback)</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleSaveEdit}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                  >
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center text-xl font-bold text-red-600">
                <Trash2 className="w-6 h-6 mr-3" />
                Delete Member
              </AlertDialogTitle>
              <AlertDialogDescription className="text-gray-600">
                Are you sure you want to delete <strong>{deletingMember?.name}</strong>? 
                This action cannot be undone and will permanently remove their account and all associated data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={confirmDeleteMember}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Delete Member
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}