import React from 'react';

const WhatsNew = () => {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:hover:bg-transparent">
                <h2 className="text-lg font-medium text-gray-900">What's new</h2>
                <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </div>

            <div className="text-sm text-gray-600 space-y-1 mb-6">
                <p className="text-gray-500 text-xs mb-2">Jan 18, 2025</p>
                <p>• Advanced charting tools with 50+ new indicators</p>
                <p>• Enhanced real-time market data streaming</p>
                <p>• New "Smart Alerts" for price movements</p>
                <p>• Performance improvements and minor bug fixes</p>
            </div>
        </div>
    );
};

export default WhatsNew;
