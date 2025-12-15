import React from 'react';

const Screenshots = () => {
  const screenshots = [
    "/a1.jpeg",
    "/a2.jpeg",
    "/a3.jpeg",
    "/a4.jpeg",
    "/a5.jpeg"
  ];

  return (
    <div className="mb-8 overflow-x-auto pb-4 scrollbar-hide">
      <div className="flex gap-4 min-w-max px-4 md:px-0">
        {screenshots.map((src, i) => (
          <div key={i} className={`w-[180px] h-[320px] md:w-[240px] md:h-[426px] rounded-xl shadow-md border border-gray-100 flex items-center justify-center overflow-hidden relative ${i >= 4 ? 'md:hidden' : ''}`}>
            <img src={src} alt={`Screenshot ${i + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Screenshots;
