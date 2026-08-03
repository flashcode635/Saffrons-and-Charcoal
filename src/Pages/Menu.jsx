import React, { useState, useEffect, useContext } from 'react';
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
  const [isLoading, setIsLoading] = useState(true);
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
    
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [searchParams, location]);

  // Filter items based on selected category and search query
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle add to cart
  const handleAddToCart = (item) => {
    addToCart(item);
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div className={`min-h-screen  py-12 ${darkMode ? 'bg-gray-900' : 'bg-yellow-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300  rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(8)].map((_, index) => (
                <div key={index} className="bg-white  rounded-lg shadow overflow-hidden">
                  <div className="h-48 bg-gray-300 "></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-300  rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200  rounded w-1/4 mb-4"></div>
                    <div className="h-3 bg-gray-200  rounded w-full mb-2"></div>
                    <div className="h-3 bg-gray-200  rounded w-5/6"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen  py-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Our Menu
          </h1>
          <p className={`mt-3 max-w-2xl mx-auto text-xl ${darkMode ? 'text-gray-300' : 'text-gray-500'} sm:mt-4`}>
            Delicious food made with love
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className=" md:items-center md:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-full justify-center items-center">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                className={`block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 ${
                  darkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-white text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500`}
                style={{justifyContent:'center',alignItems:'center', margin:'20px 0px'}}
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex overflow-x-auto pb-2 space-x-2 md:space-x-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-amber-600 text-white'
                      : darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`item-${item.id}`}
                className={`group relative ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300`}
              >
                <div className="aspect-w-3 aspect-h-2 bg-gray-200 group-hover:opacity-75">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover object-center"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {item.name}
                      </h3>
                    <p className="mt-1 text-sm text-amber-600">{"\u20B9"}{item.price.toFixed(2)}</p>

                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                        {item.category}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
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
            <h3 className={`mt-2 text-lg font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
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
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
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
