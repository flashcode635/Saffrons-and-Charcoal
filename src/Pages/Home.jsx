import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import HeadingPara from '../components/HeadingPara';
import '../App.css';

import { Image_map } from '@/constants/menuItems';
import { FeaturedItems } from '@/components/featuredItems';
import CarousalSpiral from "@/components/carousalSprial.jsx";
import CategoryCarousel from "@/components/categorieCarousel.jsx";

// Sample data
// eslint-disable-next-line react-refresh/only-export-components
export const categories = [
  { id: 1, name: 'Burgers', image: Image_map.Classic_Gourmet_Burger },
  { id: 2, name: 'Pizza', image: Image_map.Margherita_Pizza },
  { id: 3, name: 'Hot Dogs', image: Image_map.Classic_Hot_Dog },
  { id: 4, name: 'Desserts', image: Image_map.New_York_Cheesecake },
  { id: 5, name: 'Beverages', image: Image_map.Classic_Cold_Coffee },
  { id: 6, name: 'Sides', image: Image_map.Honey_Chilli_Potato },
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

      {/* Featured Items */}
      {/*<FeaturedItems darkMode={darkMode}/>*/}

      {/* Food Categories */}
      {/*<div className={`py-12 ${darkMode?'bg-gray-800':'bg-amber-50'}`}>*/}
      {/*  <HeadingPara title="Food Categories">*/}
      {/*    <div className="mt-12">*/}
      {/*      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:grid-cols-4">*/}
      {/*        {categories.map((category) => (*/}
      {/*          <Link*/}
      {/*            key={category.id}*/}
      {/*            to={`/menu?category=${category.name.toLowerCase()}`}*/}
      {/*            className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"*/}
      {/*          >*/}
      {/*            <div className="relative h-48 overflow-hidden">*/}
      {/*              <img*/}
      {/*                src={category.image}*/}
      {/*                alt={category.name}*/}
      {/*                loading="lazy"*/}
      {/*                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"*/}
      {/*              />*/}
      {/*              /!* <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">*/}
      {/*                <span className=" text-xl font-semibold" */}
      {/*                 style={{color:`${darkMode?'white':'black'}`}}>*/}
      {/*                  {category.name}</span>*/}
      {/*              </div> *!/*/}
      {/*            </div>*/}
      {/*            <div className="p-4" */}
      {/*            style={{color:` ${darkMode ? 'white' : 'black'}`,*/}
      {/*                      backgroundColor:`${darkMode?'rgb(17, 24, 39)':'white'}`}} >*/}
      {/*              <h3 className={`text-lg font-medium text-center`} >*/}
      {/*                {category.name}*/}
      {/*              </h3>*/}
      {/*            </div>*/}
      {/*          </Link>*/}
      {/*        ))}*/}
      {/*      </div>*/}
      {/*    </div>*/}
      {/*  </HeadingPara>*/}
      {/*</div>*/}

    <CategoryCarousel/>
    {/*  test*/}
      <CarousalSpiral/>
    </div>
  );
}
