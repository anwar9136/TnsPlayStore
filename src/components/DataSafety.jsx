import React from 'react';

const DataSafety = () => {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:hover:bg-transparent">
                <h2 className="text-lg font-medium text-gray-900">Data safety</h2>
                <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Safety starts with understanding how developers collect and share your data. Data privacy and security practices may vary based on your use, region, and age. The developer provided this information and may update it over time.
            </p>

            <div className="border border-gray-200 rounded-lg p-6 space-y-4">
                <div className="flex items-start gap-4">
                    <div className="mt-1">
                        <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-900">This app may share these data types with third parties</h3>
                        <p className="text-xs text-gray-500">Personal info, Financial info, and 2 others</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="mt-1">
                        <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-900">This app may collect these data types</h3>
                        <p className="text-xs text-gray-500">Location, Personal info, and 10 others</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="mt-1">
                        <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-900">Data is encrypted in transit</h3>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="mt-1">
                        <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-900">You can request that data be deleted</h3>
                    </div>
                </div>

                <div className="pt-2">
                    <a href="#" className="text-emerald-600 text-sm font-medium hover:underline">See details</a>
                </div>
            </div>
        </div>
    );
};

export default DataSafety;
