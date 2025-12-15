import React from 'react';

const SimilarApps = () => {
  const apps = [
    { name: "Telegram", rating: "4.5", img: "https://play-lh.googleusercontent.com/ZU9cSsyIJZo6Oy7HTHiEPwZg0m2Crep-d5ZrfajqtsH-qgUXSqKpNA2FpPDTn-7qA5Q=w240-h480-rw" },
    { name: "Messenger", rating: "3.9", img: "https://play-lh.googleusercontent.com/JfQNUnohpuq5IP65WN9C109VjLjDEj2tZYlPtComLznQfGeeoesubOaHGBcpZdXKuHU=w240-h480-rw" },
    { name: "Pinterest", rating: "4.6", img: "https://play-lh.googleusercontent.com/6CFQQ0b9r5fzF1v6f0gIirWsOGL7sGWkJifuUQxxhbCMcBx5aSG_cNXpjDKDn5c1jwjq=w240-h480-rw" },
    { name: "Discord", rating: "4.5", img: "https://play-lh.googleusercontent.com/0oO5sAneb9lJP6l8c6DH4aj6f85qNpplQVHmPmbbBxAukDnlO7DarDW0b-kEIHa8SQ=w240-h480-rw" },
    { name: "Snapchat", rating: "4.1", img: "https://play-lh.googleusercontent.com/nC95iM2f4dXas2K5x-heZ_uUVH9oc-mnlQF9phleiU2Kfk_Z1Rmwrbwv0QOdwQ__T4A=w240-h480-rw" },
    { name: "Viber", rating: "4.3", img: "https://play-lh.googleusercontent.com/EbQM-vsHv42Hg6qZvuK47q_cK3-KObc9GRlhNBWebX0AWrg5nMD92Kniqz8Z1BFpD3U=w240-h480-rw" },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between py-4 cursor-pointer hover:bg-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:hover:bg-transparent">
        <h2 className="text-lg font-medium text-gray-900">Similar apps</h2>
        <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
        {apps.map((app, i) => (
          <div key={i} className="flex flex-col gap-2 w-[100px] flex-shrink-0 cursor-pointer group">
            <div className="w-[100px] h-[100px] rounded-2xl shadow-sm overflow-hidden group-hover:shadow-md transition-shadow bg-gray-100">
              <img src={app.img} alt={app.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-900 font-medium truncate">{app.name}</span>
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <span>{app.rating}</span>
                <svg className="w-3 h-3 text-gray-800 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarApps;
