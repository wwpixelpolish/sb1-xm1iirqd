import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Helper function to convert YouTube URLs to embed format
const getYouTubeEmbedUrl = (url: string) => {
  // Convert YouTube URL to embed format with autoplay and no controls
  if (url.includes('youtube.com/watch?v=')) {
    const videoId = url.split('v=')[1].split('&')[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1&rel=0`;
  } else if (url.includes('youtu.be/')) {
    const videoId = url.split('youtu.be/')[1].split('?')[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1&rel=0`;
  }
  return url;
};

interface Example {
  id: number;
  title: string;
  category: string;
  ratio: string;
  package: string;
  features: string[];
  videoUrl: string;
  thumbnailUrl: string;
}

interface VideoModalProps {
  isOpen: boolean;
  examples?: Example[];
  initialVideoIndex?: number;
  singleVideoUrl?: string;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ 
  isOpen, 
  examples, 
  initialVideoIndex = 0,
  singleVideoUrl,
  onClose 
}) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(initialVideoIndex || 0);

  useEffect(() => {
    setCurrentVideoIndex(initialVideoIndex || 0);
  }, [initialVideoIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (event.key === 'ArrowLeft') {
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      } else if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentVideoIndex, examples]);

  if (!isOpen) return null;

  // Handle single video mode
  if (singleVideoUrl) {
    const isYouTube = singleVideoUrl.includes('youtube.com') || singleVideoUrl.includes('youtu.be');
    
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative w-full max-w-6xl aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full p-2 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Video Player */}
            <div className="w-full h-full">
              {isYouTube ? (
                <iframe
                  src={getYouTubeEmbedUrl(singleVideoUrl)}
                  title="Video"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={singleVideoUrl}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                  style={{ backgroundColor: '#000' }}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // Handle examples array mode
  if (!examples || !examples.length) return null;

  const currentExample = examples[currentVideoIndex];
  const isYouTube = currentExample?.videoUrl.includes('youtube.com') || currentExample?.videoUrl.includes('youtu.be');

  const goToPrevious = () => {
    setCurrentVideoIndex((prev) => (prev === 0 ? examples.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentVideoIndex((prev) => (prev === examples.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative w-full max-w-6xl aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full p-2 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          
          {/* Navigation Buttons */}
          {examples.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full p-3 transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full p-3 transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Video Player */}
          <div className="w-full h-full">
            {isYouTube ? (
              <iframe
                key={currentVideoIndex} // Force re-render when video changes
                src={getYouTubeEmbedUrl(currentExample.videoUrl)}
                title={currentExample.title}
                className="w-full h-full rounded-xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                key={currentVideoIndex} // Force re-render when video changes
                src={currentExample.videoUrl}
                className="w-full h-full object-contain rounded-xl"
                controls
                autoPlay
                playsInline
                style={{ backgroundColor: '#000' }}
              />
            )}
          </div>

          {/* Video counter positioned below video */}
          {examples.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gray-800/90 text-white px-4 py-2 rounded-full text-sm">
                {currentVideoIndex + 1} / {examples.length}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};