import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';

export const TraditionalVsPixelPolishSection: React.FC = () => {
  const traditionalPoints = [
    'In-Person Shoots Required',
    'Manual Video Creation',
    'Guesswork Marketing',
    'High Costs, Low ROI',
    'Slow Results'
  ];

  const pixelPolishPoints = [
    'No need for in-person shoots',
    'Automated Video Creation',
    'Data-backed Marketing',
    'Low Costs, High ROI',
    'Fast Turnaround'
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
              Traditional vs. Pixel Polish
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            Top businesses and communities are capturing more attention with our dynamic
            videos. Stay ahead with content that performs without breaking the bank.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Traditional Marketing */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-gray-700/50 backdrop-blur-sm"
          >
            <h3 className="text-3xl font-bold text-gray-300 mb-8 text-center">
              Traditional Marketing
            </h3>
            <div className="space-y-6">
              {traditionalPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="bg-red-500/20 p-2 rounded-lg">
                    <X className="h-6 w-6 text-red-400" />
                  </div>
                  <span className="text-lg text-gray-300">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Pixel Polish */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500/10 via-teal-500/10 to-blue-500/10 rounded-2xl p-8 border-2 border-transparent bg-clip-border backdrop-blur-sm relative"
            style={{
              backgroundImage: 'linear-gradient(to bottom right, rgba(139, 92, 246, 0.1), rgba(20, 184, 166, 0.1), rgba(59, 130, 246, 0.1)), linear-gradient(to bottom right, rgb(139, 92, 246), rgb(20, 184, 166))',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box'
            }}
          >
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              Pixel Polish
            </h3>
            <div className="space-y-6">
              {pixelPolishPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="bg-teal-500/20 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-teal-400" />
                  </div>
                  <span className="text-lg text-white font-medium">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};