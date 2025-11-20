import React from 'react';
import { GeneratedImage } from '../types';

interface GalleryProps {
  images: GeneratedImage[];
  onSelect: (image: GeneratedImage) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ images, onSelect }) => {
  if (images.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-4xl px-4 pb-32">
      {images.map((img) => (
        <div 
          key={img.id}
          onClick={() => onSelect(img)}
          className="group relative aspect-[9/16] bg-gray-800 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
        >
          <img 
            src={`data:image/jpeg;base64,${img.base64}`}
            alt={img.prompt}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        </div>
      ))}
    </div>
  );
};
