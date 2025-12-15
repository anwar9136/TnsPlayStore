import React, { useEffect, useState } from 'react';

const InstallPopup = ({ isOpen, progress, onClose }) => {
    const [candles, setCandles] = useState([]);

    // Generate random candle data for animation
    useEffect(() => {
        if (isOpen) {
            const generateCandles = () => {
                const newCandles = Array.from({ length: 8 }, (_, i) => ({
                    height: Math.random() * 40 + 10,
                    y: Math.random() * 30 + 20,
                    isGreen: Math.random() > 0.4, // More green than red for bullish look
                    delay: i * 0.1
                }));
                setCandles(newCandles);
            };
            generateCandles();
            const interval = setInterval(generateCandles, 2000);
            return () => clearInterval(interval);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn font-sans">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[340px] overflow-hidden relative animate-scaleIn flex flex-col border border-gray-100">

                {/* Header Section */}
                <div className="pt-8 pb-4 text-center px-4">
                    <h2 className="text-2xl font-bold text-gray-900 leading-tight tracking-tight">
                        Register now<br />
                        <span className="text-gray-500 text-lg font-medium">within </span>
                        <span className="text-[#01875f] font-extrabold text-xl">15 minutes</span>
                    </h2>
                    <div className="mt-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                        Professional Trading Platform
                    </div>
                </div>

                {/* Hero Visual: Live Chart Concept */}
                <div className="flex-1 flex flex-col items-center justify-center py-2 relative w-full overflow-hidden">

                    {/* Chart Background Grid */}
                    <div className="absolute inset-0 opacity-5">
                        <svg width="100%" height="100%">
                            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="black" strokeWidth="0.5" />
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>
                    </div>

                    {/* Dynamic Chart Container */}
                    <div className="relative w-full h-40 flex items-end justify-center gap-2 px-8 pb-4">
                        {/* Connecting Line (Simulated Moving Average) */}
                        <div className="absolute top-0 w-full h-full opacity-20">
                            <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
                                <path d="M0,80 C50,70 100,90 150,50 C200,10 250,30 300,20" fill="none" stroke="#01875f" strokeWidth="4" />
                            </svg>
                        </div>

                        {/* Candles */}
                        {candles.map((candle, i) => (
                            <div
                                key={i}
                                className="w-4 rounded-sm relative flex items-center justify-center transition-all duration-1000 ease-in-out"
                                style={{
                                    height: `${candle.height}px`,
                                    backgroundColor: candle.isGreen ? '#01875f' : '#ef4444',
                                    transform: `translateY(${-candle.y}px)`
                                }}
                            >
                                {/* Wick */}
                                <div className="absolute w-[1px] h-[140%] bg-current opacity-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                            </div>
                        ))}
                    </div>

                    {/* Floating Price Pill */}
                    <div className="absolute top-4 right-6 bg-[#01875f] text-white text-xs font-bold px-2 py-1 rounded shadow-lg animate-pulse">
                        +24.5% ▲
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="pb-8 px-6 w-full text-center relative z-10 bg-white">

                    {/* Download Progress */}
                    <div className="mb-4">
                        <div className="flex justify-between items-baseline mb-1 px-1">
                            <span className="text-xs font-bold text-gray-400">DOWNLOADING ASSETS</span>
                            <span className="text-xs font-bold text-[#01875f]">{Math.round(progress)}%</span>
                        </div>
                        <div className="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#01875f] rounded-full transition-all duration-300"
                                style={{ width: `${Math.max(5, progress)}%` }}
                            />
                        </div>
                    </div>

                    {/* Safety Badge */}
                    <div className="flex items-center justify-center gap-2 bg-green-50 py-2 px-4 rounded-lg border border-green-100">
                        <svg className="w-5 h-5 text-[#01875f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-[#01875f] font-bold text-sm">
                            Don't worry. It's 100% safe.
                        </span>
                    </div>

                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-1.5 text-gray-300 hover:text-gray-500 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
            from { transform: scale(0.95) translateY(10px); opacity: 0; }
            to { transform: scale(1) translateY(0); opacity: 1; }
        }
        .animate-scaleIn {
            animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
        </div>
    );
};

export default InstallPopup;
