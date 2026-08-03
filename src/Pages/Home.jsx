import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import '../Styles/hero.css';

// Import images from assets
import Burger from '../assets/Burger.jpg';
import TomatoPizza from '../assets/TomatoPizza.jpg';
import HotDog from '../assets/HotDog.jpg';
import CheeseCake from '../assets/cheese-cake.jpg';
import ColdCoffee from '../assets/ColdCoffee.jpg';
import ChilliPotato from '../assets/ChilliPotato.jpg';
import ChickenWings from '../assets/Chickenwings.jpg';
import hero from "../assets/heroimage.png"
// Sample data
const categories = [
  { id: 1, name: 'Burgers', image: Burger },
  { id: 2, name: 'Pizza', image: TomatoPizza },
  { id: 3, name: 'Hot Dogs', image: HotDog },
  { id: 4, name: 'Desserts', image: CheeseCake },
  { id: 5, name: 'Beverages', image: ColdCoffee },
  { id: 6, name: 'Sides', image: ChilliPotato },
];

const featuredItems = [
  { id: 1, name: 'Classic Burger', price: 8.99, category: 'Burgers', image: Burger },
  { id: 2, name: 'Tomato Pizza', price: 12.99, category: 'Pizza', image: TomatoPizza },
  { id: 3, name: 'Chicken Wings', price: 10.99, category: 'Chicken', image: ChickenWings },
  { id: 4, name: 'Cheesecake', price: 7.99, category: 'Desserts', image: CheeseCake },
];

export default function Home() {
  const { darkMode } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen  ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`} style={{}}>
      {/* Hero Banner */}
      {/*<div className={`relative ${darkMode ? 'bg-gray-800' : 'bg-amber-100'} overflow-hidden`}>*/}
      {/*  <div className="max-w-7xl mx-auto">*/}
      {/*    <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">*/}
      {/*      <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">*/}
      {/*        <div className="sm:text-center lg:text-left">*/}
      {/*          <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl">*/}
      {/*            <span className={`block ${darkMode ? 'text-white' : 'text-gray-900'}`}>Delicious food</span>*/}
      {/*            <span className="block text-amber-600">Delivered to your door</span>*/}
      {/*          </h1>*/}
      {/*          <p className={`mt-3 text-base sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>*/}
      {/*            Order your favorite meals from the best restaurants in town. */}
      {/*          </p>*/}
      {/*            <p className={` md:mt-0 text-base sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:text-xl lg:mx-0 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>*/}
      {/*            Fast delivery, great prices, and amazing food!*/}
      {/*          </p>*/}
      {/*          <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">*/}
      {/*            <div className="rounded-md shadow">*/}
      {/*              <Link*/}
      {/*                to="/menu"*/}
      {/*                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 md:py-4 md:text-lg md:px-10"*/}
      {/*              >*/}
      {/*                Order Now*/}
      {/*              </Link>*/}
      {/*            </div>*/}
      {/*            <div className="mt-3 sm:mt-0 sm:ml-3">*/}
      {/*              <Link*/}
      {/*                to="/menu"*/}
      {/*                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-amber-700 bg-amber-100 hover:bg-amber-200 md:py-4 md:text-lg md:px-10"*/}
      {/*              >*/}
      {/*                View Menu*/}
      {/*              </Link>*/}
      {/*            </div>*/}
      {/*          </div>*/}
      {/*        </div>*/}
      {/*      </main>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*  <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 z-9">*/}
      {/*    <img*/}
      {/*      className="h-screen w-screen object-cover"*/}
      {/*      src={hero}*/}
      {/*      alt="Delicious food"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</div>*/}
      <div  className={"hero-image"}>
            flkwe kfpkepfkw
      </div>
      {/* Food Categories */}
      <div className={`py-12 ${darkMode?'bg-gray-800':'bg-amber-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Food Categories
            </h2>
            <p className={`mt-3 max-w-2xl mx-auto text-xl ${darkMode ? 'text-gray-300' : 'text-gray-500'} sm:mt-4`}>
              Browse by your favorite food categories
            </p>
          </div>

          <div className="mt-12">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/menu?category=${category.name.toLowerCase()}`}
                  className="group relative bg-white dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className=" text-xl font-semibold" 
                       style={{color:`${darkMode?'white':'black'}`}}>
                        {category.name}</span>
                    </div> */}
                  </div>
                  <div className="p-4" 
                  style={{color:` ${darkMode ? 'white' : 'black'}`,
                            backgroundColor:`${darkMode?'rgb(17, 24, 39)':'white'}`}} >
                    <h3 className={`text-lg font-medium text-center`} >
                      {category.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Items */}
      <div className={`py-12 ${darkMode ? 'bg-gray-900' : 'bg-amber-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Featured Items
            </h2>
            <p className={`mt-3 max-w-2xl mx-auto text-xl ${darkMode ? 'text-gray-300' : 'text-gray-500'} sm:mt-4`}>
              Our most popular dishes
            </p>
          </div>

          <div className="mt-12">
            <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
              {featuredItems.map((item) => (
                <div
                  key={item.id}
                  className={`group relative ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300`}
                >
                  <div className="w-full min-h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover object-center group-hover:opacity-75"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                      <Link to={`/menu#${item.id}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {item.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-amber-500"> {"\u20B9"} {item.price.toFixed(2)}</p>
                    <p className="mt-1 text-sm text-gray-200 bg-amber-700 px-2 rounded-xl w-fit" >{item.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700"
            >
              View Full Menu
              <svg
                className="ml-2 -mr-1 w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-amber-600'}`}>
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Hungry?</span>
            <span className="block">Order your favorite food now.</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-amber-100">
            Download our app for exclusive offers and faster ordering.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <a
              href="#"
              className="inline-flex items-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-amber-600 bg-white hover:bg-amber-50"
            > App Store
              {/* <span className="sr-only">Download on the App Store</span> */}
              {/* <svg className="h-8 w-auto" fill="currentColor" viewBox="0 0 200 60">
                <path d="M62.5 0h75v53.5h-75V0z" fill="#000" />
                <path
                  d="M100 20c-11.046 0-20 8.954-20 20s8.954 20 20 20 20-8.954 20-20-8.954-20-20-20zm0 36c-8.837 0-16-7.163-16-16s7.163-16 16-16 16 7.163 16 16-7.163 16-16 16z"
                  fill="#FFF"
                />
                <path d="M100 28a12 12 0 100 24 12 12 0 000-24z" fill="#FFF" />
              </svg> */}
            </a>
            <a
              href="#"
              className="inline-flex items-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-amber-200 bg-amber-700 hover:bg-amber-600"
            style={{color:'beige'}}
            >
                Google Play
              {/* <span className="sr-only">Get it on Google Play</span>
              <svg className="h-8 w-auto" fill="currentColor" viewBox="0 0 200 60">
                <path
                  d="M62.5 0h75v53.5h-75V0z"
                  fill="#000"
                  fillRule="evenodd"
                  clipRule="evenodd"
                />
                <path
                  d="M100 15c-13.807 0-25 11.193-25 25s11.193 25 25 25 25-11.193 25-25-11.193-25-25-25zm0 46c-11.598 0-21-9.402-21-21s9.402-21 21-21 21 9.402 21 21-9.402 21-21 21z"
                  fill="#FFF"
                />
                <path
                  d="M100 20c11.046 0 20 8.954 20 20s-8.954 20-20 20-20-8.954-20-20 8.954-20 20-20z"
                  fill="none"
                  stroke="#FFF"
                  strokeWidth="2"
                />
                <path
                  d="M100 25c8.284 0 15 6.716 15 15s-6.716 15-15 15-15-6.716-15-15 6.716-15 15-15z"
                  fill="none"
                  stroke="#FFF"
                  strokeWidth="2"
                />
                <path
                  d="M100 30c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10z"
                  fill="#FFF"
                />
              </svg> */}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
