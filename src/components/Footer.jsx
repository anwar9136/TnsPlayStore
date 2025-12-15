import React from 'react';

const Footer = () => {
    return (
        <footer className="mt-12 py-8 border-t border-gray-200">
            <div className="max-w-[1100px] mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500">
                    <div className="flex gap-6 flex-wrap justify-center md:justify-start">
                        <a href="#" className="hover:text-gray-900">Terms of Service</a>
                        <a href="#" className="hover:text-gray-900">Privacy</a>
                        <a href="#" className="hover:text-gray-900">About Google Play</a>
                        <a href="#" className="hover:text-gray-900">Developers</a>
                        <a href="#" className="hover:text-gray-900">Google Store</a>
                    </div>

                    <div className="flex gap-6 flex-wrap justify-center md:justify-end">
                        <div className="flex items-center gap-2">
                            <span>English (United States)</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400 mt-6">
                    <div className="flex gap-4">
                        {/* Google logo text style placeholder */}
                        <span className="text-gray-500 font-medium">Google</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
