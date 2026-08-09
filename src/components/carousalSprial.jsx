import React, { useEffect, useState } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Star,
    Eye,
} from 'lucide-react';

import Burger from '../assets/Burger.jpg';
import TomatoPizza from '../assets/TomatoPizza.jpg';
import HotDog from '../assets/HotDog.jpg';
import CheeseCake from '../assets/cheese-cake.jpg';
import ColdCoffee from '../assets/ColdCoffee.jpg';
import ChilliPotato from '../assets/ChilliPotato.jpg';
import ChickenWings from '../assets/Chickenwings.jpg';
import HeadingPara from "@/components/HeadingPara.jsx";

const PRODUCTS = [
    {
        id: 1,
        name: 'Classic Gourmet Burger',
        price: 349,
        originalPrice: 599,
        category: 'Mains',
        image: Burger,
        rating: 4.9,
        reviews: 128,
        views: '1.2k',
        tag: 'Best Seller',
    },
    {
        id: 2,
        name: 'Margherita Pizza',
        price: 459,
        originalPrice: 599,
        category: 'Mains',
        image: TomatoPizza,
        rating: 4.8,
        reviews: 94,
        views: '980',
        tag: 'Popular',
    },
    {
        id: 3,
        name: 'Crispy Chicken Wings',
        price: 399,
        originalPrice: 599,
        category: 'Starters',
        image: ChickenWings,
        rating: 4.7,
        reviews: 86,
        views: '850',
        tag: 'Hot',
    },
    {
        id: 4,
        name: 'New York Cheesecake',
        price: 299,
        originalPrice: 499,
        category: 'Desserts',
        image: CheeseCake,
        rating: 4.6,
        reviews: 62,
        views: '640',
        tag: 'New',
    },
    {
        id: 5,
        name: 'Classic Hot Dog',
        price: 299,
        originalPrice: 449,
        category: 'Mains',
        image: HotDog,
        rating: 4.8,
        reviews: 74,
        views: '720',
        tag: 'Popular',
    },
    {
        id: 6,
        name: 'Honey Chilli Potato',
        price: 279,
        originalPrice: 399,
        category: 'Starters',
        image: ChilliPotato,
        rating: 4.7,
        reviews: 68,
        views: '590',
        tag: 'Spicy',
    },
    {
        id: 7,
        name: 'Classic Cold Coffee',
        price: 189,
        originalPrice: 299,
        category: 'Beverages',
        image: ColdCoffee,
        rating: 4.9,
        reviews: 112,
        views: '1.1k',
        tag: 'Favorite',
    },
];

export default function CarousalSpiral() {
    const [activeIndex, setActiveIndex] = useState(2);
    // const [cart, setCart] = useState([]);
    // const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
    };

    const handlePrev = () => {
        setActiveIndex(
            (prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length
        );
    };


    const getCardTransform = (index) => {
        const total = PRODUCTS.length;

        let offset = index - activeIndex;

        if (offset > total / 2) {
            offset -= total;
        }

        if (offset < -total / 2) {
            offset += total;
        }

        const absOffset = Math.abs(offset);
        const isCenter = offset === 0;

        const translateX =
            offset *
            (typeof window !== 'undefined' && window.innerWidth < 768
                ? 110
                : 160);

        const translateY = Math.pow(absOffset, 1.3) * 10;

        const scale = isCenter
            ? 1.05
            : Math.max(0.85, 1 - absOffset * 0.08);

        const rotateY = offset * -22;

        const opacity = isCenter
            ? 1
            : Math.max(0.55, 1 - absOffset * 0.18);

        const zIndex = 100 - absOffset * 10;

        return {
            style: {
                transform: `
                    translate3d(
                        calc(-50% + ${translateX}px),
                        calc(-50% + ${translateY}px),
                        ${isCenter ? 50 : 0}px
                    )
                    scale(${scale})
                    rotateY(${rotateY}deg)
                `,
                opacity,
                zIndex,
                filter: isCenter
                    ? 'drop-shadow(0 20px 35px rgba(249, 115, 22, 0.22))'
                    : 'brightness(0.55) contrast(0.95)',
                transition:
                    'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
            } ,
            isCenter,
        };
    };

    return (
        <div
            className="
                min-h-screen
                bg-[#080808]
                text-white
                flex
                flex-col
                justify-between
                items-center
                py-8
                px-4
                select-none
                relative
                overflow-x-hidden
                font-sans
            "
        >
            {/* Subtle background grid */}
            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(#292929_1px,transparent_1px)]
                    [background-size:28px_28px]
                    opacity-30
                    pointer-events-none
                "
            />

            {/* Orange ambient glow */}
            <div
                className="
                    absolute
                    top-1/2
                    left-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    w-[500px]
                    h-[300px]
                    bg-orange-600/10
                    blur-[100px]
                    pointer-events-none
                    rounded-full
                "
            />

            {/* Header */}

            <HeadingPara title="Taste the Legendary" dark={true} para={"The dish everyone comes for and no one leaves without ordering."} />
            {/* Carousel */}
            <main
                className="
                    relative
                    w-full
                    max-w-5xl
                    h-[480px]
                    my-auto

                    overflow-visible
                "
                style={{
                    perspective: '1200px',
                    transformStyle: 'preserve-3d',
                }}
            >
                {PRODUCTS.map((product, index) => {
                    const { style, isCenter } = getCardTransform(index);

                    return (
                        <div
                            key={product.id}
                            onClick={() => setActiveIndex(index)}
                            style={{
                                ...style,
                                transformStyle: 'preserve-3d',
                            }}
                            className={`
                absolute
                left-1/2
                top-1/2
                w-[260px]
                md:w-[290px]
                bg-[#111111]
                border
                rounded-2xl
                overflow-hidden
                cursor-pointer
                flex
                flex-col
                ${
                                isCenter
                                    ? `
                            border-orange-500
                            shadow-2xl
                            shadow-orange-950/50
                        `
                                    : `
                            border-neutral-800
                            hover:border-orange-900
                        `
                            }
            `}
                        >
                            {/* Image */}
                            <div className="relative h-44 w-full overflow-hidden bg-[#0d0d0d]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />

                                {/* Category / Tag */}
                                <div className="absolute top-2.5 left-2.5">
                    <span
                        className="
                            text-[10px]
                            font-bold
                            tracking-wider
                            uppercase
                            bg-orange-500
                            text-black
                            px-2
                            py-0.5
                            rounded
                        "
                    >
                        {product.tag}
                    </span>
                                </div>

                                {/* Category */}
                                <div
                                    className="
                        absolute
                        bottom-2
                        left-2.5
                        text-[10px]
                        font-medium
                        text-neutral-300
                        bg-black/70

                        px-2
                        py-0.5
                        rounded
                        border
                        border-white/5
                    "
                                >
                                    {product.category}
                                </div>
                            </div>

                            {/* Card Body */}
                            <div
                                className="
                    p-4
                    flex
                    flex-col
                    gap-3
                    bg-[#111111]
                "
                            >
                                {/* Rating + Views */}
                                <div className="flex items-center justify-between">
                                    <div
                                        className="
                            flex
                            items-center
                            gap-1
                            text-orange-300
                            text-xs
                            font-semibold
                        "
                                    >
                                        <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />

                                        <span>
                            {product.rating}
                        </span>

                                        <span className="text-neutral-600">
                            ({product.reviews})
                        </span>
                                    </div>

                                    <div
                                        className="
                            flex
                            items-center
                            gap-1
                            text-xs
                            text-neutral-500
                            font-mono
                        "
                                    >
                                        <Eye className="w-3.5 h-3.5 text-neutral-600" />

                                        <span>
                            {product.views}
                        </span>
                                    </div>
                                </div>

                                {/* Product Name */}
                                <h3
                                    className="
                                            text-base
                                            font-bold
                                            text-neutral-100
                                            line-clamp-1
                                        "
                                >
                                    {product.name}
                                </h3>

                                {/* Price */}
                                <div
                                    className="
                                            pt-2
                                            border-t
                                            border-neutral-800
                                        "
                                >
                                    <div className="text-[10px] text-neutral-600 line-through">
                                        ₹{product.originalPrice.toFixed(2)}
                                    </div>

                                    <div className="text-lg font-black text-orange-500">
                                        ₹{product.price.toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </main>

            {/* Navigation */}
            <section className=" flex items-center space-x-5 my-2 md:p-4 p-2">
                <button
                    onClick={handlePrev}
                    className="
                        p-2.5
                        rounded-full
                        bg-[#111111]
                        border
                        border-neutral-800
                        text-neutral-400
                        hover:text-orange-500
                        hover:border-orange-500/50
                        transition-all
                        active:scale-95
                    "
                    aria-label="Previous"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Indicators */}
                <div className="flex space-x-1.5">
                    {PRODUCTS.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`
                                h-1.5
                                rounded-full
                                transition-all
                                duration-300
                                ${
                                idx === activeIndex
                                    ? 'w-6 bg-orange-500'
                                    : 'w-1.5 bg-neutral-800 hover:bg-orange-900'
                            }
                            `}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>

                <button
                    onClick={handleNext}
                    className="
                        p-2.5
                        rounded-full
                        bg-[#111111]
                        border
                        border-neutral-800
                        text-neutral-400
                        hover:text-orange-500
                        hover:border-orange-500/50
                        transition-all
                        active:scale-95
                    "
                    aria-label="Next"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </section>


        </div>
    );
}