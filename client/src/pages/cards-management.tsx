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
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Plus, 
  Search, 
  Download, 
  Smartphone,
  QrCode,
  Nfc,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Menu,
  Grid3X3,
  List,
  Shield,
  Eye,
  EyeOff,
  Calendar,
  Edit,
  Trash2,
  Filter,
  TrendingUp,
  DollarSign,
  Home,
  Users,
  Package,
  FileText,
  BarChart3,
  Settings,
  Lock,
  LogOut,
  ChevronRight,
  History
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
    plan: "gold",
    isActive: true,
    pin: "1234",
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "2", 
    name: "Jane Smith",
    email: "jane@example.com",
    cardNumber: "2345678901234567",
    balance: "128.75",
    cashback: "25.60",
    plan: "platinum",
    isActive: true,
    pin: "5678",
    createdAt: "2024-02-20T14:15:00Z"
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com", 
    cardNumber: "3456789012345678",
    balance: "8.25",
    cashback: "3.40",
    plan: "silver",
    isActive: false,
    pin: "9012",
    createdAt: "2024-03-10T09:45:00Z"
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    cardNumber: "4567890123456789",
    balance: "267.90",
    cashback: "89.30",
    plan: "platinum",
    isActive: true,
    pin: "3456",
    createdAt: "2024-01-05T16:20:00Z"
  }
];

export default function CardsManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const [filterPlan, setFilterPlan] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedMember, setSelectedMember] = useState<string | undefined>(undefined);
  const [newCardData, setNewCardData] = useState({
    phone: '',
    address: '',
    pin: '',
  });
  const [showPinStates, setShowPinStates] = useState<{ [key: string]: boolean }>({});
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [showQRDialog, setShowQRDialog] = useState(false);
  const [selectedCardForQR, setSelectedCardForQR] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletingCard, setDeletingCard] = useState<any>(null);

  const { data: members = mockMembers } = useQuery<any[]>({
    queryKey: ["/api/members"],
    initialData: mockMembers
  });

  // Filter cards based on search and filters
  const filteredCards = members.filter((member: any) => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           member.cardNumber.includes(searchTerm) ||
           member.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = filterPlan === "all" || member.plan === filterPlan;
    const matchesStatus = filterStatus === "all" || 
                         (filterStatus === "active" && member.isActive) ||
                         (filterStatus === "inactive" && !member.isActive);
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const getCardStatus = (member: any) => {
    if (!member.isActive) return { status: "inactive", color: "red", icon: XCircle };
    if (parseFloat(member.balance) < 5) return { status: "low balance", color: "yellow", icon: AlertTriangle };
    return { status: "active", color: "green", icon: CheckCircle };
  };

  const generateCardNumber = () => {
    return Math.random().toString().slice(2, 14);
  };

  const generatePIN = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const handleIssueCard = () => {
    console.log("Issuing card to member:", selectedMember, newCardData);
    setShowAddDialog(false);
  };

  const [editingCard, setEditingCard] = useState<any>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleEditCard = (card: any) => {
    setEditingCard(card);
    setShowEditDialog(true);
  };

  const handleShowQRCode = (card: any) => {
    setSelectedCardForQR(card);
    setShowQRDialog(true);
  };

  const handleDeleteCard = (card: any) => {
    setDeletingCard(card);
    setShowDeleteDialog(true);
  };

  const confirmDeleteCard = async () => {
    if (!deletingCard) return;

    try {
      // Here you would call the API to delete the card
      console.log('Deleting card:', deletingCard.id);
      // Show success message
      // Refresh the data
    } catch (error) {
      console.error('Failed to delete card:', error);
    }

    setShowDeleteDialog(false);
    setDeletingCard(null);
  };

  const handleSaveEdit = () => {
    console.log("Saving card edit:", editingCard);
    setShowEditDialog(false);
    setEditingCard(null);
  };

  const navigateToProfile = (cardNumber: string) => {
    window.open(`/user-profile/${cardNumber}`, '_blank');
  };

  const getPlanGradient = (plan: string) => {
    switch (plan) {
      case 'gold': return 'from-yellow-400 via-yellow-500 to-yellow-600';
      case 'silver': return 'from-gray-300 via-gray-400 to-gray-500';
      case 'platinum': return 'from-purple-400 via-purple-500 to-purple-600';
      default: return 'from-blue-400 via-blue-500 to-blue-600';
    }
  };

  const getPlanIcon = (plan: string) => {
    switch (plan) {
      case 'gold': return <span className="text-yellow-300">♔</span>;
      case 'silver': return <span className="text-gray-300">♕</span>;
      case 'platinum': return <span className="text-purple-300">♛</span>;
      default: return <span className="text-blue-300">★</span>;
    }
  };

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case 'gold': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'silver': return 'bg-gray-100 text-gray-800 border-gray-200'; 
      case 'platinum': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const togglePinVisibility = (memberId: string) => {
    setShowPinStates(prevState => ({
      ...prevState,
      [memberId]: !prevState[memberId],
    }));
  };

  // Calculate statistics
  const totalCards = members.length;
  const activeCards = members.filter(m => m.isActive).length;
  const lowBalanceCards = members.filter(m => parseFloat(m.balance) < 5).length;
  const inactiveCards = members.filter(m => !m.isActive).length;

  const navigationItems = [
    { label: "Admin Dashboard", href: "/admin", icon: Home },
    { label: "Members Management", href: "/members-management", icon: Users },
    { label: "Cards Management", href: "/cards-management", icon: CreditCard },
    { label: "Inventory Management", href: "/inventory-management", icon: Package },
    { label: "Sales History", href: "/records-management", icon: History },
    { label: "Analytics & Reports", href: "/analytics-dashboard", icon: BarChart3 },
    { label: "System Settings", href: "/settings-management", icon: Settings }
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
                        {navigationItems.map((item, index) => {
                          const IconComponent = item.icon;
                          const isActive = item.href === "/cards-management";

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
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg lg:hidden">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Cards Management</h1>
                  <p className="text-sm text-gray-500">Manage member cards and digital access</p>
                </div>
              </div>
            </div>

            <div className="navbar-actions">
              <div className="hidden lg:flex items-center space-x-2 bg-gray-100 rounded-full p-1">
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

              <div className="flex lg:hidden items-center space-x-2">
                 <Button 
                  variant={viewMode === "cards" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("cards")}
                  className="rounded-full"
                >
                  <Grid3X3 className="w-5 h-5" />
                </Button>
                <Button 
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className="rounded-full"
                >
                  <List className="w-5 h-5" />
                </Button>
              </div>

              <Button size="sm" variant="outline" className="bg-white/80 backdrop-blur-lg border-0 shadow-md hover:shadow-lg hidden lg:flex">
                <Download className="w-4 h-4 mr-2" />
                Export Cards
              </Button>
              <Button size="sm" variant="outline" className="bg-white/80 backdrop-blur-lg border-0 shadow-md hover:shadow-lg lg:hidden">
                <Download className="w-4 h-4" />
              </Button>

              <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Issue New Card
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center text-xl font-bold">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <CreditCard className="w-4 h-4 text-white" />
                      </div>
                      Issue New Card
                    </DialogTitle>
                    <DialogDescription>Generate a new card for an existing member with secure PIN.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Select Member</label>
                        <Select value={selectedMember} onValueChange={setSelectedMember}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a member..." />
                          </SelectTrigger>
                          <SelectContent>
                            {members.filter((member: any) => !member.cardNumber || member.cardNumber === "").map((member: any) => (
                              <SelectItem key={member.id} value={member.id}>
                                <div className="flex items-center space-x-2">
                                  {getPlanIcon(member.plan)}
                                  <span>{member.name}</span>
                                  <span className="text-gray-500 text-xs">({member.plan})</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                        <Input 
                          placeholder="Enter phone number"
                          value={newCardData.phone}
                          onChange={(e) => setNewCardData({...newCardData, phone: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Address</label>
                        <Input 
                          placeholder="Enter address"
                          value={newCardData.address}
                          onChange={(e) => setNewCardData({...newCardData, address: e.target.value})}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Card Number</label>
                          <Input 
                            value={generateCardNumber()}
                            readOnly
                            className="bg-gray-50 font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">4-Digit PIN</label>
                          <Input 
                            placeholder="Auto-generated"
                            value={newCardData.pin || generatePIN()}
                            onChange={(e) => setNewCardData({...newCardData, pin: e.target.value})}
                            maxLength={4}
                            className="font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button onClick={handleIssueCard} className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                        <Shield className="w-4 h-4 mr-2" />
                        Issue Card
                      </Button>
                      <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                        Cancel
                      </Button>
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
                  <p className="text-blue-100 text-sm font-medium">Total Cards</p>
                  <p className="text-3xl font-bold">{totalCards}</p>
                  <p className="text-blue-200 text-xs mt-1">Issued cards</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Active Cards</p>
                  <p className="text-3xl font-bold">{activeCards}</p>
                  <p className="text-green-200 text-xs mt-1">In use</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Low Balance</p>
                  <p className="text-3xl font-bold">{lowBalanceCards}</p>
                  <p className="text-yellow-200 text-xs mt-1">Need recharge</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Inactive Cards</p>
                  <p className="text-3xl font-bold">{inactiveCards}</p>
                  <p className="text-red-200 text-xs mt-1">Suspended</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Filters */}
        <Card className="mb-6 shadow-lg border-0">
          <CardContent className="p-6">
            <div className="mobile-stack">
              <div className="mobile-full-width">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <Input
                    placeholder="Search by name, card number, or email..."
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
                    <SelectItem value="silver">Silver</SelectItem>
                    <SelectItem value="gold">Gold</SelectItem>
                    <SelectItem value="platinum">Platinum</SelectItem>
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

        {/* QR Code Dialog */}
        <Dialog open={showQRDialog} onOpenChange={setShowQRDialog}>
          <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center text-xl font-bold">
                <QrCode className="w-6 h-6 mr-3 text-blue-600" />
                QR Code
              </DialogTitle>
              <DialogDescription>
                Scan this QR code to access card details
              </DialogDescription>
            </DialogHeader>
            {selectedCardForQR && (
              <div className="text-center space-y-4">
                <div className="w-48 h-48 bg-gray-100 rounded-lg mx-auto flex items-center justify-center">
                  <QrCode className="w-24 h-24 text-gray-400" />
                </div>
                <div>
                  <p className="font-medium">{selectedCardForQR.name}</p>
                  <p className="text-sm text-gray-500 font-mono">{selectedCardForQR.cardNumber}</p>
                </div>
                <Button variant="outline" onClick={() => setShowQRDialog(false)}>
                  Close
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Enhanced Cards Display */}
        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCards.map((member: any) => {
              const cardStatus = getCardStatus(member);
              const StatusIcon = cardStatus.icon;
              const issueDate = new Date(member.createdAt || Date.now());
              const expiryDate = new Date(issueDate.getTime() + (5 * 365 * 24 * 60 * 60 * 1000)); // 5 years

              return (
                <div key={member.id} className="group relative">
                  <div className="perspective-1000 transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-12">
                    {/* Enhanced Card Front */}
                    <div className={`w-full h-64 bg-gradient-to-br ${getPlanGradient(member.plan)} rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden transform-style-preserve-3d hover:shadow-3xl transition-all duration-300`}>
                      <div className="absolute top-4 right-4">
                        <Nfc className="w-8 h-8 opacity-70" />
                      </div>
                      <div className="absolute -bottom-4 -right-4 opacity-20">
                        <QrCode className="w-20 h-20" />
                      </div>
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent opacity-50 rounded-3xl"></div>

                      <div className="flex flex-col h-full justify-between relative z-10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getPlanIcon(member.plan)}
                            <span className="text-sm font-bold opacity-90 tracking-wider">{member.plan.toUpperCase()}</span>
                          </div>
                          <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {cardStatus.status}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-bold text-xl mb-1 tracking-wide">{member.name}</h3>
                          <p className="text-white/80 text-sm">RestoCash Premium Member</p>
                          <div className="font-mono text-lg tracking-wider bg-white/10 rounded-lg p-2 backdrop-blur-sm">
                            {member.cardNumber.match(/.{1,4}/g)?.join(' ')}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
                            <p className="text-white/70 text-xs">Balance</p>
                            <p className="font-bold text-sm">${member.balance}</p>
                          </div>
                          <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
                            <p className="text-white/70 text-xs">Cashback</p>
                            <p className="font-bold text-sm">${member.cashback}</p>
                          </div>
                          <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
                            <p className="text-white/70 text-xs">Expires</p>
                            <p className="font-bold text-sm">{expiryDate.getMonth() + 1}/{expiryDate.getFullYear().toString().slice(-2)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Action Buttons */}
                  <div className="mt-4 flex space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 hover:bg-blue-50 hover:border-blue-200 transition-all duration-200"
                      onClick={() => handleEditCard(member.id)}
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 hover:bg-green-50 hover:border-green-200 transition-all duration-200"
                      onClick={() => handleShowQRCode(member)}
                    >
                      <QrCode className="w-3 h-3 mr-1" />
                      QR Code
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-red-600 hover:bg-red-50 hover:border-red-200 transition-all duration-200"
                      onClick={() => handleDeleteCard(member)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <Card className="shadow-lg border-0">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Card Details</TableHead>
                      <TableHead>Member Info</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>PIN</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCards.map((member: any) => {
                      const cardStatus = getCardStatus(member);
                      const StatusIcon = cardStatus.icon;
                      const issueDate = new Date(member.createdAt || Date.now());
                      const expiryDate = new Date(issueDate.getTime() + (5 * 365 * 24 * 60 * 60 * 1000));

                      return (
                        <TableRow key={member.id} className="hover:bg-gray-50">
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <div className={`w-12 h-8 bg-gradient-to-r ${getPlanGradient(member.plan)} rounded flex items-center justify-center`}>
                                <CreditCard className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <div className="font-mono text-sm font-medium">{member.cardNumber}</div>
                                <div className="text-xs text-gray-500">NFC + QR</div>
                              </div>
                            </div>
                          </TableCell>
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
                              <span className="font-medium capitalize">{member.plan}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{issueDate.toLocaleDateString()}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{expiryDate.toLocaleDateString()}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <div className="bg-gray-100 rounded px-2 py-1 font-mono text-sm">
                                {showPinStates[member.id] ? (member.pin || '1234') : '••••'}
                              </div>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => togglePinVisibility(member.id)}
                              >
                                {showPinStates[member.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant={cardStatus.color === 'green' ? 'default' : 'secondary'}
                              className={`${
                                cardStatus.color === 'green' ? 'bg-green-100 text-green-800' :
                                cardStatus.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}
                            >
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {cardStatus.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleEditCard(member)}
                              >
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleShowQRCode(member)}
                              >
                                <QrCode className="w-3 h-3" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="text-red-600 hover:bg-red-50"
                                onClick={() => handleDeleteCard(member)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {filteredCards.length === 0 && (
          <Card className="shadow-lg border-0">
            <CardContent className="text-center py-16">
              <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No cards found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || filterPlan !== "all" || filterStatus !== "all"
                  ? "Try adjusting your search filters to find what you're looking for."
                  : "Get started by issuing new cards to members."
                }
              </p>
              {!searchTerm && filterPlan === "all" && filterStatus === "all" && (
                <Button 
                  onClick={() => setShowAddDialog(true)} 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Issue Your First Card
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Edit Card Dialog */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <Edit className="w-4 h-4 text-white" />
                </div>
                Edit Card Details
              </DialogTitle>
              <DialogDescription>
                Update card information and member details.
              </DialogDescription>
            </DialogHeader>
            {editingCard && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Member Name</label>
                  <Input 
                    value={editingCard.name} 
                    onChange={(e) => setEditingCard({...editingCard, name: e.target.value})}
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Email</label>
                  <Input 
                    value={editingCard.email} 
                    onChange={(e) => setEditingCard({...editingCard, email: e.target.value})}
                    placeholder="Email Address"
                    type="email"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Card Status</label>
                  <Select 
                    value={editingCard.isActive ? "active" : "inactive"} 
                    onValueChange={(value) => setEditingCard({...editingCard, isActive: value === "active"})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Plan Type</label>
                  <Select 
                    value={editingCard.plan} 
                    onValueChange={(value) => setEditingCard({...editingCard, plan: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solo">Solo Plan (2% Cashback)</SelectItem>
                      <SelectItem value="family">Family Plan (5% Cashback)</SelectItem>
                      <SelectItem value="vip">VIP Plan (10% Cashback)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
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

        {/* QR Code Dialog */}
        <Dialog open={showQRDialog} onOpenChange={setShowQRDialog}>
          <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <QrCode className="w-4 h-4 text-white" />
                </div>
                Member QR Code
              </DialogTitle>
              <DialogDescription>
                Scan this QR code to access member profile or use for transactions.
              </DialogDescription>
            </DialogHeader>
            {selectedCardForQR && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-xl mx-auto flex items-center justify-center mb-4">
                    <div className="text-center">
                      <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">QR Code</p>
                      <p className="text-xs text-gray-400 font-mono">{selectedCardForQR.cardNumber}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">{selectedCardForQR.name}</h3>
                    <p className="text-gray-600">Card #{selectedCardForQR.cardNumber}</p>
                    <Badge className={getPlanBadge(selectedCardForQR.plan)}>
                      {selectedCardForQR.plan.toUpperCase()} Plan
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button 
                    onClick={() => navigateToProfile(selectedCardForQR.cardNumber)}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Profile
                  </Button>
                  <Button variant="outline" onClick={() => setShowQRDialog(false)}>
                    Close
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
                Delete Card
              </AlertDialogTitle>
              <AlertDialogDescription className="text-gray-600">
                Are you sure you want to delete the card for <strong>{deletingCard?.name}</strong>? 
                This action cannot be undone and will permanently remove the card from the system.
                <br />
                <span className="font-mono text-sm mt-2 block">Card: {deletingCard?.cardNumber}</span>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={confirmDeleteCard}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Delete Card
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}