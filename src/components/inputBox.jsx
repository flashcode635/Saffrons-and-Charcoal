export const InputBox = ({darkMode,searchQuery,setSearchQuery}) => {
    return(
        <>
                {/* Input Field */}
  <input
    type="text"
    className={`block font-sans w-full pl-10 pr-12 py-3 text-sm rounded-lg transition-all duration-200 ease-in-out
      ${darkMode 
        ? 'bg-gray-800 text-white placeholder-gray-400 border-gray-600 hover:border-gray-500 focus:bg-gray-700' 
        : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300 hover:border-gray-400 focus:bg-white'
      } 
      border-2 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 shadow-sm hover:shadow-md`}
    placeholder="Search menu items..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
  />

  {/* Clear Button (visible when there's input) */}
  {searchQuery && (
    <button
      onClick={() => setSearchQuery('')}
      className={`absolute inset-y-0 right-0 pr-3 flex items-center transition-opacity duration-200 ${
        darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'
      }`}
    >
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  )}
        </>
    )
}