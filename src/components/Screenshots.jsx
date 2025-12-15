import React from 'react';

const Screenshots = () => {
  // Creating an array of 5 generic placeholders (shows 5 on mobile for scrolling, 4 on desktop)
  const screenshots = Array(5).fill(0);

  return (
    <div className="mb-8 overflow-x-auto pb-4 scrollbar-hide">
      <div className="flex gap-4 min-w-max px-4 md:px-0">
        {screenshots.map((_, i) => (
          <div key={i} className={`w-[180px] h-[320px] md:w-[240px] md:h-[426px] bg-gray-100 rounded-xl shadow-sm border border-gray-200 flex items-center justify-center overflow-hidden relative ${i >= 4 ? 'md:hidden' : ''}`}>
            {/* Placeholder Image State */}
            <span className="text-gray-400 text-sm">Screenshot {i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Screenshots;
