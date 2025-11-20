import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Gallery } from './components/Gallery';
import { ImageViewer } from './components/ImageViewer';
import { Spinner } from './components/Spinner';
import { generateWallpaper, remixWallpaper } from './services/geminiService';
import { GeneratedImage, GenerationState } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);
  const [status, setStatus] = useState<GenerationState>({
    isGenerating: false,
    isRemixing: false,
    error: null,
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setStatus({ isGenerating: true, isRemixing: false, error: null });
    // Clear previous images to show fresh state or keep them? 
    // Requirements imply "batch". Let's clear them to make the new batch obvious.
    setImages([]); 

    try {
      // Generate 4 images in parallel
      const promises = Array(4).fill(null).map(() => generateWallpaper(prompt));
      const results = await Promise.all(promises);

      const newImages: GeneratedImage[] = results.map((base64) => ({
        id: crypto.randomUUID(),
        base64,
        prompt,
        timestamp: Date.now(),
      }));

      setImages(newImages);
    } catch (err: any) {
      setStatus(prev => ({ ...prev, error: err.message || "Failed to generate wallpapers. Please try again." }));
    } finally {
      setStatus(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const handleRemix = async (sourceImage: GeneratedImage) => {
    if (status.isRemixing) return;

    setStatus(prev => ({ ...prev, isRemixing: true, error: null }));

    try {
      // Generate 4 remixes in parallel based on the source image
      const promises = Array(4).fill(null).map(() => remixWallpaper(sourceImage.base64, sourceImage.prompt));
      const results = await Promise.all(promises);

      const remixImages: GeneratedImage[] = results.map((base64) => ({
        id: crypto.randomUUID(),
        base64,
        prompt: `Remix of: ${sourceImage.prompt}`,
        timestamp: Date.now(),
      }));

      // Close modal and show new batch
      setSelectedImage(null);
      setImages(remixImages);
    } catch (err: any) {
       setStatus(prev => ({ ...prev, error: err.message || "Failed to remix wallpaper." }));
    } finally {
       setStatus(prev => ({ ...prev, isRemixing: false }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center relative">
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center">
        
        {status.error && (
          <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm max-w-md text-center">
            {status.error}
          </div>
        )}

        {status.isGenerating ? (
          <div className="flex flex-col items-center justify-center flex-1 min-h-[300px]">
            <div className="scale-150 mb-6">
              <Spinner />
            </div>
            <p className="text-gray-400 animate-pulse">Dreaming up your vibe...</p>
          </div>
        ) : (
           <Gallery images={images} onSelect={setSelectedImage} />
        )}
        
        {!status.isGenerating && images.length === 0 && !status.error && (
           <div className="flex-1 flex items-center justify-center text-gray-600 italic text-sm pb-20">
             Enter a prompt below to start
           </div>
        )}
      </main>

      {/* Sticky Bottom Input */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/95 to-transparent z-40 pb-8">
        <form onSubmit={handleGenerate} className="max-w-2xl mx-auto relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., rainy cyberpunk lo-fi city"
            className="w-full bg-gray-900/80 backdrop-blur-md border border-gray-700 text-white rounded-full py-4 pl-6 pr-32 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-2xl transition-all placeholder-gray-500"
            disabled={status.isGenerating}
          />
          <button
            type="submit"
            disabled={status.isGenerating || !prompt.trim()}
            className="absolute right-2 top-2 bottom-2 bg-white text-black font-bold rounded-full px-6 hover:bg-gray-200 disabled:opacity-50 disabled:hover:bg-white transition-colors flex items-center gap-2"
          >
            {status.isGenerating ? (
              <Spinner />
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
            <span className="hidden sm:inline">Go</span>
          </button>
        </form>
      </div>

      {/* Full Screen Viewer Modal */}
      <ImageViewer 
        image={selectedImage} 
        isOpen={!!selectedImage} 
        onClose={() => setSelectedImage(null)} 
        onRemix={handleRemix}
        isRemixing={status.isRemixing}
      />
    </div>
  );
};

export default App;
