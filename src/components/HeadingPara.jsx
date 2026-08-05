export default function HeadingPara({ darkMode, children }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className={`text-3xl font-extrabold font-montserrat sm:text-5xl ${darkMode ? 'text-white' : 'text-black'}`}>
          Food Categories
        </h2>
        <p className={`para mt-3 max-w-2xl mx-auto 
              ${darkMode ? 'text-gray-300' : 'text-gray-500'} sm:mt-4`}>
          Curated cuisines. Unforgettable experiences.
        </p>
      </div>

      {children}
    </div>
  );
}
