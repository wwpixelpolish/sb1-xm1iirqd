import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

interface VideoThumbnailProps {
  thumbnail: string;
  title: string;
  duration: string;
  type: string;
  index?: number;
}

export const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
  thumbnail,
  title,
  duration,
  type,
  index = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-700 hover:border-purple-500/50">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <div className="bg-gradient-to-br from-purple-500 to-teal-500 bg-opacity-90 group-hover:bg-opacity-100 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-all duration-300">
              <Play className="h-8 w-8 text-white fill-current" />
            </div>
          </div>
          <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white text-sm px-2 py-1 rounded">
            {duration}
          </div>
          <div className="absolute bottom-4 left-4 bg-teal-500 text-white text-xs px-2 py-1 rounded-full">
            {type}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
            {title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};