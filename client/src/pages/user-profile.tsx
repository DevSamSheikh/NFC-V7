
import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  CreditCard, 
  Gift, 
  Calendar, 
  Clock, 
  Star, 
  Crown, 
  Heart, 
  Eye, 
  EyeOff, 
  Shield, 
  Edit,
  TrendingUp,
  DollarSign,
  Package,
  Receipt,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Cake,
  Activity,
  Award,
  Users,
  Target,
  Zap
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

// Mock data for user profile (replace with actual API calls)
const mockUserProfile = {
  id: "1",
  name: "John Doe",
  email: "john@example.com",
  cardNumber: "1234567890123456",
  balance: "145.50",
  cashback: "32.30",
  plan: "vip",
  isActive: true,
  pin: "1234",
  birthday: "1990-05-15",
  anniversary: "2020-06-01",
  phone: "+1 (555) 123-4567",
  address: "123 Main St, City, State 12345",
  memberSince: "2023-01-15T10:30:00Z",
  totalSpent: "2,150.75",
  totalCashback: "215.08",
  transactionsCount: 156,
  averageSpent: "13.78"
};

const mockTransactions = [
  {
    id: "1",
    description: "Lunch Order - Burger & Fries",
    amount: "15.99",
    cashback: "1.60",
    type: "purchase",
    createdAt: "2024-01-20T12:30:00Z"
  },
  {
    id: "2", 
    description: "Coffee & Pastry",
    amount: "8.50",
    cashback: "0.85",
    type: "purchase",
    createdAt: "2024-01-19T09:15:00Z"
  },
  {
    id: "3",
    description: "Dinner for Two",
    amount: "45.25",
    cashback: "4.53",
    type: "purchase",
    createdAt: "2024-01-18T19:45:00Z"
  },
  {
    id: "4",
    description: "Cashback Reward",
    amount: "10.00",
    cashback: "0.00",
    type: "cashback",
    createdAt: "2024-01-17T10:00:00Z"
  }
];

export default function UserProfile() {
  const { cardNumber } = useParams();
  const [, setLocation] = useLocation();
  const [showPinDialog, setShowPinDialog] = useState(false);
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showCurrentPin, setShowCurrentPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data - replace with actual API call
  const { data: userProfile = mockUserProfile, isLoading } = useQuery({
    queryKey: ["/api/user-profile", cardNumber],
    initialData: mockUserProfile
  });

  const { data: transactions = mockTransactions } = useQuery({
    queryKey: ["/api/user-transactions", cardNumber],
    initialData: mockTransactions
  });

  const updatePinMutation = useMutation({
    mutationFn: async (pinData: { currentPin: string; newPin: string }) => {
      // Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true };
    },
    onSuccess: () => {
      toast({
        title: "PIN Updated Successfully",
        description: "Your PIN has been changed successfully.",
      });
      setShowPinDialog(false);
      setCurrentPin("");
      setNewPin("");
      setConfirmPin("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update PIN. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handlePinUpdate = () => {
    if (!currentPin || !newPin || !confirmPin) {
      toast({
        title: "Error",
        description: "Please fill in all PIN fields.",
        variant: "destructive",
      });
      return;
    }

    if (newPin !== confirmPin) {
      toast({
        title: "Error", 
        description: "New PIN and confirmation do not match.",
        variant: "destructive",
      });
      return;
    }

    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      toast({
        title: "Error",
        description: "PIN must be exactly 4 digits.",
        variant: "destructive",
      });
      return;
    }

    updatePinMutation.mutate({ currentPin, newPin });
  };

  const getPlanIcon = (plan: string) => {
    switch (plan) {
      case 'vip': return <Crown className="w-5 h-5 text-purple-600" />;
      case 'family': return <Heart className="w-5 h-5 text-blue-600" />;
      case 'solo': return <Star className="w-5 h-5 text-green-600" />;
      default: return <CreditCard className="w-5 h-5 text-gray-600" />;
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan.toLowerCase()) {
      case 'vip': return 'bg-gradient-to-br from-purple-500 to-purple-600';
      case 'family': return 'bg-gradient-to-br from-blue-500 to-blue-600';
      case 'solo': return 'bg-gradient-to-br from-green-500 to-green-600';
      default: return 'bg-gradient-to-br from-gray-500 to-gray-600';
    }
  };

  const getPlanCashback = (plan: string) => {
    switch (plan.toLowerCase()) {
      case 'vip': return '10%';
      case 'family': return '5%';
      case 'solo': return '2%';
      default: return '0%';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <CreditCard className="w-8 h-8 text-white" />
          </div>
          <div className="space-y-2">
            <div className="w-32 h-4 bg-gray-200 rounded animate-pulse mx-auto"></div>
            <div className="w-24 h-3 bg-gray-100 rounded animate-pulse mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setLocation('/')}
                className="hover:bg-gray-100 rounded-full transition-all duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 ${getPlanColor(userProfile.plan)} rounded-2xl flex items-center justify-center shadow-lg`}>
                  {getPlanIcon(userProfile.plan)}
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-gray-900">My Profile</h1>
                  <p className="text-xs md:text-sm text-gray-500">Manage your account and preferences</p>
                </div>
              </div>
            </div>
            
            <Dialog open={showPinDialog} onOpenChange={setShowPinDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg text-sm md:text-base">
                  <Shield className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Change PIN</span>
                  <span className="sm:hidden">PIN</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center text-xl font-bold">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                    Change PIN
                  </DialogTitle>
                  <DialogDescription>
                    Enter your current PIN and choose a new 4-digit PIN for your account.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Current PIN</label>
                    <div className="relative">
                      <Input
                        type={showCurrentPin ? "text" : "password"}
                        placeholder="Enter current PIN"
                        value={currentPin}
                        onChange={(e) => setCurrentPin(e.target.value)}
                        maxLength={4}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowCurrentPin(!showCurrentPin)}
                      >
                        {showCurrentPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">New PIN</label>
                    <div className="relative">
                      <Input
                        type={showNewPin ? "text" : "password"}
                        placeholder="Enter new 4-digit PIN"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        maxLength={4}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowNewPin(!showNewPin)}
                      >
                        {showNewPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Confirm New PIN</label>
                    <div className="relative">
                      <Input
                        type={showConfirmPin ? "text" : "password"}
                        placeholder="Confirm new PIN"
                        value={confirmPin}
                        onChange={(e) => setConfirmPin(e.target.value)}
                        maxLength={4}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowConfirmPin(!showConfirmPin)}
                      >
                        {showConfirmPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <Button 
                      onClick={handlePinUpdate}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                      disabled={updatePinMutation.isPending}
                    >
                      {updatePinMutation.isPending ? "Updating..." : "Update PIN"}
                    </Button>
                    <Button variant="outline" onClick={() => setShowPinDialog(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Profile Hero Section */}
        <div className="mb-8">
          <Card className="shadow-2xl border-0 overflow-hidden">
            <div className={`${getPlanColor(userProfile.plan)} p-6 md:p-8 text-white relative overflow-hidden`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-white/5">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full"></div>
              </div>
              
              <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl">
                    <span className="text-3xl md:text-4xl font-bold text-white">{userProfile.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">{userProfile.name}</h2>
                      <p className="text-white/80 font-medium text-sm md:text-base">Card #{userProfile.cardNumber}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                        <Crown className="w-3 h-3 mr-1" />
                        {userProfile.plan.toUpperCase()} Plan
                      </Badge>
                      <Badge className="bg-green-500/20 text-white border-green-300/30 px-3 py-1">
                        <Zap className="w-3 h-3 mr-1" />
                        {getPlanCashback(userProfile.plan)} Cashback
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="text-left md:text-right">
                  <p className="text-white/80 text-sm mb-1">Member Since</p>
                  <p className="text-white font-semibold text-lg">
                    {new Date(userProfile.memberSince).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                  <div className="flex items-center mt-2 text-white/80">
                    <Activity className="w-4 h-4 mr-1" />
                    <span className="text-sm">Active Member</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-green-700 font-medium">Balance</p>
                  <p className="text-lg md:text-2xl font-bold text-green-800">${userProfile.balance}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-purple-700 font-medium">Cashback</p>
                  <p className="text-lg md:text-2xl font-bold text-purple-800">${userProfile.totalCashback}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-blue-700 font-medium">Total Spent</p>
                  <p className="text-lg md:text-2xl font-bold text-blue-800">${userProfile.totalSpent}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Receipt className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-orange-700 font-medium">Orders</p>
                  <p className="text-lg md:text-2xl font-bold text-orange-800">{userProfile.transactionsCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          {/* Contact Information */}
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-lg font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <Edit className="w-4 h-4 text-white" />
                </div>
                Contact Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-medium text-sm">{userProfile.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-medium text-sm">{userProfile.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Address</p>
                  <p className="font-medium text-sm">{userProfile.address}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Dates */}
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-lg font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                Important Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {userProfile.birthday && (
                <div className="flex items-center space-x-3 p-3 bg-pink-50 rounded-lg">
                  <Cake className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-xs text-pink-700">Birthday</p>
                    <p className="font-medium text-sm">{new Date(userProfile.birthday).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
              {userProfile.anniversary && (
                <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                  <Heart className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-xs text-purple-700">Anniversary</p>
                    <p className="font-medium text-sm">{new Date(userProfile.anniversary).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-xs text-blue-700">Member Since</p>
                  <p className="font-medium text-sm">{new Date(userProfile.memberSince).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Statistics */}
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center text-lg font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-3">
                  <Target className="w-4 h-4 text-white" />
                </div>
                Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Average Spent</span>
                </div>
                <span className="font-bold text-green-800">${userProfile.averageSpent}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Total Orders</span>
                </div>
                <span className="font-bold text-blue-800">{userProfile.transactionsCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">Plan Status</span>
                </div>
                <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                  {userProfile.plan.toUpperCase()}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
              <CardTitle className="flex items-center text-xl font-bold">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                Recent Transactions
              </CardTitle>
              <Badge variant="outline" className="text-blue-600 border-blue-200 self-start sm:self-auto">
                Last 30 days
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Receipt className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions found</h3>
                <p className="text-gray-500">Your transaction history will appear here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gradient-to-r from-gray-50 to-blue-50">
                      <TableHead className="font-semibold">Date & Time</TableHead>
                      <TableHead className="font-semibold">Description</TableHead>
                      <TableHead className="font-semibold">Type</TableHead>
                      <TableHead className="text-right font-semibold">Amount</TableHead>
                      <TableHead className="text-right font-semibold">Cashback</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id} className="hover:bg-gray-50 transition-colors">
                        <TableCell>
                          <div className="text-sm">
                            <div className="font-medium">{new Date(transaction.createdAt).toLocaleDateString()}</div>
                            <div className="text-gray-500">{new Date(transaction.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{transaction.description}</div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={transaction.type === 'purchase' ? 'default' : 'secondary'}
                            className={transaction.type === 'purchase' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}
                          >
                            {transaction.type === 'purchase' ? 'Purchase' : 'Cashback'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={`font-bold ${
                            transaction.type === 'purchase' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {transaction.type === 'purchase' ? '-' : '+'}${transaction.amount}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-bold text-green-600">
                            {transaction.cashback !== "0.00" ? `+$${transaction.cashback}` : "-"}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
