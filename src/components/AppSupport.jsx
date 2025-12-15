import React from 'react';

const AppSupport = () => {
    return (
        <div className="mb-12">
            <div className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:hover:bg-transparent">
                <h2 className="text-lg font-medium text-gray-900">App support</h2>
                <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>

            <div className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                <div className="p-4 hover:bg-gray-50 flex items-center gap-4">
                    <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700">Website</span>
                        <a href="#" className="text-xs text-gray-500 hover:underline">https://www.tradenstocko.com</a>
                    </div>
                </div>

                <div className="p-4 hover:bg-gray-50 flex items-center gap-4">
                    <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700">Support Email</span>
                        <a href="#" className="text-xs text-gray-500 hover:underline">support@tradenstocko.com</a>
                    </div>
                </div>

                <div className="p-4 hover:bg-gray-50 flex items-center gap-4">
                    <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700">Privacy Policy</span>
                        <a href="#" className="text-xs text-gray-500 hover:underline">View Policy</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppSupport;
