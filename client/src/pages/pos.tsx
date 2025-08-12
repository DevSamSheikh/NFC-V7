
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, ShoppingCart, Settings, Menu, ChevronDown, ChevronUp, X, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "wouter";
import type { MenuItem, Member, OrderItem, MenuCategory } from "@shared/schema";
import InvoicePanel from "@/components/pos/invoice-panel";
import NFCScannerModal from "@/components/pos/nfc-scanner-modal";

export default function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [scannedMember, setScannedMember] = useState<Member | null>(null);
  const [isPinValidated, setIsPinValidated] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [showDeals, setShowDeals] = useState(true);
  const [selectedDeal, setSelectedDeal] = useState<any>(null);
  const [showDealModal, setShowDealModal] = useState(false);

  const { data: categories = [] } = useQuery<MenuCategory[]>({
    queryKey: ["/api/categories"],
  });

  const { data: allMenuItems = [] } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu-items"],
  });

  // Enhanced deals data with proper structure
  const deals = [
    { 
      id: "1", 
      name: "Morning Special", 
      discount: "20%", 
      itemsCount: 3, 
      price: 15.99, 
      originalPrice: 19.99,
      description: "Perfect breakfast combo to start your day",
      items: ["Coffee", "Croissant", "Fresh Orange Juice"],
      icon: "🌅"
    },
    { 
      id: "2", 
      name: "Lunch Combo", 
      discount: "15%", 
      itemsCount: 4, 
      price: 22.50, 
      originalPrice: 26.50,
      description: "Complete lunch meal for busy professionals",
      items: ["Main Course", "Side Dish", "Drink", "Dessert"],
      icon: "🍽️"
    },
    { 
      id: "3", 
      name: "Family Pack", 
      discount: "25%", 
      itemsCount: 6, 
      price: 45.99, 
      originalPrice: 61.99,
      description: "Perfect for family dining experience",
      items: ["2 Main Courses", "2 Side Dishes", "2 Drinks"],
      icon: "👨‍👩‍👧‍👦"
    },
    { 
      id: "4", 
      name: "Student Deal", 
      discount: "30%", 
      itemsCount: 2, 
      price: 12.99, 
      originalPrice: 18.99,
      description: "Budget-friendly option for students",
      items: ["Sandwich", "Drink"],
      icon: "🎓"
    },
    { 
      id: "5", 
      name: "Happy Hour", 
      discount: "40%", 
      itemsCount: 5, 
      price: 28.99, 
      originalPrice: 48.99,
      description: "Special evening appetizer selection",
      items: ["3 Appetizers", "2 Beverages"],
      icon: "🍻"
    },
    { 
      id: "6", 
      name: "Weekend Brunch", 
      discount: "18%", 
      itemsCount: 4, 
      price: 32.99, 
      originalPrice: 40.99,
      description: "Relaxing weekend brunch experience",
      items: ["Brunch Special", "Coffee", "Juice", "Pastry"],
      icon: "🥞"
    },
  ];

  const filteredMenuItems = allMenuItems.filter(item => {
    const matchesSearch = !searchTerm ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = !selectedCategory || item.categoryId === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const addToCart = (menuItem: MenuItem) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.menuItemId === menuItem.id);
      if (existingItem) {
        return prev.map(item =>
          item.menuItemId === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, {
          menuItemId: menuItem.id,
          quantity: 1,
          notes: ""
        }];
      }
    });
  };

  const updateCartItem = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => item.menuItemId !== itemId));
    } else {
      setCartItems(prev => prev.map(item =>
        item.menuItemId === itemId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const removeCartItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.menuItemId !== itemId));
  };

  const getCartQuantity = (menuItemId: string) => {
    const item = cartItems.find(item => item.menuItemId === menuItemId);
    return item ? item.quantity : 0;
  };

  const handleScanCard = () => {
    setShowScanModal(true);
  };

  const handleMemberScanned = (member: Member) => {
    setScannedMember(member);
    setIsPinValidated(false);
    setShowScanModal(false);
  };

  const handlePinValidated = () => {
    setIsPinValidated(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setScannedMember(null);
    setIsPinValidated(false);
  };

  const handleLoadHeldOrder = (heldOrder: any) => {
    setCartItems(heldOrder.items);
    if (heldOrder.member) {
      setScannedMember(heldOrder.member);
      setIsPinValidated(true);
    }
  };

  const handleDealClick = (deal: any) => {
    setSelectedDeal(deal);
    setShowDealModal(true);
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* Top Bar */}
      <header className="bg-white border-b shadow-sm flex-shrink-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">RestoCash POS</h1>
                <p className="text-sm text-gray-500">Point of Sale System</p>
              </div>
            </div>
          </div>

          {/* Center Section - Search */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-50 border-gray-200 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <div className="text-right bg-gray-50 rounded-lg px-4 py-2 border">
              <div className="text-lg font-bold text-gray-800">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div className="text-sm text-gray-500">
                {new Date().toLocaleDateString()}
              </div>
            </div>

            <Link href="/admin">
              <Button variant="outline" className="bg-white">
                <Settings className="w-4 h-4 mr-2" />
                Admin
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left Sidebar - Categories */}
        <aside className="w-20 bg-white border-r shadow-sm flex flex-col flex-shrink-0">
          <div className="flex-1 py-6 space-y-4 overflow-y-auto">
            <button
              onClick={() => setSelectedCategory("")}
              className={`w-full flex flex-col items-center p-3 rounded-xl mx-2 transition-all duration-200 ${
                selectedCategory === ""
                  ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
            >
              <Menu className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">All</span>
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full flex flex-col items-center p-3 rounded-xl mx-2 transition-all duration-200 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
                title={category.name}
              >
                <i className={`${category.icon || 'fas fa-utensils'} text-lg mb-1`}></i>
                <span className="text-xs font-medium text-center leading-tight">
                  {category.name.substring(0, 6)}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Middle Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden bg-gray-50">
          {/* Toggleable Deals Section */}
          <div className={`bg-white border-b shadow-sm flex-shrink-0 transition-all duration-300 ${showDeals ? 'h-52' : 'h-16'}`}>
            <div className="p-4 h-full flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Tag className="w-5 h-5 mr-2 text-orange-500" />
                  Special Deals
                </h3>
                <button
                  onClick={() => setShowDeals(!showDeals)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {showDeals ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {showDeals && (
                <div className="flex-1 overflow-x-auto overflow-y-hidden">
                  <div className="flex space-x-4 pb-2 min-w-max">
                    {deals.map((deal) => (
                      <Card 
                        key={deal.id} 
                        className="flex-shrink-0 w-72 bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 hover:shadow-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] shadow-sm"
                        onClick={() => handleDealClick(deal)}
                      >
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center text-white text-xl shadow-md">
                              {deal.name.charAt(0)}
                            </div>
                            <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-2 py-1 shadow-sm">
                              {deal.discount} OFF
                            </Badge>
                          </div>
                          <h4 className="font-bold text-gray-900 mb-2 text-base">{deal.name}</h4>
                          <p className="text-sm text-gray-600 mb-3 flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            {deal.itemsCount} Items included
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="text-xl font-bold text-orange-600">${deal.price}</span>
                              <span className="text-sm text-gray-500 line-through">${deal.originalPrice}</span>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-green-600 font-medium">
                                Save ${(deal.originalPrice - deal.price).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Category Header */}
            {selectedCategory && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {categories.find(c => c.id === selectedCategory)?.name || "Menu Items"}
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded"></div>
              </div>
            )}

            {/* Menu Items Grid */}
            {filteredMenuItems.length === 0 ? (
              <div className="flex-1 flex items-center justify-center min-h-64">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
                  <p className="text-gray-500">Try adjusting your search or category filter</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMenuItems.map((item) => {
                  const quantity = getCartQuantity(item.id);

                  return (
                    <Card key={item.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 bg-white">
                      {/* Product Image */}
                      <div className="aspect-[4/3] overflow-hidden relative">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                            <i className="fas fa-utensils text-4xl text-blue-400/60"></i>
                          </div>
                        )}

                        {/* Price Badge */}
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-white/95 text-gray-900 font-bold px-3 py-1 shadow-sm">
                            ${parseFloat(item.price).toFixed(2)}
                          </Badge>
                        </div>

                        {/* Quantity Badge */}
                        {quantity > 0 && (
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-green-500 text-white font-bold px-2 py-1 shadow-sm">
                              {quantity}
                            </Badge>
                          </div>
                        )}
                      </div>

                      <CardContent className="p-4">
                        {/* Product Name */}
                        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">
                          {item.name}
                        </h3>
                        
                        {/* Product Description */}
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {item.description}
                        </p>

                        {/* Add/Update Controls */}
                        {quantity > 0 ? (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => updateCartItem(item.id, quantity - 1)}
                                className="w-8 h-8 rounded-lg bg-red-100 hover:bg-red-200 flex items-center justify-center text-red-600 font-bold transition-all duration-200"
                              >
                                -
                              </button>
                              <span className="font-bold text-lg min-w-[2rem] text-center">{quantity}</span>
                              <button
                                onClick={() => updateCartItem(item.id, quantity + 1)}
                                className="w-8 h-8 rounded-lg bg-blue-500 hover:bg-blue-600 flex items-center justify-center text-white font-bold transition-all duration-200"
                              >
                                +
                              </button>
                            </div>
                            <Button
                              onClick={() => addToCart(item)}
                              size="sm"
                              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold"
                            >
                              Add More
                            </Button>
                          </div>
                        ) : (
                          <Button
                            onClick={() => addToCart(item)}
                            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold"
                          >
                            Add to Cart
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </main>

        {/* Right Sidebar - Multi-step Checkout */}
        <div className="w-96 flex-shrink-0">
          <InvoicePanel
            cartItems={cartItems}
            scannedMember={scannedMember}
            isPinValidated={isPinValidated}
            onScanCard={handleScanCard}
            onPinValidated={handlePinValidated}
            onOrderComplete={handleOrderComplete}
            onUpdateCartItem={updateCartItem}
            onRemoveCartItem={removeCartItem}
            onLoadHeldOrder={handleLoadHeldOrder}
          />
        </div>
      </div>

      {/* Deal Details Modal */}
      <Dialog open={showDealModal} onOpenChange={setShowDealModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <span className="text-2xl">{selectedDeal?.icon}</span>
              <span>{selectedDeal?.name}</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedDeal && (
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 mb-3">{selectedDeal.description}</p>
                
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-orange-600">${selectedDeal.price}</span>
                    <Badge className="bg-red-500 text-white">{selectedDeal.discount} OFF</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Original Price: <span className="line-through">${selectedDeal.originalPrice}</span>
                  </p>
                  <p className="text-sm text-green-600 font-medium">
                    You Save: ${(selectedDeal.originalPrice - selectedDeal.price).toFixed(2)}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Included Items ({selectedDeal.itemsCount}):</h4>
                  <ul className="space-y-1">
                    {selectedDeal.items.map((item: string, index: number) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => setShowDealModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    // Add deal logic here
                    setShowDealModal(false);
                  }}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                >
                  Add Deal
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* NFC Scanner Modal */}
      <NFCScannerModal
        isOpen={showScanModal}
        onClose={() => setShowScanModal(false)}
        onMemberScanned={handleMemberScanned}
      />
    </div>
  );
}
