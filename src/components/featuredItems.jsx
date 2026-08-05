import { Link } from 'react-router-dom';
import Burger from '../assets/Burger.jpg';
import TomatoPizza from '../assets/TomatoPizza.jpg';
import HotDog from '../assets/HotDog.jpg';
import CheeseCake from '../assets/cheese-cake.jpg';
import ColdCoffee from '../assets/ColdCoffee.jpg';
import ChickenWings from '../assets/Chickenwings.jpg';
import {ArraowRight} from "@/components/svg/arraowRight.jsx";

const featuredItems = [
  { id: 1, name: 'Classic Burger', price: 8.99, category: 'Burgers', image: Burger },
  { id: 2, name: 'Tomato Pizza', price: 12.99, category: 'Pizza', image: TomatoPizza },
  { id: 3, name: 'Chicken Wings', price: 10.99, category: 'Chicken', image: ChickenWings },
  { id: 4, name: 'Cheesecake', price: 7.99, category: 'Desserts', image: CheeseCake },
];

export const FeaturedItems = ({darkMode}) => {
    return(
        <>
            <div className={`py-12 ${darkMode ? 'bg-black' : 'bg-orange-50'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className={`text-3xl font-extrabold sm:text-5xl ${darkMode ? 'text-white' : 'text-black'}`}>
                    Featured Items
                    </h2>
                    <p className={`para mt-3 max-w-2xl mx-auto  ${darkMode ? 'text-gray-300' : 'text-gray-500'}
                    sm:mt-4`}>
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
                            loading="lazy"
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
                    <ArraowRight/>
                    </Link>
                </div>
                </div>
            </div>
        </>
    )
}