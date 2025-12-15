import React from 'react';

const AppHeader = ({ installState, progress }) => {
    const isInstalling = installState === 'downloading' || installState === 'pending';
    const isPending = installState === 'pending';

    // Calculate stroke offset for progress (radius ~44 -> circ ~276)
    // Larger desktop radius ~68 -> circ ~427
    // We will use a relative SVG system to keep it simpler or just set fixed sizes that match the container.
    // Let's use absolute positioning with a standard viewBox.

    // Mobile: w-24 (96px) -> radius 48. Desktop: w-36 (144px) -> radius 72.
    // We want the ring to be slightly larger than the icon.

    return (
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 mt-4 md:mt-8 mb-6">
            {/* App Icon PlaceHolder - Desktop: Left, Mobile: Top often, but taking cue from simple layout */}
            <div className="flex-shrink-0 mx-auto md:mx-0 relative">
                {/* Progress Ring Overlay */}
                {isInstalling && (
                    <div className="absolute -inset-1 z-0">
                        <svg className="w-full h-full -rotate-90 text-[#01875f]" viewBox="0 0 100 100">
                            {/* Background Ring */}
                            <circle cx="50" cy="50" r="49" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                            {/* Progress Ring */}
                            {isPending ? (
                                <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="3"
                                    strokeDasharray="30 270" strokeLinecap="round"
                                    className="animate-spin origin-center"
                                />
                            ) : (
                                <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="3"
                                    strokeDasharray="307.8"
                                    strokeDashoffset={307.8 - (307.8 * progress) / 100}
                                    strokeLinecap="round"
                                    className="transition-all duration-200 ease-linear"
                                />
                            )}
                        </svg>
                    </div>
                )}

                <div className={`
                    w-24 h-24 md:w-36 md:h-36 shadow-sm flex items-center justify-center overflow-hidden relative z-10 transition-all duration-300
                    ${isInstalling ? 'rounded-full p-1' : 'rounded-2xl'}
                `}>
                    <img src="/newlogonobg.png" alt="TradeNStocko Logo" className={`w-full h-full object-cover transition-all duration-300 ${isInstalling ? 'rounded-full' : ''}`} />
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-medium text-gray-900 mb-1">TradeNStocko</h1>
                <a href="#" className="text-emerald-600 font-medium text-sm md:text-base mb-4 hover:underline">
                    TradeNStocko Team
                </a>

                {/* Stats Row */}
                <div className="flex items-center gap-6 md:gap-8 text-sm text-gray-600">
                    <div className="flex flex-col items-center justify-center relative pr-6 md:pr-8 after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-4 after:w-[1px] after:bg-gray-300">
                        <div className="flex items-center font-bold text-gray-900 gap-1">
                            <span>4.2</span>
                            <svg className="w-3 h-3 text-gray-900 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                        </div>
                        <span className="text-xs text-gray-500 mt-1">2K reviews</span>
                    </div>

                    <div className="flex flex-col items-center justify-center relative pr-6 md:pr-8 after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-4 after:w-[1px] after:bg-gray-300">
                        <span className="font-bold text-gray-900">25K+</span>
                        <span className="text-xs text-gray-500 mt-1">Downloads</span>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <span className="font-bold text-gray-900 border border-black text-[10px] px-1 rounded-sm leading-tight h-4 flex items-center">3+</span>
                        <span className="text-xs text-gray-500 mt-1">Rated for 3+</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppHeader;
