import React, { useState, useEffect, useContext, useMemo, useDeferredValue, memo } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { CartContext } from '../App';
import { useTheme } from '../context/ThemeContext';
import { InputBox } from '@/components/inputBox';
import { SearchIcon } from '@/components/svg/searchIcon';
import { menuItems, categories } from '@/constants/menuItems';
import HeroBg from '@/assets/menubg.png';


// Sub-component memoized to prevent re-rendering when parent state changes

const MenuItemCard = memo(({ item, darkMode, handleAddToCart }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [added, setAdded] = useState(false);

  const onAddClick = () => {
    handleAddToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
      <div
          id={`item-${item.id}`}
          className={`group relative flex flex-col justify-between rounded-2xl overflow-hidden transition-shadow duration-300 ease-out hover:shadow-2xl border ${
              darkMode ? 'bg-gray-800/90 border-gray-700/60 hover:border-gray-600' : 'bg-white border-amber-100/80 hover:border-amber-200'
          }`}
          style={{ contentVisibility: 'auto', containIntrinsicSize: '0px 380px' }}
      >
        {/* Image Container */}
        <div className="relative w-full h-52 bg-gray-200 dark:bg-gray-700 overflow-hidden">
          {!isLoaded && !hasError && (
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-pulse" />
          )}

          <img
              src={hasError ? '/placeholder.jpg' : item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              onLoad={() => setIsLoaded(true)}
              onError={() => {
                setHasError(true);
                setIsLoaded(true);
              }}
              className={`w-full h-full object-cover object-center transition-transform transition-opacity duration-300 ease-out group-hover:scale-105 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
          />

          {/* Floating Category Badge */}
          <span className="absolute top-3 left-3 backdrop-blur-md bg-black/40 text-white text-xs font-medium px-3 py-1 rounded-full border border-white/20 shadow-sm">
          {item.category}
        </span>
        </div>

        {/* Content Container */}
        <div className="p-5 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex justify-between items-baseline gap-2">
              <h3 className={`text-lg font-bold tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {item.name}
              </h3>
              <span className="text-base font-extrabold text-amber-600 dark:text-amber-400">
              ₹{item.price.toFixed(2)}
            </span>
            </div>

            <p className={`mt-2 text-sm line-clamp-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {item.description}
            </p>
          </div>

          {/* Action Area */}
          <div className="mt-5 pt-3 border-t border-gray-100 dark:border-gray-700/50 flex justify-end">
            <button
                onClick={onAddClick}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-transform transition-colors duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                    added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 hover:bg-amber-700 text-white shadow-md hover:shadow-lg'
                }`}
            >
              {added ? '✓ Added' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
  );
});

export default function Menu() {
  const { darkMode } = useTheme();
  const { addToCart } = useContext(CartContext);
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Prevents search typing lag by deferring state evaluation
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const location = useLocation();

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl.charAt(0).toUpperCase() + categoryFromUrl.slice(1));
    }

    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [searchParams, location]);

  const filteredItems = useMemo(() => {
    const query = deferredSearchQuery.toLowerCase().trim();
    return menuItems.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = !query || item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, deferredSearchQuery]);

  return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-amber-50/30 text-gray-900'}`}>
        {/* Hero Banner with Background Image + Gradient Overlay */}
        <div
            className="relative h-48 sm:h-64 md:h-80 overflow-hidden bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: `url(${HeroBg})` }}
        >
          {/* Dark Gradient Overlay for Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/20 via-gray-950/80 to-stone-900/40" />

          {/* Subtle Radial Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent" />

          {/* Text Content */}
          <div className="relative text-center px-4 z-10">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow-lg">
              Our Culinary Menu
            </h1>
            <p className="mt-3 text-sm sm:text-base text-amber-200/90 font-medium max-w-lg mx-auto drop-shadow">
              Handcrafted recipes prepared fresh daily with premium local ingredients.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search & Category Header */}

          <div className="sticky top-2 z-20 backdrop-blur-md bg-white/40  p-4 rounded-2xl border border-gray-200/50 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search Input */}
              <div className="relative w-full md:w-80">
                <SearchIcon darkMode={darkMode} />
                <InputBox
                    darkMode={darkMode}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
              </div>

              {/* Category Pills */}
              <div className="flex w-full md:w-auto overflow-x-auto pb-1 md:pb-0 space-x-2 scrollbar-none">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-transform transition-colors duration-150 active:scale-95 ${
                            selectedCategory === category
                                ? 'bg-amber-600 text-white shadow-md'
                                : 'bg-white text-gray-700 hover:bg-stone-200 hover:text-blue-800 border border-gray-200/60'
                        }`}
                    >
                      {category}
                    </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid Output */}
          {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 pb-16">
                {filteredItems.map((item) => (
                    <MenuItemCard
                        key={item.id}
                        item={item}
                        darkMode={darkMode}
                        handleAddToCart={addToCart}
                    />
                ))}
              </div>
          ) : (
              <div className="text-center py-20 bg-white/50 dark:bg-gray-800/50 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700">
                <h3 className="text-lg font-bold">No delicacies found</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  We couldn't find anything matching your search.
                </p>
                <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="mt-6 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-transform active:scale-95 shadow-md"
                >
                  Reset Filters
                </button>
              </div>
          )}
        </div>
      </div>
  );
}