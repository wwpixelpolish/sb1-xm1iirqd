import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { VideoModal } from '../components/VideoModal';
import { FAQSection } from '../components/FAQSection';

export const Examples: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [filterRatio, setFilterRatio] = useState('all');

  const openVideoModal = (index: number) => {
    setSelectedVideoIndex(index);
    setIsModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsModalOpen(false);
    setSelectedVideoIndex(0);
  };

  const examples = [
    {
      id: 11,
      title: '207 Sandpiper',
      category: 'Lakehouse',
      ratio: '16:9',
      package: 'Polished',
      features: ['Branding', 'Voiceover', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/207%20Sandpiper(4).webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/207%20Sandpiper%20Thumbnail.webm',
    },
    {
      id: 9,
      title: '9726 Sunset Dr',
      category: 'Single Family Home',
      ratio: '16:9',
      package: 'Polished',
      features: ['Virtual Staging', 'Branded', 'Voiceover', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/9726%20Sunset%20Dr%20Branded(1).webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/9726%20Sunset%20Dr%20Branded%20Thumbnail.webm',
    },
    {
      id: 1,
      title: '12566 Compassplant Dr',
      category: 'Single Family Home',
      ratio: '16:9',
      package: 'Polished',
      features: ['Branding', 'Voiceover', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/12566%20Compassplant%20Dr,%20Frisco,%20TX%2075035%20Briti.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/12566%20Compassplant%20Dr,%20Frisco,%20TX%2075035%20Briti%20thumbnail_1.webm',
    },
    {
      id: 2,
      title: '1616 Keneipp Rd',
      category: 'Single Family Home',
      ratio: '16:9',
      package: 'Essential',
      features: ['Virtual Staging', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/1616%20Keneipp%20Rd.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/1616%20Keneipp%20Rd%20Thumbnail.webm',
    },
    {
      id: 3,
      title: '17 Gettysburg Ln',
      category: 'Single Family Home',
      ratio: '9:16',
      package: 'Polished',
      features: ['Branding', 'Voiceover', '9:16'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/17%20Gettysburg%20Ln%20Mobile.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/17%20Gettysburg%20Ln%20Mobile%20Thumbnail.webm',
    },
    {
      id: 4,
      title: '4029 Windy Point',
      category: 'Ranch',
      ratio: '4:5',
      package: 'Essential',
      features: ['Fly Through', '4:5'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/4029%20Windy%20Point%20Instagram.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/4029%20Windy%20Point%20Instagram%20Thumbnail.webm',
    },
    {
      id: 5,
      title: '4660 New Water',
      category: 'Condo',
      ratio: '16:9',
      package: 'Essential',
      features: ['Virtual Staging', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/4660%20New%20Water.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/4660%20New%20Water%20Thumbnail.webm',
    },
    {
      id: 6,
      title: '6362 Belz Rd',
      category: 'Ranch',
      ratio: '9:16',
      package: 'Essential',
      features: ['9:16'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/6362%20Belz%20Rd.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/6362%20Belz%20Rd%20Thumbnail.webm',
    },
    {
      id: 7,
      title: '7583 Mountain View Rd',
      category: 'Ranch',
      ratio: '16:9',
      package: 'Essential',
      features: ['Branding', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/7583%20Mountain%20View%20Rd(1).webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/7583%20Mountain%20View%20Rd%20Thumbnail%202.webm',
    },
    {
      id: 8,
      title: '9121 Crockett',
      category: 'Single Family Home',
      ratio: '16:9',
      package: 'Custom',
      features: ['Custom Branding', 'Voiceover', '16:9'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/9121%20Crockett(1).webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/9121%20Crockett%20Thumbnail.webm',
    },
    {
      id: 10,
      title: '5217 Paseo Torguga',
      category: 'Lakehouse',
      ratio: '4:5',
      package: 'Professional',
      features: ['Branding', 'Voiceover', '4:5'],
      videoUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/5217%20Paseo%20Torguga%204-5.webm',
      thumbnailUrl: 'https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/Examples/5217%20Paseo%20Torguga%204-5%20Thumbnail.webm',
    },
  ];

  const filteredExamples = examples;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-900/50 to-teal-900/50 py-16 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Examples
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            See the video examples below and discover how Pixel Polish transforms
            property photos into engaging video content.
          </p>
        </div>
      </section>

      {/* Examples Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExamples.map((example, index) => (
              <LazyVideoThumbnail
                key={example.id}
                example={example}
                index={index}
                onVideoClick={() => openVideoModal(filteredExamples.findIndex(e => e.id === example.id))}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 via-teal-500 to-blue-600 animate-gradient-x">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Ready to create your own?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto"
          >
            Start creating professional video content for your property listings today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/order"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 font-medium rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
            >
              Start Creating Videos
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal 
        isOpen={isModalOpen}
        examples={filteredExamples}
        initialVideoIndex={selectedVideoIndex}
        onClose={closeVideoModal}
      />
    </div>
  );
};

// Lazy loading video thumbnail component
interface LazyVideoThumbnailProps {
  example: any;
  index: number;
  onVideoClick: () => void;
}

const LazyVideoThumbnail: React.FC<LazyVideoThumbnailProps> = ({ example, index, onVideoClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldPlay, setShouldPlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Delay autoplay slightly to ensure video is loaded
          setTimeout(() => setShouldPlay(true), 100);
        } else {
          setShouldPlay(false);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (videoRef.current && shouldPlay) {
      videoRef.current.play().catch(() => {
        // Autoplay failed, which is fine
      });
    }
  }, [shouldPlay]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={onVideoClick}
    >
      <div className="relative bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-700 hover:border-purple-500/50">
        <div className="relative aspect-video overflow-hidden">
          {isVisible && (
            <video
              ref={videoRef}
              src={example.thumbnailUrl}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loop
              muted
              playsInline
              preload="metadata"
            />
          )}
          <div className="absolute top-4 left-4 bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
            {example.category}
          </div>
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <div className="bg-gradient-to-br from-purple-500 to-teal-500 bg-opacity-90 group-hover:bg-opacity-100 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-all duration-300">
              <Play className="h-8 w-8 text-white fill-current" />
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
              {example.title}
            </h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.location.href = '/order';
              }}
              className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white text-sm px-3 py-1 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Order Video
            </button>
          </div>
          <div className="mt-2 space-y-1">
            <p className="text-sm text-gray-400">{example.package} Package</p>
            {example.features.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {example.features.map((feature, idx) => (
                  <span key={idx} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                    {feature}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};