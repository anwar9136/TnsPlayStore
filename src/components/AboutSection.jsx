import React from 'react';

const AboutSection = () => {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:hover:bg-transparent">
                <h2 className="text-lg font-medium text-gray-900">About this app</h2>
                <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                TradeNStocko is your premier destination for smart trading and investment analysis. Stay ahead of the market with real-time data, advanced charting tools, and personalized stock insights. Whether you're a seasoned trader or just starting your investment journey, TradeNStocko provides the tools you need to make informed decisions. Access global markets, track your portfolio performance, and execute trades with confidence. 📈
            </p>

            <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 border border-gray-300 rounded-full text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 cursor-pointer">
                    Finance
                </span>
                <span className="px-3 py-1 border border-gray-300 rounded-full text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 cursor-pointer">
                    Stock Market
                </span>
                <span className="px-3 py-1 border border-gray-300 rounded-full text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 cursor-pointer">
                    Trading
                </span>
            </div>
        </div>
    );
};

export default AboutSection;
