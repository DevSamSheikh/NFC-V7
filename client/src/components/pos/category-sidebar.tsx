
import { Utensils } from "lucide-react";
import type { MenuCategory } from "@shared/schema";

interface CategorySidebarProps {
  categories: MenuCategory[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
}

// Enhanced icon mapping for categories
const getCategoryIcon = (categoryName: string): string => {
  const name = categoryName.toLowerCase();
  if (name.includes('breakfast')) return 'fas fa-egg';
  if (name.includes('lunch')) return 'fas fa-hamburger';
  if (name.includes('dinner')) return 'fas fa-wine-glass-alt';
  if (name.includes('soup')) return 'fas fa-bowl-hot';
  if (name.includes('dessert') || name.includes('sweet')) return 'fas fa-ice-cream';
  if (name.includes('side')) return 'fas fa-bread-slice';
  if (name.includes('drink') || name.includes('beverage')) return 'fas fa-coffee';
  if (name.includes('salad')) return 'fas fa-leaf';
  if (name.includes('pizza')) return 'fas fa-pizza-slice';
  if (name.includes('burger')) return 'fas fa-hamburger';
  if (name.includes('pasta')) return 'fas fa-utensils';
  if (name.includes('seafood') || name.includes('fish')) return 'fas fa-fish';
  if (name.includes('meat') || name.includes('steak')) return 'fas fa-drumstick-bite';
  return 'fas fa-utensils';
};

// Get color theme for each category
const getCategoryColors = (categoryName: string, isSelected: boolean) => {
  const name = categoryName.toLowerCase();
  
  if (isSelected) {
    if (name.includes('breakfast')) return 'from-orange-500 to-yellow-600';
    if (name.includes('lunch')) return 'from-green-500 to-emerald-600';
    if (name.includes('dinner')) return 'from-purple-500 to-indigo-600';
    if (name.includes('dessert')) return 'from-pink-500 to-rose-600';
    if (name.includes('drink') || name.includes('beverage')) return 'from-blue-500 to-cyan-600';
    if (name.includes('salad')) return 'from-green-400 to-lime-600';
    return 'from-blue-500 to-indigo-600';
  }
  
  return 'from-gray-100 to-gray-200';
};

export default function CategorySidebar({ categories, selectedCategory, onCategorySelect }: CategorySidebarProps) {
  return (
    <div className="w-20 lg:w-24 bg-white/90 backdrop-blur-xl border-r border-gray-100 flex flex-col shadow-lg">
      {/* Logo Section */}
      <div className="h-20 flex items-center justify-center border-b border-gray-100 flex-shrink-0 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
          <i className="fas fa-utensils text-lg lg:text-xl"></i>
        </div>
      </div>

      {/* Categories */}
      <div className="flex-1 py-6 flex flex-col items-center space-y-4 overflow-y-auto">
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;
          const iconClass = category.icon || getCategoryIcon(category.name);
          const colorClass = getCategoryColors(category.name, isSelected);
          
          return (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category.id)}
              className={`relative group w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                isSelected
                  ? 'shadow-xl scale-110'
                  : 'hover:shadow-lg hover:scale-105'
              }`}
              title={category.name}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} rounded-2xl transition-all duration-300`}></div>
              
              {/* Glow effect for selected */}
              {isSelected && (
                <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} rounded-2xl blur-lg opacity-50 animate-pulse`}></div>
              )}
              
              {/* Icon */}
              <i className={`${iconClass} text-lg lg:text-xl relative z-10 ${
                isSelected ? 'text-white' : 'text-gray-600 group-hover:text-gray-800'
              } transition-colors duration-300`}></i>
              
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-full shadow-sm"></div>
              )}
              
              {/* Hover tooltip */}
              <div className="absolute left-full ml-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                {category.name}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom accent */}
      <div className="h-6 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 flex-shrink-0"></div>
    </div>
  );
}
