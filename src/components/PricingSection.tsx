import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PricingSection: React.FC = () => {
  const packages = [
    {
      name: 'Simple',
      price: '$9',
      originalPrice: null,
      color: 'from-gray-600 to-gray-700',
      textColor: 'text-white',
      features: [
        '5 Second Video',
        '1 AI Photos',
        'Full HD',
        '1 Day Delivery'
      ],
      popular: false
    },
    {
      name: 'Essential',
      price: '$49',
      originalPrice: '$79',
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-white',
      features: [
        '30 Second Video',
        '8 AI Photos',
        'Full HD',
        '1 Day Delivery'
      ],
      popular: false
    },
    {
      name: 'Polished',
      price: '$79',
      originalPrice: '$99',
      color: 'from-teal-500 to-cyan-500',
      textColor: 'text-white',
      features: [
        '60 Second Video',
        '15 AI Photos',
        'Full HD',
        '1 Day Delivery'
      ],
      popular: true
    },
    {
      name: 'Pro',
      price: '$139',
      originalPrice: '$199',
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-white',
      features: [
        '90 Second Video',
        '25 AI Photos',
        'Full HD',
        '1 Day Delivery'
      ],
      popular: false
    }
  ];

  const addons = [
    { name: 'Voiceover', price: '$10 per 30 seconds' },
    { name: 'Custom Branding', price: '$20 one-time' },
    { name: 'Virtual Staging', price: '$5 per AI Photo' },
    { name: 'Detail Shot', price: '$10 per AI Photo' }
  ];

  return (
    <section className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
              Pricing that Makes You Money
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`relative rounded-3xl p-8 shadow-2xl border-2 ${
                pkg.popular 
                  ? 'border-teal-400 bg-gradient-to-br from-teal-500/10 to-cyan-500/10' 
                  : 'border-gray-700 bg-gradient-to-br from-gray-800/50 to-gray-900/50'
              } backdrop-blur-sm`}
            >
              {pkg.popular && (
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold flex items-center whitespace-nowrap">
                    <Star className="h-4 w-4 mr-1 fill-current" />
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">{pkg.name}</h3>
                <div className="mb-4">
                  {pkg.originalPrice && (
                    <span className="text-gray-400 line-through text-lg mr-2">{pkg.originalPrice}</span>
                  )}
                  <span className={`text-5xl font-bold bg-gradient-to-r ${pkg.color} bg-clip-text text-transparent`}>
                    {pkg.price}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-gray-200">
                    <CheckCircle className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/order"
                className={`w-full py-3 px-6 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-center block ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white'
                    : 'bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white'
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Custom Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
          >
            Contact us for custom quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
};