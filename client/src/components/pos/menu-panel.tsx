
import { useQuery } from "@tanstack/react-query";
import { Minus, Plus, Star, Clock, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { MenuCategory, MenuItem, OrderItem } from "@shared/schema";

interface MenuPanelProps {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  selectedCategory: string;
  searchTerm: string;
  cartItems: OrderItem[];
  onAddToCart: (menuItem: MenuItem, quantity: number) => void;
  onCategorySelect?: (categoryId: string) => void;
}

export default function MenuPanel({
  categories,
  menuItems,
  selectedCategory,
  searchTerm,
  cartItems,
  onAddToCart,
  onCategorySelect,
}: MenuPanelProps) {
  const filteredMenuItems = menuItems.filter((item: MenuItem) => {
    const matchesSearch = searchTerm === "" ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === "" || item.categoryId === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getCartQuantity = (menuItemId: string) => {
    const cartItem = cartItems.find(item => item.menuItemId === menuItemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);

  return (
    <div className="flex-1 flex flex-col h-full min-h-0">
      {/* Category Header */}
      {selectedCategory && selectedCategoryData && (
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 p-6 shadow-sm flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <i className={`${selectedCategoryData.icon || 'fas fa-utensils'} text-lg`}></i>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategoryData.name}
                </h2>
                <p className="text-gray-600">
                  {filteredMenuItems.length} items available
                </p>
              </div>
            </div>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-1 text-sm font-semibold">
              {filteredMenuItems.length} items
            </Badge>
          </div>
        </div>
      )}

      {/* Menu Items Grid */}
      <div className="flex-1 overflow-y-auto min-h-0 p-6">
        {selectedCategory ? (
          filteredMenuItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center py-12">
                <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl mx-auto mb-6 flex items-center justify-center">
                  <i className="fas fa-search text-5xl text-gray-400"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No items found</h3>
                <p className="text-gray-500 text-lg">
                  {searchTerm ? `No items match "${searchTerm}"` : "No items in this category"}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMenuItems.map((item: MenuItem) => {
                const cartQuantity = getCartQuantity(item.id);
                const isInCart = cartQuantity > 0;

                return (
                  <Card
                    key={item.id}
                    className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 bg-white shadow-lg"
                  >
                    {/* Item Image */}
                    <div className="aspect-[4/3] overflow-hidden relative">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 flex items-center justify-center">
                          <i className="fas fa-utensils text-5xl text-blue-400/60"></i>
                        </div>
                      )}

                      {/* Price Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-white/90 text-gray-900 border-0 shadow-lg font-bold px-3 py-1">
                          ${parseFloat(item.price).toFixed(2)}
                        </Badge>
                      </div>

                      {/* Popular/Discount Badge */}
                      {item.originalPrice && parseFloat(item.originalPrice) > parseFloat(item.price) && (
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-red-500 text-white border-0 shadow-lg font-bold px-2 py-1">
                            SALE
                          </Badge>
                        </div>
                      )}

                      {/* Cart Indicator */}
                      {isInCart && (
                        <div className="absolute bottom-3 right-3">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                            {cartQuantity}
                          </div>
                        </div>
                      )}
                    </div>

                    <CardContent className="p-5">
                      {/* Item Details */}
                      <div className="mb-4">
                        <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Price Section */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-gray-900">
                            ${parseFloat(item.price).toFixed(2)}
                          </span>
                          {item.originalPrice && parseFloat(item.originalPrice) > parseFloat(item.price) && (
                            <span className="text-sm text-gray-500 line-through">
                              ${parseFloat(item.originalPrice).toFixed(2)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 text-gray-400">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">4.8</span>
                        </div>
                      </div>

                      {/* Add to Cart Controls */}
                      {cartQuantity > 0 ? (
                        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2">
                          <button
                            onClick={() => onAddToCart(item, -1)}
                            className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-all duration-300 group"
                          >
                            <Minus className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                          </button>
                          <span className="font-bold text-xl text-gray-900 min-w-[2rem] text-center">
                            {cartQuantity}
                          </span>
                          <button
                            onClick={() => onAddToCart(item, 1)}
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg flex items-center justify-center hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(item, 1)}
                          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-3 rounded-xl font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                        >
                          <Plus className="w-5 h-5" />
                          <span>Add to Cart</span>
                        </button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center py-16">
              <div className="w-40 h-40 bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 rounded-3xl mx-auto mb-8 flex items-center justify-center">
                <i className="fas fa-utensils text-6xl text-blue-400/60"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Select a Category</h2>
              <p className="text-gray-600 max-w-md text-lg leading-relaxed">
                Choose a category from the left sidebar to browse our delicious menu items and start building your order.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
