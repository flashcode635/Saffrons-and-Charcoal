import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { categories } from '@/Pages/Home.jsx';
import HeadingPara from "@/components/HeadingPara.jsx";

export default function CategoryCarousel() {
    const carouselRef = useRef(null);

    const scroll = (direction) => {
        if (!carouselRef.current) return;

        carouselRef.current.scrollBy({
            left: direction === 'left' ? -330 : 330,
            behavior: 'smooth',
        });
    };
    // Food Categories Curated cuisines. Unforgettable experiences.
    return (
        <>

        {/*<section className="w-full  bg-amber-50 py-14">*/}
        {/*        <HeadingPara title="Food Categories" para="Curated cuisines. Unforgettable experiences.">*/}

        {/*            <div className="relative">*/}
        {/*                <button*/}
        {/*                    type="button"*/}
        {/*                    onClick={() => scroll('left')}*/}
        {/*                    className="*/}
        {/*                    absolute*/}
        {/*                    left-0*/}
        {/*                    top-1/2*/}
        {/*                    z-20*/}
        {/*                    hidden*/}
        {/*                    h-11*/}
        {/*                    w-11*/}
        {/*                    -translate-x-1/2*/}
        {/*                    -translate-y-1/2*/}
        {/*                    items-center*/}
        {/*                    justify-center*/}
        {/*                    rounded-full*/}
        {/*                    bg-white*/}
        {/*                    text-gray-700*/}
        {/*                    shadow-lg*/}
        {/*                    ring-1*/}
        {/*                    ring-black/10*/}
        {/*                    transition-all*/}
        {/*                    hover:bg-amber-600*/}
        {/*                    hover:text-white*/}
        {/*                    md:flex*/}
        {/*                "*/}
        {/*                    aria-label="Previous categories"*/}
        {/*                >*/}
        {/*                    <ChevronLeft size={22} />*/}
        {/*                </button>*/}

        {/*                <div*/}
        {/*                    ref={carouselRef}*/}
        {/*                    className="*/}
        {/*                    flex*/}
        {/*                    gap-8*/}
        {/*                    overflow-x-auto*/}
        {/*                    scroll-smooth*/}
        {/*                    px-1*/}
        {/*                    pb-4*/}
        {/*                    pt-2*/}
        {/*                    snap-x*/}
        {/*                    snap-mandatory*/}
        {/*                    [&::-webkit-scrollbar]:hidden*/}
        {/*                    [-ms-overflow-style:none]*/}
        {/*                    [scrollbar-width:none]*/}
        {/*                "*/}
        {/*                >*/}
        {/*                    {categories.map((category) => (*/}
        {/*                        <Link*/}
        {/*                            key={category.id}*/}
        {/*                            to={`/menu?category=${category.name.toLowerCase()}`}*/}
        {/*                            className="*/}
        {/*                            group*/}
        {/*                            shrink-0*/}
        {/*                            snap-start*/}
        {/*                            w-[290px]*/}
        {/*                            overflow-hidden*/}
        {/*                            rounded-lg*/}
        {/*                            bg-white*/}
        {/*                            shadow-lg*/}
        {/*                            transition-all*/}
        {/*                            duration-300*/}
        {/*                            hover:-translate-y-1*/}
        {/*                            hover:shadow-2xl*/}
        {/*                            sm:w-[310px]*/}
        {/*                            lg:w-[292px]*/}
        {/*                        "*/}
        {/*                        >*/}
        {/*                            <div className="h-48 w-full overflow-hidden bg-gray-200">*/}
        {/*                                <img*/}
        {/*                                    src={category.image}*/}
        {/*                                    alt={category.name}*/}
        {/*                                    loading="lazy"*/}
        {/*                                    className="*/}
        {/*                                    h-full*/}
        {/*                                    w-full*/}
        {/*                                    object-cover*/}
        {/*                                    transition-transform*/}
        {/*                                    duration-500*/}
        {/*                                    group-hover:scale-110*/}
        {/*                                "*/}
        {/*                                />*/}
        {/*                            </div>*/}

        {/*                            <div className="bg-white p-4">*/}
        {/*                                <h3 className="text-center text-xl font-medium text-black">*/}
        {/*                                    {category.name}*/}
        {/*                                </h3>*/}
        {/*                            </div>*/}
        {/*                        </Link>*/}
        {/*                    ))}*/}
        {/*                </div>*/}

        {/*                <button*/}
        {/*                    type="button"*/}
        {/*                    onClick={() => scroll('right')}*/}
        {/*                    className="*/}
        {/*                    absolute*/}
        {/*                    right-0*/}
        {/*                    top-1/2*/}
        {/*                    z-20*/}
        {/*                    hidden*/}
        {/*                    h-11*/}
        {/*                    w-11*/}
        {/*                    translate-x-1/2*/}
        {/*                    -translate-y-1/2*/}
        {/*                    items-center*/}
        {/*                    justify-center*/}
        {/*                    rounded-full*/}
        {/*                    bg-white*/}
        {/*                    text-gray-700*/}
        {/*                    shadow-lg*/}
        {/*                    ring-1*/}
        {/*                    ring-black/10*/}
        {/*                    transition-all*/}
        {/*                    hover:bg-amber-600*/}
        {/*                    hover:text-white*/}
        {/*                    md:flex*/}
        {/*                "*/}
        {/*                    aria-label="Next categories"*/}
        {/*                >*/}
        {/*                    <ChevronRight size={22} />*/}
        {/*                </button>*/}
        {/*            </div>*/}
        {/*    <div className="w-full flex justify-center items-center">*/}

        {/*        <button className="absolute self-center justify-center p-2 px-3 rounded-2xl w-max flex flex-wrap text-white bg-orange-700 hover:bg-orange-800">*/}
        {/*            <a href="/menu">*/}
        {/*                <p>View Menu</p>*/}
        {/*            </a>*/}
        {/*            <ChevronRight className="w-5 h-5" />*/}

        {/*        </button>*/}
        {/*    </div>*/}
        {/*        </HeadingPara>*/}
        {/*</section>*/}

            <section className="w-full bg-amber-50 py-14">
                <HeadingPara title="Food Categories" para="Curated cuisines. Unforgettable experiences.">

                    {/* Relative container with padding so chevron buttons don't overlap cards */}
                    <div className="relative px-4 sm:px-8 md:px-12">

                        {/* Left Arrow Button */}
                        <button
                            type="button"
                            onClick={() => scroll('left')}
                            className="
              absolute
              left-0
              top-1/2
              z-20
              hidden
              h-11
              w-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              bg-white
              text-gray-700
              shadow-lg
              ring-1
              ring-black/10
              transition-all
              hover:bg-amber-600
              hover:text-white
              md:flex
            "
                            aria-label="Previous categories"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        {/* Carousel Track */}
                        <div
                            ref={carouselRef}
                            className="
              flex
              md:flex-row
              flex-col

              items-center
              gap-6
              overflow-x-auto
              scroll-smooth
              px-1
              pb-4
              pt-2
              snap-x
              snap-mandatory
              [&::-webkit-scrollbar]:hidden
              [-ms-overflow-style:none]
              [scrollbar-width:none]
            "
                        >
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    to={`/menu?category=${category.name.toLowerCase()}`}
                                    className="
                  group
                  shrink-0
                  snap-start
                  w-[290px]
                  overflow-hidden
                  rounded-lg
                  bg-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-2xl
                  sm:w-[310px]
                  lg:w-[292px]
                "
                                >
                                    <div className="h-48 w-full overflow-hidden bg-gray-200">
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            loading="lazy"
                                            className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-110
                    "
                                        />
                                    </div>

                                    <div className="bg-white p-4">
                                        <h3 className="text-center text-xl font-medium text-black">
                                            {category.name}
                                        </h3>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Right Arrow Button */}
                        <button
                            type="button"
                            onClick={() => scroll('right')}
                            className="
              absolute
              right-0
              top-1/2
              z-20
              hidden
              h-11
              w-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              bg-white
              text-gray-700
              shadow-lg
              ring-1
              ring-black/10
              transition-all
              hover:bg-amber-600
              hover:text-white
              md:flex
            "
                            aria-label="Next categories"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </div>

                    {/* View Menu CTA Button - FIXED: Removed 'absolute' and invalid nesting */}
                    <div className="mt-8 flex justify-center items-center">
                        <Link
                            to="/menu"
                            className="
              inline-flex
              items-center
              justify-center
              gap-2
              px-6
              py-3
              rounded-2xl
              font-medium
              text-white
              bg-orange-700
              hover:bg-orange-800
              shadow-md
              transition-all
              hover:scale-102
              active:scale-98
            "
                        >
                            <span>View Menu</span>
                            <ChevronRight className="w-5 h-5" />
                        </Link>
                    </div>

                </HeadingPara>
            </section>
        </>
    );
}