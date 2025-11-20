import React, { useCallback } from 'react';
import { GeneratedImage } from '../types';
import { Spinner } from './Spinner';

interface ImageViewerProps {
  image: GeneratedImage | null;
  isOpen: boolean;
  onClose: () => void;
  onRemix: (image: GeneratedImage) => void;
  isRemixing: boolean;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ image, isOpen, onClose, onRemix, isRemixing }) => {
  
  const handleDownload = useCallback(() => {
    if (!image) return;
    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${image.base64}`;
    link.download = `vibecheck-${image.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [image]);

  if (!isOpen || !image) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-fade-in">
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors z-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="relative w-full h-full max-w-md flex flex-col items-center justify-center">
        {/* Image Container - Preserves Aspect Ratio Visual */}
        <div className="relative w-full aspect-[9/16] max-h-[75vh] rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/20 border border-white/10">
           <img 
             src={`data:image/jpeg;base64,${image.base64}`} 
             alt={image.prompt}
             className="w-full h-full object-cover"
           />
        </div>
        
        {/* Action Bar */}
        <div className="mt-8 flex gap-4 w-full max-w-xs">
          <button 
            onClick={handleDownload}
            className="flex-1 bg-white text-black font-bold py-3 px-6 rounded-xl hover:bg-gray-200 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </button>
          
          <button 
            onClick={() => onRemix(image)}
            disabled={isRemixing}
            className="flex-1 bg-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-purple-500 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isRemixing ? (
              <>
                <Spinner />
                <span>Remixing...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Remix
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
