import React from 'react';

const RatingsReviews = () => {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:hover:bg-transparent">
                <h2 className="text-lg font-medium text-gray-900">Ratings and reviews</h2>
                <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </div>

            <p className="text-xs text-gray-500 mb-6">
                Ratings and reviews are verified and are from people who use the same type of device that you use
            </p>

            {/* Rating Breakdown */}
            <div className="flex items-start gap-8 mb-8">
                <div className="flex flex-col">
                    <span className="text-6xl font-medium text-gray-900">4.2</span>
                    <div className="flex text-emerald-700 my-1 text-xs">
                        {'★★★★☆'}
                        {/* Using text stars for simplicity or SVGs */}
                        <div className="flex">
                            {[1, 2, 3, 4].map(i => (
                                <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                            ))}
                            <svg className="w-3 h-3 fill-current opacity-30" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                        </div>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">24.2M reviews</span>
                </div>

                <div className="flex-1 max-w-xs space-y-1 pt-2">
                    {[70, 45, 25, 15, 10].map((width, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <span className="text-[10px] font-medium text-gray-600 w-2 text-right">{5 - i}</span>
                            <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${width}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Review 1 */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">R</div>
                    <span className="text-sm font-medium text-gray-900">Rahul Verma</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-emerald-700 text-xs gap-0.5">
                        {[1, 2, 3, 4, 5].map(i => (
                            <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                        ))}
                    </div>
                    <span className="text-xs text-gray-500">Jan 20, 2025</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                    Widely regarded as the most reliable trading app in India. Lets you analyze stocks for real market moves and execute trades seamlessly. Very intuitive interface.
                </p>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-500">Did you find this helpful?</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-300 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-50">Yes</button>
                        <button className="px-3 py-1 border border-gray-300 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-50">No</button>
                    </div>
                </div>
            </div>

            {/* Review 2 */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">S</div>
                    <span className="text-sm font-medium text-gray-900">Sneha Patel</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-emerald-700 text-xs gap-0.5">
                        {[1, 2, 3, 4].map(i => (
                            <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                        ))}
                        <svg className="w-3 h-3 text-gray-300 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>

                    </div>
                    <span className="text-xs text-gray-500">Jan 15, 2025</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                    Good if you want a mix of technical analysis and fundamental data. It's among the top apps for stock trading as per recent 2025 lists.
                </p>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-500">Did you find this helpful?</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-300 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-50">Yes</button>
                        <button className="px-3 py-1 border border-gray-300 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-50">No</button>
                    </div>
                </div>
            </div>

            <button className="text-emerald-600 text-sm font-medium hover:underline">See all reviews</button>

        </div>
    );
};

export default RatingsReviews;
