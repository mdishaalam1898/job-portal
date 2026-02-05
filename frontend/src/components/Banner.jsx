
import { FiSearch, FiMapPin } from "react-icons/fi"; 

const Banner = ({query, handleInputChange, location, handleLocationChange}) => {


  return (
    <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4 md:py-20 py-14">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-gray-900 dark:text-white mb-6 leading-tight">
        Find Your <span className="text-indigo-600 dark:text-indigo-400">Dream Job</span> Today
      </h1>

      <p className="text-lg md:text-xl text-center text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-10">
        Thousands of opportunities in software engineering, full-stack development, data science, UI/UX, DevOps, AI/ML, and tech roles across top companies are waiting for you!
      </p>

      {/* Search Form */}
      <form  className="w-full max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Job Title Input */}
          <div className="relative flex-1">
            <div className="flex items-center bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-300 dark:border-gray-600 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all">
            
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <FiSearch className="h-6 w-6 text-gray-400" />
              </div>

              <input
                type="text"
                name="title"
                id="title"
                placeholder="What position are you looking for?"
                value={query}
                onChange={handleInputChange}
                className="block w-full border-0 bg-transparent py-4 pl-12 pr-4 
                           text-gray-900 dark:text-gray-100 
                           placeholder:text-gray-500 dark:placeholder:text-gray-400 
                           focus:outline-none sm:text-lg"
              />
            </div>
          </div>

          {/* Location Input */}
          <div className="relative flex-1">
            <div className="flex items-center bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-300 dark:border-gray-600 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all">
             
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <FiMapPin className="h-6 w-6 text-gray-400" />
              </div>

              <input
                type="text"
                name="location"
                id="location"
                placeholder="Location (e.g., Bengaluru, Remote)"
                value={location}
                onChange={handleLocationChange}
                className="block w-full border-0 bg-transparent py-4 pl-12 pr-4 
                           text-gray-900 dark:text-gray-100 
                           placeholder:text-gray-500 dark:placeholder:text-gray-400 
                           focus:outline-none sm:text-lg"
              />
            </div>
          </div>

          {/* Search Button */}
          <div className="md:self-stretch">
            <button
              type="submit"
              className="w-full cursor-pointer h-full px-10 py-4 bg-indigo-600 text-white font-semibold text-lg rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition shadow-lg"
            >
              Search
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Banner;