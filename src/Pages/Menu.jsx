import React, { useState, useEffect, useContext, useMemo } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { CartContext } from '../App';
import { useTheme } from '../context/ThemeContext';

// Import images from assets
import Burger from '../assets/Burger.jpg';
import CheeseBurger from '../assets/cheeseBurger.jpg';
import ChickenWings from '../assets/Chickenwings.jpg';
import ChilliPotato from '../assets/ChilliPotato.jpg';
import ColdCoffee from '../assets/ColdCoffee.jpg';
import CreamSticks from '../assets/CreamSticks.jpg';
import CupCake from '../assets/CupCake.jpg';
import CheeseCake from '../assets/cheese-cake.jpg';
import ChocolatePastery from '../assets/chocolate-pastery.jpg';
import HotDog from '../assets/HotDog.jpg';
import SingleHotDog from '../assets/SingleHotDog.jpg';
import TomatoPizza from '../assets/TomatoPizza.jpg';
import SandWich from '../assets/SandWich.jpg';
import { InputBox } from '@/components/inputBox';
import { SearchIcon } from '@/components/svg/searchIcon';

// Sample menu data
const menuItems = [
  // Burgers
  { id: 1, name: 'Classic Burger', price: 8.99, category: 'Burgers', description: 'Juicy beef patty with lettuce, tomato, and special sauce', image: Burger },
  { id: 2, name: 'Cheeseburger', price: 9.99, category: 'Burgers', description: 'Classic burger with American cheese, lettuce, and tomato', image: CheeseBurger },
  
  // Chicken
  { id: 3, name: 'Chicken Wings', price: 10.99, category: 'Chicken', description: 'Crispy chicken wings with your choice of sauce', image: ChickenWings },
  
  // Sides
  { id: 4, name: 'Chilli Potato', price: 5.99, category: 'Sides', description: 'Spicy fried potatoes with tangy sauce', image: ChilliPotato },
  
  // Beverages
  { id: 5, name: 'Cold Coffee', price: 4.99, category: 'Beverages', description: 'Iced coffee with milk and sugar', image: ColdCoffee },
  
  // Desserts
  { id: 6, name: 'Cream Sticks', price: 6.99, category: 'Desserts', description: 'Crispy pastry sticks with sweet cream filling', image: CreamSticks },
  { id: 7, name: 'Cupcake', price: 3.99, category: 'Desserts', description: 'Moist cupcake with buttercream frosting', image: CupCake },
  { id: 8, name: 'Cheesecake', price: 7.99, category: 'Desserts', description: 'Classic New York style cheesecake', image: CheeseCake },
  { id: 9, name: 'Chocolate Pastry', price: 5.99, category: 'Desserts', description: 'Rich chocolate pastry with layers of cream', image: ChocolatePastery },
  
  // Hot Dogs
  { id: 10, name: 'Classic Hot Dog', price: 6.99, category: 'Hot Dogs', description: 'All-beef hot dog with your choice of toppings', image: HotDog },
  { id: 11, name: 'Single Hot Dog', price: 5.99, category: 'Hot Dogs', description: 'Single all-beef hot dog with mustard and ketchup', image: SingleHotDog },
  
  // Pizza
  { id: 12, name: 'Tomato Pizza', price: 12.99, category: 'Pizza', description: 'Classic tomato pizza with mozzarella and basil', image: TomatoPizza },
  
  // Sandwiches
  { id: 13, name: 'Club Sandwich', price: 8.99, category: 'Sandwiches', description: 'Triple-decker sandwich with turkey, bacon, and veggies', image: SandWich },
];

// Get unique categories
const categories = ['All', ...new Set(menuItems.map(item => item.category))];

export default function Menu() {
  const { darkMode } = useTheme();
  const { addToCart } = useContext(CartContext);
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [imageLoaded, setImageLoaded] = useState({});
  const location = useLocation();

  // Get category from URL on component mount
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl.charAt(0).toUpperCase() + categoryFromUrl.slice(1));
    }
    
    // Scroll to the item if there's a hash in the URL
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [searchParams, location]);

  // Filter items based on selected category and search query - memoized for performance
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle add to cart
  const handleAddToCart = (item) => {
    addToCart(item);
  };

  // Track image load state
  const handleImageLoad = (id) => {
    setImageLoaded(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className={`menu-section relative h-64 md:h-96 overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-600/20" />
      </div>
      
      <div className="max-w-7xl bg-yellow-50 mx-auto px-4 sm:px-6 lg:px-10 py-3">
        {/* Header */}
        <div className="text-center py-12">
          <h1 className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-black'}`}>
            Featured Food
          </h1>
          <p className={`max-w-2xl mx-auto text-lg mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Delicious food made with love
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative w-full" style={{ margin: '20px 0px' }}>
              <SearchIcon darkMode={darkMode} />
              <InputBox 
                darkMode={darkMode} 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery}
              />
            </div>

            {/* Category Filter */}
            <div className="flex overflow-x-auto pb-2 space-x-2 md:space-x-4 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-amber-600 text-white shadow-lg transform scale-105'
                      : darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-y-10 gap-x-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8 pb-12">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`item-${item.id}`}
                className={`group relative ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
              >
                {/* Image Container with fixed height and loading placeholder */}
                <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                  {/* Skeleton loader */}
                  {!imageLoaded[item.id] && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  )}
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onLoad={() => handleImageLoad(item.id)}
                    className={`w-full h-48 object-cover object-center transition-all duration-500 ${
                      imageLoaded[item.id] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    } group-hover:scale-110`}
                  />
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-black'}`}>
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-amber-600 font-semibold">
                        {"\u20B9"}{item.price.toFixed(2)}
                      </p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 mt-2">
                        {item.category}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors duration-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                  <p className={`mt-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Empty State
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className={`mt-2 text-lg font-medium ${darkMode ? 'text-white' : 'text-black'}`}>
              No items found
            </h3>
            <p className={`mt-1 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Try adjusting your search or filter to find what you're looking for.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors duration-200"
              >
                View all items
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
