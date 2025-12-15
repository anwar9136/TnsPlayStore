const ActionSection = ({ installState, onInstall, onCancel }) => {
    // We don't need progress here as it is shown in the AppHeader now
    return (
        <div className="flex flex-col gap-6 mb-8">
            {/* Install Button & Actions */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:pl-[144px] md:translate-x-12">

                {installState === 'idle' ? (
                    <button
                        onClick={onInstall}
                        className="bg-[#01875f] hover:bg-[#017250] text-white font-medium rounded-lg px-8 py-2.5 w-full md:w-auto md:min-w-[240px] transition-colors"
                    >
                        Install
                    </button>
                ) : installState === 'installed' ? (
                    <button className="bg-[#01875f] hover:bg-[#017250] text-white font-medium rounded-lg px-8 py-2.5 w-full md:w-auto md:min-w-[240px] transition-colors">
                        Open
                    </button>
                ) : (
                    <div className="flex items-center justify-between w-full md:w-auto md:min-w-[240px] gap-4">
                        <button
                            onClick={onCancel}
                            className="bg-white border border-gray-300 text-[#01875f] font-medium rounded-lg px-8 py-2.5 flex-1 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        {/* Removed linear progress bar and text as requested, now shown in AppHeader */}
                    </div>
                )}

                <div className="flex items-center gap-4 mt-2 md:mt-0">
                    <button className="flex flex-col items-center gap-1 text-[#01875f] w-16 group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                        <span className="text-xs">Share</span>
                    </button>

                    <button className="flex flex-col items-center gap-1 text-[#01875f] w-16 group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                        <span className="text-xs">Wishlist</span>
                    </button>
                </div>
            </div>

            {/* Device Info */}
            <div className="flex items-center justify-center md:justify-start gap-3 text-sm text-gray-600 md:pl-[144px] md:translate-x-12">
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span>This app is available for your device</span>
            </div>
        </div>
    );
};

export default ActionSection;
