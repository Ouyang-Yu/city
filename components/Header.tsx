import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center justify-center py-8 px-4 text-center">
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 w-16 h-16 rounded-2xl mb-4 shadow-lg shadow-purple-500/30 flex items-center justify-center">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
         </svg>
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
        VibeCheck
      </h1>
      <p className="text-gray-400 mt-2 text-sm max-w-xs">
        Describe your vibe. Get 4 unique wallpapers.
      </p>
    </header>
  );
};
