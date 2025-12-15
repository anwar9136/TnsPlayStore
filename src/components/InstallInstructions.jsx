import React from 'react';

const InstallInstructions = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn font-sans">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-[340px] overflow-hidden relative animate-scaleIn flex flex-col">

                {/* Header - Clean & Simple */}
                <div className="pt-8 pb-4 text-center px-4">
                    <h2 className="text-xl font-black text-[#d32f2f] leading-tight uppercase tracking-tight">
                        How to Install<br />
                        <span className="text-black">TradeNStocko App</span>
                    </h2>
                </div>

                {/* Steps List */}
                <div className="px-6 pb-6 flex flex-col gap-6">

                    {/* Step 1 */}
                    <div className="flex gap-4 items-start">
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#d32f2f] text-white flex items-center justify-center text-sm font-bold shadow-md mt-0.5">1</div>
                        <div className="flex-1">
                            <p className="text-gray-800 text-sm leading-relaxed font-medium mb-3">
                                Open <span className="font-bold border-b border-gray-300">Settings</span> and turn on <span className="font-bold border-b border-gray-300">Unknown Sources</span>. <span className="text-[#2e7d32] bg-green-50 px-1 rounded text-xs font-bold whitespace-nowrap">100% SAFE</span>
                            </p>

                            {/* Visual Aid: Icons Flow (Reference Style) */}
                            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3 border border-gray-100">
                                {/* Settings Icon */}
                                <div className="flex flex-col items-center gap-1">
                                    <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-[9px] font-bold text-gray-400 uppercase">Settings</span>
                                </div>

                                <span className="text-gray-300">➜</span>

                                {/* Security Icon */}
                                <div className="flex flex-col items-center gap-1">
                                    <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-[9px] font-bold text-gray-400 uppercase">Security</span>
                                </div>

                                <span className="text-gray-300">➜</span>

                                {/* Toggle Icon (Unknown Sources) */}
                                <div className="flex flex-col items-center gap-1">
                                    <div className="bg-red-50 text-red-500 px-2 py-1 rounded border border-red-100 flex items-center gap-1">
                                        <div className="w-8 h-4 bg-red-200 rounded-full relative">
                                            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                                        </div>
                                    </div>
                                    <span className="text-[9px] font-bold text-red-400 uppercase leading-none mt-1">Sources</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex gap-4 items-start">
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#d32f2f] text-white flex items-center justify-center text-sm font-bold shadow-md mt-0.5">2</div>
                        <div className="flex-1">
                            <p className="text-gray-800 text-sm leading-relaxed font-medium">
                                Tap the top right menu "<span className="font-black text-black text-lg align-middle leading-none px-1">⋮</span>" and select "<span className="font-bold border-b border-gray-300">Downloads</span>".
                            </p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex gap-4 items-start">
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#d32f2f] text-white flex items-center justify-center text-sm font-bold shadow-md mt-0.5">3</div>
                        <div className="flex-1">
                            <p className="text-gray-800 text-sm leading-relaxed font-medium">
                                Click on <span className="font-bold bg-yellow-100 px-1 rounded">TradeNStocko.apk</span> to install.
                            </p>
                        </div>
                    </div>

                </div>

                {/* Footer Features - Clean Icons */}
                <div className="px-5 py-6 bg-white border-t border-gray-100 flex justify-between items-start text-center">

                    <div className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                            <svg className="w-6 h-6 text-[#d32f2f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div className="text-[10px] text-gray-500 font-bold leading-tight">
                            Instant<br />Execution
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                            <svg className="w-6 h-6 text-[#2e7d32]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div className="text-[10px] text-gray-500 font-bold leading-tight">
                            100%<br />Legal & Safe
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                            <svg className="w-6 h-6 text-[#f57c00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <div className="text-[10px] text-gray-500 font-bold leading-tight">
                            Premium<br />Support
                        </div>
                    </div>

                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <style jsx>{`
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
        }
        @keyframes scaleIn {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .animate-scaleIn {
            animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
        </div>
    );
};

export default InstallInstructions;
