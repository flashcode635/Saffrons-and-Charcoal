import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import '../App.css';

// Import images from assets
import Burger from '../assets/Burger.jpg';
import TomatoPizza from '../assets/TomatoPizza.jpg';
import HotDog from '../assets/HotDog.jpg';
import CheeseCake from '../assets/cheese-cake.jpg';
import ColdCoffee from '../assets/ColdCoffee.jpg';
import ChilliPotato from '../assets/ChilliPotato.jpg';
import ChickenWings from '../assets/Chickenwings.jpg';
import {ArraowRight} from "@/components/svg/arraowRight.jsx";
import { FeaturedItems } from '@/components/featuredItems';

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

  return (
    <div className={`min-h-screen  ${darkMode ? 'bg-black' : 'bg-gray-50'}`} style={{}}>
      {/* Hero Banner */}

      <div  className={"hero-image"}>
        <div className="flex h-screen  flex-col items-center justify-center bg-black/40 p-6 text-center">
          {/* heading */}
          <h1 className="text-5xl w-full font-bold font-bussin uppercase text-white drop-shadow-lg md:text-8xl tracking-wider">
            SAFFRONS &  <br /> CHARCOAL
          </h1>

          {/* para */}
          <p className="mt-4 max-w-lg md:text-lg font-sans font-semibold text-stone-300 text-md">
            Where the raw power of the charcoal flame meets the delicate soul of
            hand-picked saffron. This isn't just dining it's heritage, reimagined with
            every spark.
          </p>
        </div>

      </div>
      {/* Food Categories */}
      <div className={`py-12 ${darkMode?'bg-gray-800':'bg-amber-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* to be replaced */}
          <div className="text-center">
            <h2 className={`text-3xl font-extrabold font-montserrat sm:text-5xl ${darkMode ? 'text-white' : 'text-black'}`}>
              Food Categories
            </h2>
            <p className={`para mt-3 max-w-2xl mx-auto 
              ${darkMode ? 'text-gray-300' : 'text-gray-500'} sm:mt-4`}>
                Curated cuisines. Unforgettable experiences.
            </p>
          </div>
{/* children */}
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
                      alt={category.name}                      loading="lazy"                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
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
      <FeaturedItems/>
    </div>
  );
}
