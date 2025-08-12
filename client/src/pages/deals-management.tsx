import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { Percent, Plus, Trash2, Edit, Search, Filter, MoreVertical, Eye, Grid3X3, List, Calendar as CalendarIcon, Clock, DollarSign, Star } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Link } from "wouter";
import AdminSidebar from "@/components/admin/admin-sidebar";
import { Checkbox } from "@/components/ui/checkbox";
import type { Deal, DealItem, MenuItem, MenuCategory } from "@shared/schema";

interface DealItem {
  menuItemId: string;
  quantity: number;
  menuItem?: MenuItem;
}

interface Deal {
  id: string;
  name: string;
  description: string;
  items: DealItem[];
  originalPrice: number;
  dealPrice: number;
  discountPercentage: number;
  isActive: boolean;
  image?: string;
  validFrom: string;
  validTo: string;
  createdAt: string;
}

// Enhanced mock deals data with more variety
const mockDeals: Deal[] = [
  {
    id: "1",
    name: "Family Feast",
    description: "Perfect for family dinner - 4 burgers, 2 drinks, 1 pasta",
    items: [
      { menuItemId: "1", quantity: 4 },
      { menuItemId: "2", quantity: 2 },
      { menuItemId: "3", quantity: 1 },
    ],
    originalPrice: 85.5,
    dealPrice: 65.99,
    discountPercentage: 23,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Lunch Special",
    description: "Quick lunch combo - 2 sandwiches, 2 drinks, 1 dessert",
    items: [
      { menuItemId: "4", quantity: 2 },
      { menuItemId: "2", quantity: 2 },
      { menuItemId: "5", quantity: 1 },
    ],
    originalPrice: 45.75,
    dealPrice: 32.99,
    discountPercentage: 28,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-02-01",
    validTo: "2024-11-30",
    createdAt: "2024-02-10",
  },
  {
    id: "3",
    name: "Pizza Party",
    description: "Great for parties - 3 large pizzas, 4 drinks, garlic bread",
    items: [
      { menuItemId: "6", quantity: 3 },
      { menuItemId: "2", quantity: 4 },
      { menuItemId: "7", quantity: 1 },
    ],
    originalPrice: 95.25,
    dealPrice: 69.99,
    discountPercentage: 27,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-20",
  },
  {
    id: "4",
    name: "Breakfast Bundle",
    description: "Start your day right - 2 pancakes, 2 coffee, 2 eggs",
    items: [
      { menuItemId: "8", quantity: 2 },
      { menuItemId: "9", quantity: 2 },
      { menuItemId: "10", quantity: 2 },
    ],
    originalPrice: 28.5,
    dealPrice: 19.99,
    discountPercentage: 30,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-03-01",
    validTo: "2024-12-31",
    createdAt: "2024-03-05",
  },
  {
    id: "5",
    name: "Date Night",
    description: "Romantic dinner for two - 2 steaks, wine, dessert",
    items: [
      { menuItemId: "11", quantity: 2 },
      { menuItemId: "12", quantity: 1 },
      { menuItemId: "5", quantity: 1 },
    ],
    originalPrice: 125.0,
    dealPrice: 89.99,
    discountPercentage: 28,
    isActive: false,
    image: "/api/placeholder/400/300",
    validFrom: "2024-02-14",
    validTo: "2024-02-28",
    createdAt: "2024-02-01",
  },
  {
    id: "6",
    name: "Student Special",
    description: "Budget-friendly combo - burger, fries, drink",
    items: [
      { menuItemId: "1", quantity: 1 },
      { menuItemId: "13", quantity: 1 },
      { menuItemId: "2", quantity: 1 },
    ],
    originalPrice: 18.75,
    dealPrice: 12.99,
    discountPercentage: 31,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-10",
  },
  {
    id: "7",
    name: "Weekend Brunch",
    description: "Perfect weekend treat - brunch platter, mimosa, fruit",
    items: [
      { menuItemId: "14", quantity: 1 },
      { menuItemId: "15", quantity: 1 },
      { menuItemId: "16", quantity: 1 },
    ],
    originalPrice: 38.5,
    dealPrice: 27.99,
    discountPercentage: 27,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-25",
  },
  {
    id: "8",
    name: "Game Day Special",
    description: "Sports viewing combo - wings, nachos, beer bucket",
    items: [
      { menuItemId: "17", quantity: 1 },
      { menuItemId: "18", quantity: 1 },
      { menuItemId: "19", quantity: 1 },
    ],
    originalPrice: 55.25,
    dealPrice: 39.99,
    discountPercentage: 28,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-30",
  },
  {
    id: "9",
    name: "Healthy Choice",
    description: "Nutritious combo - salad, grilled chicken, smoothie",
    items: [
      { menuItemId: "20", quantity: 1 },
      { menuItemId: "21", quantity: 1 },
      { menuItemId: "22", quantity: 1 },
    ],
    originalPrice: 32.75,
    dealPrice: 24.99,
    discountPercentage: 24,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-02-15",
  },
  {
    id: "10",
    name: "Sweet Tooth",
    description: "Dessert lover's dream - cake, ice cream, coffee",
    items: [
      { menuItemId: "23", quantity: 1 },
      { menuItemId: "24", quantity: 1 },
      { menuItemId: "9", quantity: 1 },
    ],
    originalPrice: 22.5,
    dealPrice: 16.99,
    discountPercentage: 24,
    isActive: false,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-06-30",
    createdAt: "2024-01-05",
  },
  {
    id: "11",
    name: "Office Catering",
    description: "Perfect for meetings - sandwiches, salads, drinks for 10",
    items: [
      { menuItemId: "4", quantity: 10 },
      { menuItemId: "20", quantity: 5 },
      { menuItemId: "2", quantity: 10 },
    ],
    originalPrice: 185.5,
    dealPrice: 139.99,
    discountPercentage: 25,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-02-20",
  },
  {
    id: "12",
    name: "Kids Happy Meal",
    description: "Fun for kids - mini burger, fries, juice, toy",
    items: [
      { menuItemId: "25", quantity: 1 },
      { menuItemId: "13", quantity: 1 },
      { menuItemId: "26", quantity: 1 },
    ],
    originalPrice: 15.25,
    dealPrice: 9.99,
    discountPercentage: 34,
    isActive: true,
    image: "/api/placeholder/400/300",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    createdAt: "2024-01-12",
  },
];

export default function DealsManagementPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const itemsPerPage = 8; // 4 cols x 2 rows

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    dealPrice: "",
    discountPercentage: "",
    image: "",
    isActive: true,
    validFrom: "",
    validTo: "",
  });
  const [selectedItems, setSelectedItems] = useState<DealItem[]>([]);
  const [showItemSelector, setShowItemSelector] = useState(false);
  const [itemSearchTerm, setItemSearchTerm] = useState("");

  // Calendar state for date pickers
  const [validFromDate, setValidFromDate] = useState<Date | undefined>(undefined);
  const [validToDate, setValidToDate] = useState<Date | undefined>(undefined);


  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: deals = mockDeals } = useQuery<Deal[]>({
    queryKey: ["/api/deals"],
    initialData: mockDeals,
  });

  const { data: menuItems = [] } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu-items"],
  });

  const { data: categories = [] } = useQuery<MenuCategory[]>({
    queryKey: ["/api/categories"],
  });

  const createDealMutation = useMutation({
    mutationFn: async (data: any) => {
      console.log("Creating deal:", data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deals"] });
      toast({ title: "Success", description: "Deal created successfully" });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create deal",
        variant: "destructive",
      });
    },
  });

  const updateDealMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      console.log("Updating deal:", id, data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deals"] });
      toast({ title: "Success", description: "Deal updated successfully" });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update deal",
        variant: "destructive",
      });
    },
  });

  const deleteDealMutation = useMutation({
    mutationFn: async (id: string) => {
      console.log("Deleting deal:", id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deals"] });
      toast({ title: "Success", description: "Deal deleted successfully" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete deal",
        variant: "destructive",
      });
    },
  });

  // Filter and sort deals
  const filteredAndSortedDeals = deals
    .filter((deal: Deal) => {
      const matchesSearch =
        deal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        deal.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && deal.isActive) ||
        (statusFilter === "inactive" && !deal.isActive);
      return matchesSearch && matchesStatus;
    })
    .sort((a: Deal, b: Deal) => {
      let comparison = 0;
      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "discount":
          comparison = a.discountPercentage - b.discountPercentage;
          break;
        case "price":
          comparison = a.dealPrice - b.dealPrice;
          break;
        case "created":
          comparison =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        default:
          return 0;
      }
      return sortOrder === "desc" ? -comparison : comparison;
    });

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedDeals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentDeals = filteredAndSortedDeals.slice(startIndex, endIndex);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      dealPrice: "",
      discountPercentage: "",
      image: "",
      isActive: true,
      validFrom: "",
      validTo: "",
    });
    setSelectedItems([]);
    setEditingDeal(null);
    setItemSearchTerm("");
    setValidFromDate(undefined);
    setValidToDate(undefined);
  };

  const handleEdit = (deal: Deal) => {
    setEditingDeal(deal);
    setFormData({
      name: deal.name,
      description: deal.description,
      dealPrice: deal.dealPrice.toString(),
      discountPercentage: deal.discountPercentage.toString(),
      image: deal.image || "",
      isActive: deal.isActive,
      validFrom: deal.validFrom,
      validTo: deal.validTo,
    });
    setSelectedItems(deal.items);
    // Set calendar dates from deal data
    setValidFromDate(new Date(deal.validFrom));
    setValidToDate(new Date(deal.validTo));
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.dealPrice ||
      selectedItems.length === 0
    ) {
      toast({
        title: "Error",
        description: "Please fill in required fields (Name, Price) and select items",
        variant: "destructive",
      });
      return;
    }

    const dealPrice = parseFloat(formData.dealPrice);
    if (isNaN(dealPrice) || dealPrice <= 0) {
      toast({
        title: "Error",
        description: "Please enter a valid deal price",
        variant: "destructive",
      });
      return;
    }

    const originalPrice = selectedItems.reduce((sum, item) => {
      const menuItem = menuItems.find((m) => m.id === item.menuItemId);
      return sum + (menuItem ? Number(menuItem.price) * item.quantity : 0);
    }, 0);

    const discountPercentage =
      originalPrice > 0
        ? ((originalPrice - dealPrice) / originalPrice) * 100
        : 0;

    const data = {
      ...formData,
      dealPrice: dealPrice,
      originalPrice,
      discountPercentage: Math.round(discountPercentage),
      items: selectedItems,
      validFrom: validFromDate ? validFromDate.toISOString().split("T")[0] : "",
      validTo: validToDate ? validToDate.toISOString().split("T")[0] : "",
      createdAt:
        editingDeal?.createdAt || new Date().toISOString().split("T")[0],
    };

    if (editingDeal) {
      updateDealMutation.mutate({ id: editingDeal.id, data });
    } else {
      createDealMutation.mutate(data);
    }
  };

  const addItemToDeal = (menuItem: MenuItem, quantity: number) => {
    setSelectedItems((prev) => {
      const existingItem = prev.find((item) => item.menuItemId === menuItem.id);
      if (existingItem) {
        return prev
          .map((item) =>
            item.menuItemId === menuItem.id
              ? { ...item, quantity: Math.max(0, quantity), menuItem }
              : item,
          )
          .filter((item) => item.quantity > 0);
      } else if (quantity > 0) {
        return [...prev, { menuItemId: menuItem.id, quantity, menuItem }];
      }
      return prev;
    });
  };

  const removeItemFromDeal = (menuItemId: string) => {
    setSelectedItems((prev) =>
      prev.filter((item) => item.menuItemId !== menuItemId),
    );
  };

  const calculateOriginalPrice = () => {
    return selectedItems.reduce((sum, item) => {
      const menuItem = menuItems.find((m) => m.id === item.menuItemId);
      return sum + (menuItem ? Number(menuItem.price) * item.quantity : 0);
    }, 0);
  };

  const navigationItems = [
    { label: "Admin Dashboard", href: "/admin", icon: Home },
    { label: "Members Management", href: "/members-management", icon: Users },
    { label: "Cards Management", href: "/cards-management", icon: CreditCard },
    {
      label: "Inventory Management",
      href: "/inventory-management",
      icon: Package,
    },
    { label: "Deals Management", href: "/deals-management", icon: Percent },
    { label: "Sales History", href: "/records-management", icon: FileText },
    {
      label: "Analytics & Reports",
      href: "/analytics-dashboard",
      icon: BarChart3,
    },
    { label: "System Settings", href: "/settings-management", icon: Settings },
  ];

  const systemActions = [
    {
      label: "Lock Screen",
      icon: Lock,
      action: () => {
        console.log("Lock screen");
        setIsOffCanvasOpen(false);
      },
      variant: "secondary" as const,
    },
    {
      label: "Logout",
      icon: LogOut,
      action: () => {
        window.location.reload();
        setIsOffCanvasOpen(false);
      },
      variant: "destructive" as const,
    },
  ];

  const totalDeals = deals.length;
  const activeDeals = deals.filter((d) => d.isActive).length;
  const avgDiscount =
    deals.length > 0
      ? deals.reduce((sum, d) => sum + d.discountPercentage, 0) / deals.length
      : 0;
  const totalSavings = deals.reduce(
    (sum, d) => sum + (d.originalPrice - d.dealPrice),
    0,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Modern Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="navbar-responsive h-16">
            <div className="flex items-center space-x-4">
              <Sheet open={isOffCanvasOpen} onOpenChange={setIsOffCanvasOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-gray-100 rounded-full"
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-80 p-0 border-0 flex flex-col"
                >
                  <SheetHeader className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white border-b border-slate-700">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <BarChart3 className="text-white w-5 h-5" />
                      </div>
                      <div>
                        <SheetTitle className="text-white text-xl font-semibold">
                          RestoCash
                        </SheetTitle>
                        <p className="text-slate-300 text-sm">
                          Admin Dashboard
                        </p>
                      </div>
                    </div>
                  </SheetHeader>

                  <div className="flex-1 bg-white overflow-y-auto">
                    <div className="p-4">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Navigation
                      </h3>
                      <div className="space-y-1">
                        {navigationItems.map((item, index) => {
                          const IconComponent = item.icon;
                          const isActive = item.href === "/deals-management";

                          return (
                            <Link key={index} href={item.href}>
                              <div
                                onClick={() => setIsOffCanvasOpen(false)}
                                className={`group flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer ${
                                  isActive
                                    ? "bg-blue-50 border-l-4 border-blue-600"
                                    : "hover:bg-gray-50"
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  <div
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                      isActive
                                        ? "bg-blue-100"
                                        : "bg-gray-100 group-hover:bg-blue-100"
                                    }`}
                                  >
                                    <IconComponent
                                      className={`w-4 h-4 transition-colors ${
                                        isActive
                                          ? "text-blue-600"
                                          : "text-gray-600 group-hover:text-blue-600"
                                      }`}
                                    />
                                  </div>
                                  <span
                                    className={`font-medium text-sm transition-colors ${
                                      isActive
                                        ? "text-blue-700"
                                        : "text-gray-700 group-hover:text-blue-700"
                                    }`}
                                  >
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

                    <div className="p-4 border-t border-gray-100">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        System
                      </h3>
                      <div className="space-y-1">
                        {systemActions.map((item, index) => {
                          const IconComponent = item.icon;

                          return (
                            <button
                              key={index}
                              onClick={item.action}
                              className={`group w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                                item.variant === "destructive"
                                  ? "hover:bg-red-50"
                                  : "hover:bg-orange-50"
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                    item.variant === "destructive"
                                      ? "bg-red-100 group-hover:bg-red-200"
                                      : "bg-orange-100 group-hover:bg-orange-200"
                                  }`}
                                >
                                  <IconComponent
                                    className={`w-4 h-4 transition-colors ${
                                      item.variant === "destructive"
                                        ? "text-red-600"
                                        : "text-orange-600"
                                    }`}
                                  />
                                </div>
                                <span
                                  className={`font-medium text-sm transition-colors ${
                                    item.variant === "destructive"
                                      ? "text-gray-700 group-hover:text-red-700"
                                      : "text-gray-700 group-hover:text-orange-700"
                                  }`}
                                >
                                  {item.label}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 border-t border-gray-200">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-1">
                        <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                          <BarChart3 className="text-white w-3 h-3" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          RestoCash Admin
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Version 2.0.0 • © 2024
                      </p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>

              <div className="navbar-title">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg lg:hidden">
                    <Percent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      Deals Management
                    </h1>
                    <p className="text-sm text-gray-500">
                      Create and manage special deals
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="navbar-actions">
              <div className="hidden lg:flex items-center space-x-2 bg-gray-100 rounded-full p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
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

              <div className="flex lg:hidden items-center space-x-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className="rounded-full w-8 h-8"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className="rounded-full w-8 h-8"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    onClick={resetForm}
                    size="sm"
                    className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 shadow-lg"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    <span className="hidden-mobile">New Deal</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-gradient-to-br from-white via-slate-50 to-blue-50">
                  <DialogHeader className="pb-6 border-b border-gray-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <Percent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          {editingDeal ? "Edit Deal" : "Create New Deal"}
                        </DialogTitle>
                        <DialogDescription className="text-gray-600 mt-1">
                          {editingDeal
                            ? "Update the details of this deal."
                            : "Design an attractive deal by combining menu items with special pricing."}
                        </DialogDescription>
                      </div>
                    </div>
                  </DialogHeader>

                  <form onSubmit={handleSubmit} className="space-y-8 pt-6">
                    {/* Basic Information Section */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        Basic Information
                      </h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label
                            htmlFor="name"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Deal Name *
                          </Label>
                          <Input
                            id="name"
                            placeholder="e.g., Family Feast Deal"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="border-gray-200 focus:border-purple-500 focus:ring-purple-500 h-12 text-base"
                            required
                          />
                        </div>
                        <div className="space-y-3">
                          <Label
                            htmlFor="dealPrice"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Deal Price ($) *
                          </Label>
                          <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                              id="dealPrice"
                              type="number"
                              step="0.01"
                              min="0"
                              placeholder="0.00"
                              value={formData.dealPrice}
                              onChange={(e) => {
                                setFormData({
                                  ...formData,
                                  dealPrice: e.target.value,
                                });
                                // Auto-calculate discount when price changes
                                const originalPrice = calculateOriginalPrice();
                                const dealPrice =
                                  parseFloat(e.target.value) || 0;
                                const discount =
                                  originalPrice > 0
                                    ? ((originalPrice - dealPrice) /
                                        originalPrice) *
                                      100
                                    : 0;
                                setFormData((prev) => ({
                                  ...prev,
                                  dealPrice: e.target.value,
                                  discountPercentage: Math.max(
                                    0,
                                    discount,
                                  ).toFixed(0),
                                }));
                              }}
                              className="border-gray-200 focus:border-purple-500 focus:ring-purple-500 h-12 text-base pl-10"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 space-y-3">
                        <Label
                          htmlFor="description"
                          className="text-sm font-semibold text-gray-700"
                        >
                          Description
                        </Label>
                        <Textarea
                          id="description"
                          placeholder="Describe your amazing deal..."
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          className="border-gray-200 focus:border-purple-500 focus:ring-purple-500 min-h-[120px] text-base resize-none"
                        />
                      </div>
                    </div>

                    {/* Deal Items Section */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                            <ShoppingCart className="w-4 h-4 text-green-600" />
                          </div>
                          Deal Items *
                        </h3>
                        <Dialog
                          open={showItemSelector}
                          onOpenChange={setShowItemSelector}
                        >
                          <DialogTrigger asChild>
                            <Button
                              type="button"
                              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg"
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Add Items
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-white via-slate-50 to-green-50 flex flex-col">
                            <DialogHeader className="pb-4 border-b border-gray-200 flex-shrink-0">
                              <DialogTitle className="text-xl font-bold flex items-center">
                                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                                  <Search className="w-4 h-4 text-white" />
                                </div>
                                Select Menu Items
                              </DialogTitle>
                              <DialogDescription>
                                Choose items to include in this deal
                              </DialogDescription>
                            </DialogHeader>

                            <div className="flex-1 flex flex-col space-y-4 min-h-0">
                              <div className="relative flex-shrink-0">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <Input
                                  placeholder="Search menu items..."
                                  value={itemSearchTerm}
                                  onChange={(e) => setItemSearchTerm(e.target.value)}
                                  className="pl-10 h-12 border-gray-200 focus:border-green-500"
                                />
                              </div>

                              <div className="flex-1 overflow-y-auto space-y-3 min-h-0">
                                {menuItems
                                  .filter((item) =>
                                    item.name.toLowerCase().includes(itemSearchTerm.toLowerCase()) ||
                                    item.description?.toLowerCase().includes(itemSearchTerm.toLowerCase())
                                  )
                                  .map((item) => {
                                  const currentQuantity =
                                    selectedItems.find(
                                      (si) => si.menuItemId === item.id,
                                    )?.quantity || 0;
                                  return (
                                    <div
                                      key={item.id}
                                      className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white hover:border-green-300 hover:shadow-md transition-all duration-200"
                                    >
                                      <div className="flex-1">
                                        <div className="flex items-center space-x-3">
                                          <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-200 rounded-lg flex items-center justify-center">
                                            <Package className="w-6 h-6 text-green-600" />
                                          </div>
                                          <div>
                                            <h4 className="font-semibold text-gray-900">
                                              {item.name}
                                            </h4>
                                            <p className="text-green-600 font-medium">
                                              ${Number(item.price).toFixed(2)}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="flex items-center space-x-3">
                                        <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
                                          <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="w-8 h-8 p-0 hover:bg-red-100 hover:text-red-600"
                                            onClick={() =>
                                              addItemToDeal(
                                                item,
                                                Math.max(
                                                  0,
                                                  currentQuantity - 1,
                                                ),
                                              )
                                            }
                                          >
                                            -
                                          </Button>
                                          <span className="w-12 text-center font-medium">
                                            {currentQuantity}
                                          </span>
                                          <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="w-8 h-8 p-0 hover:bg-green-100 hover:text-green-600"
                                            onClick={() =>
                                              addItemToDeal(
                                                item,
                                                currentQuantity + 1,
                                              )
                                            }
                                          >
                                            +
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                            <div className="flex justify-end pt-4 border-t border-gray-200 flex-shrink-0">
                              <Button
                                onClick={() => {
                                  setShowItemSelector(false);
                                  setItemSearchTerm("");
                                }}
                                className="bg-gradient-to-r from-green-500 to-emerald-600"
                              >
                                Done Adding Items
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>

                      {selectedItems.length > 0 ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {selectedItems.map((item) => {
                              const menuItem = menuItems.find(
                                (m) => m.id === item.menuItemId,
                              );
                              return (
                                <div
                                  key={item.menuItemId}
                                  className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200"
                                >
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-2">
                                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <Package className="w-4 h-4 text-purple-600" />
                                      </div>
                                      <div>
                                        <h4 className="font-semibold text-gray-900 text-sm">
                                          {menuItem?.name}
                                        </h4>
                                        <p className="text-xs text-gray-500">
                                          $
                                          {Number(menuItem?.price || 0).toFixed(
                                            2,
                                          )}{" "}
                                          each
                                        </p>
                                      </div>
                                    </div>
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      className="text-red-500 hover:text-red-700 hover:bg-red-50 w-8 h-8 p-0"
                                      onClick={() =>
                                        removeItemFromDeal(item.menuItemId)
                                      }
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">
                                      Quantity: {item.quantity}
                                    </span>
                                    <span className="text-sm font-semibold text-purple-600">
                                      $
                                      {(
                                        Number(menuItem?.price || 0) *
                                        item.quantity
                                      ).toFixed(2)}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                              <div className="space-y-2">
                                <p className="text-sm font-medium text-gray-600">
                                  Original Price
                                </p>
                                <p className="text-2xl font-bold text-gray-500 line-through">
                                  ${calculateOriginalPrice().toFixed(2)}
                                </p>
                              </div>
                              <div className="space-y-2">
                                <p className="text-sm font-medium text-gray-600">
                                  Deal Price
                                </p>
                                <p className="text-2xl font-bold text-purple-600">
                                  ${formData.dealPrice || "0.00"}
                                </p>
                              </div>
                              <div className="space-y-2">
                                <p className="text-sm font-medium text-gray-600">
                                  You Save
                                </p>
                                <p className="text-2xl font-bold text-green-600">
                                  $
                                  {(
                                    calculateOriginalPrice() -
                                    parseFloat(formData.dealPrice || "0")
                                  ).toFixed(2)}
                                </p>
                                <Badge className="bg-green-100 text-green-800">
                                  {calculateOriginalPrice() > 0
                                    ? (
                                        ((calculateOriginalPrice() -
                                          parseFloat(
                                            formData.dealPrice || "0",
                                          )) /
                                          calculateOriginalPrice()) *
                                        100
                                      ).toFixed(0)
                                    : 0}
                                  % OFF
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                          <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600 mb-2">
                            No items selected yet
                          </p>
                          <p className="text-sm text-gray-500">
                            Click "Add Items" to start building your deal
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Deal Settings Section */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                          <Settings className="w-4 h-4 text-orange-600" />
                        </div>
                        Deal Settings
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-3">
                          <Label
                            htmlFor="validFrom"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Valid From
                          </Label>
                          <Dialog open={!!validFromDate} onOpenChange={(open) => !open && setValidFromDate(validFromDate)}>
                            <DialogTrigger asChild>
                              <Button variant="outline" className="w-full justify-start h-12 border-gray-200 focus:border-orange-500">
                                {validFromDate ? validFromDate.toLocaleDateString() : "Select start date"}
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] p-0 border-0 bg-transparent shadow-none">
                              <Calendar
                                mode="single"
                                selected={validFromDate}
                                onSelect={(date) => {
                                  setValidFromDate(date);
                                  setFormData(prev => ({ ...prev, validFrom: date ? date.toISOString().split("T")[0] : "" }));
                                  if(date && validToDate && date > validToDate) {
                                    setValidToDate(undefined)
                                    setFormData(prev => ({ ...prev, validTo: "" }))
                                  }
                                }}
                                initialFocus
                              />
                            </DialogContent>
                          </Dialog>
                        </div>
                        <div className="space-y-3">
                          <Label
                            htmlFor="validTo"
                            className="text-sm font-semibold text-gray-700"
                          >
                            Valid To
                          </Label>
                          <Dialog open={!!validToDate} onOpenChange={(open) => !open && setValidToDate(validToDate)}>
                            <DialogTrigger asChild>
                              <Button variant="outline" className="w-full justify-start h-12 border-gray-200 focus:border-orange-500">
                                {validToDate ? validToDate.toLocaleDateString() : "Select end date"}
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] p-0 border-0 bg-transparent shadow-none">
                              <Calendar
                                mode="single"
                                selected={validToDate}
                                onSelect={(date) => {
                                  setValidToDate(date);
                                  setFormData(prev => ({ ...prev, validTo: date ? date.toISOString().split("T")[0] : "" }));
                                }}
                                initialFocus
                                disabled={(date) => validFromDate ? date < validFromDate : false}
                              />
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <Label
                          htmlFor="image"
                          className="text-sm font-semibold text-gray-700"
                        >
                          Deal Image URL
                        </Label>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                          <div className="lg:col-span-2">
                            <Input
                              id="image"
                              placeholder="https://example.com/deal-image.jpg"
                              value={formData.image}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  image: e.target.value,
                                })
                              }
                              className="border-gray-200 focus:border-orange-500 focus:ring-orange-500 h-12"
                            />
                          </div>
                          <div className="relative">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onload = (event) => {
                                    setFormData({
                                      ...formData,
                                      image: event.target?.result as string,
                                    });
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              id="imageFile"
                            />
                            <label
                              htmlFor="imageFile"
                              className="flex items-center justify-center p-3 h-12 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center space-x-2">
                                <Plus className="w-4 h-4 text-gray-600" />
                                <span className="text-sm text-gray-600">Upload Image</span>
                              </div>
                            </label>
                          </div>
                        </div>
                        {formData.image && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 mb-2">
                              Preview:
                            </p>
                            <div className="w-32 h-20 bg-gray-200 rounded-lg overflow-hidden">
                              <img
                                src={formData.image}
                                alt="Deal preview"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src =
                                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60' viewBox='0 0 100 60'%3E%3Crect width='100' height='60' fill='%23f3f4f6'/%3E%3Ctext x='50' y='35' text-anchor='middle' fill='%236b7280' font-size='12'%3EImage%3C/text%3E%3C/svg%3E";
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                        <Switch
                          id="active"
                          checked={formData.isActive}
                          onCheckedChange={(checked) =>
                            setFormData({ ...formData, isActive: checked })
                          }
                          className="data-[state=checked]:bg-green-500"
                        />
                        <div className="flex-1">
                          <Label
                            htmlFor="active"
                            className="text-sm font-semibold cursor-pointer text-gray-900"
                          >
                            Deal Status
                          </Label>
                          <p className="text-xs text-gray-600 mt-1">
                            {formData.isActive
                              ? "Deal is active and available to customers"
                              : "Deal is inactive and hidden from customers"}
                          </p>
                        </div>
                        <Badge
                          variant={formData.isActive ? "default" : "secondary"}
                          className={
                            formData.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }
                        >
                          {formData.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsDialogOpen(false)}
                        className="px-8 h-12"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={
                          createDealMutation.isPending ||
                          updateDealMutation.isPending ||
                          selectedItems.length === 0
                        }
                        className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 shadow-lg px-8 h-12"
                      >
                        {createDealMutation.isPending ||
                        updateDealMutation.isPending ? (
                          <div className="flex items-center">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Saving...
                          </div>
                        ) : (
                          <>
                            {editingDeal ? "Update Deal" : "Create Deal"}
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container-responsive prevent-mobile-scroll py-4 sm:py-6 lg:py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">
                    Total Deals
                  </p>
                  <p className="text-3xl font-bold">{totalDeals}</p>
                  <p className="text-purple-200 text-xs mt-1">Created deals</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Percent className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">
                    Active Deals
                  </p>
                  <p className="text-3xl font-bold">{activeDeals}</p>
                  <p className="text-green-200 text-xs mt-1">
                    Currently running
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">
                    Avg Discount
                  </p>
                  <p className="text-3xl font-bold">
                    {avgDiscount.toFixed(0)}%
                  </p>
                  <p className="text-blue-200 text-xs mt-1">Discount rate</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white transform hover:scale-105 transition-transform duration-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">
                    Total Savings
                  </p>
                  <p className="text-3xl font-bold">
                    ${totalSavings.toFixed(0)}
                  </p>
                  <p className="text-orange-200 text-xs mt-1">
                    Customer savings
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search, Filter and Sort */}
        <Card className="mb-6 shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <Input
                    placeholder="Search deals by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 sm:pl-10 border-gray-300 focus:border-blue-500 h-10 sm:h-11 text-sm sm:text-base"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[140px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Deals</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={`${sortBy}-${sortOrder}`}
                  onValueChange={(value) => {
                    const [field, order] = value.split("-");
                    setSortBy(field);
                    setSortOrder(order as "asc" | "desc");
                  }}
                >
                  <SelectTrigger className="w-full sm:w-[140px]">
                    <ArrowUpDown className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name-asc">Name A-Z</SelectItem>
                    <SelectItem value="name-desc">Name Z-A</SelectItem>
                    <SelectItem value="discount-desc">
                      Highest Discount
                    </SelectItem>
                    <SelectItem value="discount-asc">
                      Lowest Discount
                    </SelectItem>
                    <SelectItem value="price-asc">Price Low-High</SelectItem>
                    <SelectItem value="price-desc">Price High-Low</SelectItem>
                    <SelectItem value="created-desc">Newest First</SelectItem>
                    <SelectItem value="created-asc">Oldest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deals Display */}
        {viewMode === "grid" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {currentDeals.map((deal) => (
                <Card
                  key={deal.id}
                  className="group overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 shadow-lg"
                >
                  <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-200 overflow-hidden relative">
                    {deal.image && deal.image !== "/api/placeholder/400/300" ? (
                      <img
                        src={deal.image}
                        alt={deal.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = "none";
                          target.parentElement
                            ?.querySelector(".fallback-icon")
                            ?.classList.remove("hidden");
                        }}
                      />
                    ) : null}
                    <div
                      className={`w-full h-full bg-gradient-to-br from-purple-100 to-pink-200 flex items-center justify-center fallback-icon ${deal.image && deal.image !== "/api/placeholder/400/300" ? "hidden" : ""}`}
                    >
                      <Percent className="w-12 h-12 text-purple-400" />
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge
                        variant={deal.isActive ? "default" : "destructive"}
                        className="shadow-md"
                      >
                        {deal.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-red-500 text-white shadow-md">
                        {deal.discountPercentage}% OFF
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="mb-3">
                      <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                        {deal.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {deal.description}
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500 line-through">
                            ${deal.originalPrice.toFixed(2)}
                          </span>
                          <span className="text-2xl font-bold text-purple-600">
                            ${deal.dealPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="text-sm text-green-600 font-medium">
                          You save $
                          {(deal.originalPrice - deal.dealPrice).toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        {deal.items.length} items included
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(deal)}
                          className="hover:bg-purple-50 hover:text-purple-600 border-gray-300"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="hover:bg-red-50 hover:text-red-600 border-gray-300"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Deal</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{deal.name}"?
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  deleteDealMutation.mutate(deal.id)
                                }
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) setCurrentPage(currentPage - 1);
                        }}
                        className={
                          currentPage <= 1
                            ? "pointer-events-none opacity-50"
                            : ""
                        }
                      />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setCurrentPage(page);
                            }}
                            isActive={currentPage === page}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ),
                    )}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages)
                            setCurrentPage(currentPage + 1);
                        }}
                        className={
                          currentPage >= totalPages
                            ? "pointer-events-none opacity-50"
                            : ""
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        ) : (
          <>
            <Card className="shadow-lg border-0">
              <CardContent className="p-0">
                <div className="table-responsive">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Deal
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Items
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Original Price
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Deal Price
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Discount
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Status
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {currentDeals.map((deal) => (
                        <tr
                          key={deal.id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-purple-100 rounded-lg overflow-hidden flex-shrink-0">
                                {deal.image &&
                                deal.image !== "/api/placeholder/400/300" ? (
                                  <img
                                    src={deal.image}
                                    alt={deal.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      const target = e.currentTarget;
                                      target.style.display = "none";
                                      target.parentElement
                                        ?.querySelector(".fallback-icon")
                                        ?.classList.remove("hidden");
                                    }}
                                  />
                                ) : null}
                                <div
                                  className={`w-full h-full flex items-center justify-center fallback-icon ${deal.image && deal.image !== "/api/placeholder/400/300" ? "hidden" : ""}`}
                                >
                                  <Percent className="w-5 h-5 text-purple-400" />
                                </div>
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-gray-900 truncate">
                                  {deal.name}
                                </p>
                                <p className="text-sm text-gray-500 truncate">
                                  {deal.description}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {deal.items.length} items
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 line-through">
                            ${deal.originalPrice.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-purple-600">
                            ${deal.dealPrice.toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <Badge className="bg-red-100 text-red-800">
                              {deal.discountPercentage}% OFF
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <Badge
                              variant={
                                deal.isActive ? "default" : "destructive"
                              }
                            >
                              {deal.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <div className="action-buttons">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEdit(deal)}
                                className="hover:bg-purple-50 hover:text-purple-600"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>

                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="hover:bg-red-50 hover:text-red-600"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>
                                      Delete Deal
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "
                                      {deal.name}"? This action cannot be
                                      undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>
                                      Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() =>
                                        deleteDealMutation.mutate(deal.id)
                                      }
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Pagination for list view */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) setCurrentPage(currentPage - 1);
                        }}
                        className={
                          currentPage <= 1
                            ? "pointer-events-none opacity-50"
                            : ""
                        }
                      />
                    </PaginationItem>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setCurrentPage(page);
                            }}
                            isActive={currentPage === page}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ),
                    )}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages)
                            setCurrentPage(currentPage + 1);
                        }}
                        className={
                          currentPage >= totalPages
                            ? "pointer-events-none opacity-50"
                            : ""
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {filteredAndSortedDeals.length === 0 && (
          <Card className="shadow-lg border-0">
            <CardContent className="text-center py-16">
              <Percent className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No deals found
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filters to find what you're looking for."
                  : "Get started by creating your first deal with special pricing."}
              </p>
              {!searchTerm && statusFilter === "all" && (
                <Button
                  onClick={() => {
                    resetForm();
                    setIsDialogOpen(true);
                  }}
                  className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Deal
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}