import React from 'react';

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-4 py-3 border-b border-gray-200 sticky top-0 bg-white z-50">
            <div className="flex items-center gap-4 flex-1">
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                    {/* Play Store Logo Recreation or generic triangle */}
                    <img
                        src="https://www.gstatic.com/android/market_images/web/favicon_v3.ico"
                        alt="Google Play Logo"
                        className="w-6 h-6"
                    />
                    <span className="text-xl font-medium tracking-tight text-gray-600">Play Store</span>
                </a>

                {/* Search Bar - Hidden on small mobile, visible on desktop usually, but for this clone we'll make it responsive */}
                <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full flex-1 max-w-2xl ml-8">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search for apps & games"
                        className="bg-transparent border-none focus:outline-none w-full text-gray-700 placeholder-gray-500"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </button>
                <img
                    src="https://lh3.googleusercontent.com/a/default-user=s64"
                    alt="User"
                    className="w-8 h-8 rounded-full cursor-pointer"
                />
            </div>
        </nav>
    );
};

export default Navbar;
