import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Video, Sparkles, ChevronRight, Play, Star, CheckCircle, Zap, Clock, Users, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { PricingSection } from '../components/PricingSection';
import { TraditionalVsPixelPolishSection } from '../components/TraditionalVsPixelPolishSection';
import { FAQSection } from '../components/FAQSection';
import { VideoModal } from '../components/VideoModal';

export const Homepage: React.FC = () => {
  const [showHeroVideoModal, setShowHeroVideoModal] = useState(false);

  const features = [
    {
      icon: Upload,
      title: 'Upload Your Photos',
      description: 'Simply upload your property photos and let our AI do the rest',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Creation',
      description: 'Our advanced AI creates professional videos automatically',
    },
    {
      icon: Video,
      title: 'Download & Share',
      description: 'Get your finished video ready for social media and listings',
    },
  ];

  const benefits = [
    { icon: Zap, text: 'Professional video content fast' },
    { icon: Clock, text: 'No onsite filming required' },
    { icon: TrendingUp, text: 'Optimized for social media platforms' },
    { icon: Users, text: 'Increase engagement by up to 300%' },
    { icon: CheckCircle, text: 'Save hundreds of dollars' },
    { icon: Video, text: 'Increased client referrals' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Real Estate Agent',
      company: 'Coldwell Banker',
      quote: 'Pixel Polish has transformed how I market my listings. The videos look incredibly professional and my engagement has skyrocketed.',
      rating: 5,
    },
    {
      name: 'Mike Chen',
      role: 'Broker',
      company: 'RE/MAX',
      quote: 'I was skeptical at first, but the quality is amazing. My clients love the videos and I\'ve closed more deals since using Pixel Polish.',
      rating: 5,
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Real Estate Agent',
      company: 'Keller Williams',
      quote: 'The time savings alone make this worth it. What used to take me hours now takes just minutes.',
      rating: 5,
    },
    {
      name: 'David Thompson',
      role: 'Real Estate Agent',
      company: 'Century 21',
      quote: 'My listings get 3x more views now. The videos are so professional, clients think I hired a whole production team.',
      rating: 5,
    },
    {
      name: 'Jennifer Martinez',
      role: 'Broker',
      company: 'Berkshire Hathaway',
      quote: 'Game changer! I\'ve increased my social media following by 200% since using Pixel Polish videos.',
      rating: 5,
    },
    {
      name: 'Robert Kim',
      role: 'Real Estate Agent',
      company: 'Compass',
      quote: 'The ROI is incredible. I spend $79 and get listings that sell 2 weeks faster than before.',
      rating: 5,
    },
    {
      name: 'Amanda Foster',
      role: 'Real Estate Agent',
      company: 'eXp Realty',
      quote: 'My clients are blown away by the quality. They think I\'m some kind of marketing genius now!',
      rating: 5,
    },
    {
      name: 'Carlos Mendez',
      role: 'Broker',
      company: 'Sotheby\'s',
      quote: 'Luxury listings need luxury presentation. Pixel Polish delivers every time.',
      rating: 5,
    },
    {
      name: 'Rachel Green',
      role: 'Real Estate Agent',
      company: 'Realty One',
      quote: 'I get more referrals now because my marketing looks so professional. Worth every penny.',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'Real Estate Agent',
      company: 'Windermere',
      quote: 'The videos help me stand out in a crowded market. My conversion rate has doubled.',
      rating: 5,
    },
    {
      name: 'Maria Santos',
      role: 'Broker',
      company: 'Howard Hanna',
      quote: 'My team loves how easy it is. Upload photos, get amazing videos. It\'s that simple.',
      rating: 5,
    },
    {
      name: 'Kevin O\'Brien',
      role: 'Real Estate Agent',
      company: 'Long & Foster',
      quote: 'I\'ve tried other video services. Nothing comes close to Pixel Polish\'s quality and speed.',
      rating: 5,
    },
    {
      name: 'Nicole Davis',
      role: 'Real Estate Agent',
      company: 'Weichert',
      quote: 'My Instagram engagement went through the roof. These videos are social media gold.',
      rating: 5,
    },
    {
      name: 'Steven Lee',
      role: 'Broker',
      company: 'Better Homes',
      quote: 'The AI technology is impressive. It knows exactly how to showcase each property\'s best features.',
      rating: 5,
    },
    {
      name: 'Ashley Brown',
      role: 'Real Estate Agent',
      company: 'Redfin',
      quote: 'I close deals faster now. Buyers can really visualize themselves in the home with these videos.',
      rating: 5,
    },
    {
      name: 'Michael Torres',
      role: 'Real Estate Agent',
      company: 'Zillow',
      quote: 'The branding options are perfect. Every video matches my personal brand perfectly.',
      rating: 5,
    },
    {
      name: 'Stephanie Clark',
      role: 'Broker',
      company: 'Realogy',
      quote: 'My agents love this service. It\'s become a standard part of our listing process.',
      rating: 5,
    },
    {
      name: 'Daniel Rodriguez',
      role: 'Real Estate Agent',
      company: 'Opendoor',
      quote: 'The turnaround time is incredible. I get professional videos back in 24 hours.',
      rating: 5,
    },
    {
      name: 'Lauren White',
      role: 'Real Estate Agent',
      company: 'Offerpad',
      quote: 'My listings look like they belong on HGTV. The production value is outstanding.',
      rating: 5,
    },
    {
      name: 'Christopher Hall',
      role: 'Broker',
      company: 'Anywhere Real Estate',
      quote: 'ROI is through the roof. Small investment, huge returns in faster sales and more leads.',
      rating: 5,
    },
    {
      name: 'Samantha Lewis',
      role: 'Real Estate Agent',
      company: 'Douglas Elliman',
      quote: 'The quality rivals $5000 production companies, but at a fraction of the cost.',
      rating: 5,
    },
    {
      name: 'Ryan Mitchell',
      role: 'Real Estate Agent',
      company: 'Corcoran',
      quote: 'My seller clients are impressed before we even list. It sets the tone for premium service.',
      rating: 5,
    },
    {
      name: 'Jessica Taylor',
      role: 'Broker',
      company: 'Halstead',
      quote: 'The videos help justify our commission. Sellers see the value we bring immediately.',
      rating: 5,
    },
    {
      name: 'Brandon Moore',
      role: 'Real Estate Agent',
      company: 'Stribling',
      quote: 'I\'ve become the go-to agent in my area because my marketing is so much better than everyone else\'s.',
      rating: 5,
    },
    {
      name: 'Melissa Anderson',
      role: 'Real Estate Agent',
      company: 'Brown Harris Stevens',
      quote: 'The social media formats are perfect. One order gets me content for all platforms.',
      rating: 5,
    },
    {
      name: 'Jonathan Wright',
      role: 'Broker',
      company: 'Warburg Realty',
      quote: 'My team\'s productivity has increased dramatically. More time selling, less time on marketing.',
      rating: 5,
    },
    {
      name: 'Kimberly Garcia',
      role: 'Real Estate Agent',
      company: 'Nest Seekers',
      quote: 'The AI understands luxury properties. Every video captures the lifestyle, not just the house.',
      rating: 5,
    },
    {
      name: 'Andrew Johnson',
      role: 'Real Estate Agent',
      company: 'The Agency',
      quote: 'My conversion rate from online leads has tripled. These videos pre-qualify serious buyers.',
      rating: 5,
    },
    {
      name: 'Brittany Adams',
      role: 'Broker',
      company: 'Compass',
      quote: 'The consistency is amazing. Every video maintains our brand standards perfectly.',
      rating: 5,
    },
    {
      name: 'Tyler Scott',
      role: 'Real Estate Agent',
      company: 'Engel & Völkers',
      quote: 'International clients love the videos. It helps them make decisions from anywhere in the world.',
      rating: 5,
    },
  ];

  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 pt-20 pb-32">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-teal-600/10 to-blue-600/10 animate-gradient-x"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-5xl mx-auto"
            >
              <span className="bg-gradient-to-r from-purple-400 via-teal-400 to-blue-400 bg-clip-text text-transparent animate-gradient-x">
                Create Stunning Real Estate Videos with AI
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed"
            >
              We transform your listing photos into dynamic videos. Close More Deals and Grow Your Brand – No Filming Required.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12"
            >
              <Link
                to="/order"
                className="inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-xl"
              >
                Get your AI video now
                <ChevronRight className="ml-2 h-6 w-6" />
              </Link>
            </motion.div>

            {/* Hero Video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }} 
              className="relative max-w-4xl mx-auto"
            >
              <div className="relative bg-gradient-to-br from-purple-600 via-teal-500 to-blue-600 rounded-2xl p-1 shadow-2xl animate-gradient-xy">
                <div className="bg-gray-900 rounded-xl overflow-hidden">
                  <div className="aspect-video">
                    <div 
                      className="relative cursor-pointer group"
                      onClick={() => setShowHeroVideoModal(true)}
                    >
                      <video
                        src="https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/pixel-polish-reel-after.webm"
                        className="w-full h-full rounded-lg object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center rounded-lg">
                        <div className="bg-gradient-to-br from-purple-500 to-teal-500 bg-opacity-90 group-hover:bg-opacity-100 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-all duration-300">
                          <Play className="h-8 w-8 text-white fill-current" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              How It Works
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Creating professional property videos has never been easier. 
              Our AI-powered platform does all the heavy lifting for you.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 hover:from-gray-700/50 hover:to-gray-800/50 transition-all group border border-gray-700/50 backdrop-blur-sm"
              >
               {index === 0 && (
                 <motion.div 
                   className="w-32 h-32 mx-auto mb-6 rounded-2xl overflow-hidden shadow-2xl"
                   whileHover={{ scale: 1.1, rotate: 5 }}
                   transition={{ type: "spring", stiffness: 300 }}
                 >
                   <img
                     src="https://xnvzzmcjurigkyycgovz.supabase.co/storage/v1/object/public/Videos/1%20photos.webp"
                     alt="Property Photos"
                     className="w-full h-full object-cover"
                   />
                 </motion.div>
               )}
               {index === 1 && (
                 <motion.div 
                   className="w-32 h-32 mx-auto mb-6 rounded-2xl overflow-hidden shadow-2xl"
                   whileHover={{ scale: 1.1, rotate: 5 }}
                   transition={{ type: "spring", stiffness: 300 }}
                 >
                   <video
                     src="https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/livingroom2.webm"
                     className="w-full h-full object-cover"
                     autoPlay
                     loop
                     muted
                     playsInline
                   />
                 </motion.div>
               )}
               {index === 2 && (
                 <motion.div 
                   className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex items-center justify-center shadow-2xl relative overflow-hidden"
                   whileHover={{ scale: 1.1, rotate: 5 }}
                   transition={{ type: "spring", stiffness: 300 }}
                 >
                   {/* Social Media Icons Floating Around */}
                   <motion.div
                     className="absolute top-2 left-2 w-6 h-6 bg-white rounded-lg flex items-center justify-center text-xs font-bold text-purple-600"
                     animate={{
                       rotate: [0, 360],
                       scale: [1, 1.2, 1],
                     }}
                     transition={{
                       duration: 3,
                       repeat: Infinity,
                       ease: "easeInOut"
                     }}
                   >
                     f
                   </motion.div>
                   
                   <motion.div
                     className="absolute top-2 right-2 w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-600 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                     animate={{
                       y: [-5, 5, -5],
                       rotate: [0, -10, 10, 0],
                     }}
                     transition={{
                       duration: 2.5,
                       repeat: Infinity,
                       ease: "easeInOut",
                       delay: 0.5
                     }}
                   >
                     📷
                   </motion.div>
                   
                   <motion.div
                     className="absolute bottom-2 left-2 w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                     animate={{
                       x: [-3, 3, -3],
                       scale: [1, 1.1, 1],
                     }}
                     transition={{
                       duration: 2,
                       repeat: Infinity,
                       ease: "easeInOut",
                       delay: 1
                     }}
                   >
                     in
                   </motion.div>
                   
                   <motion.div
                     className="absolute bottom-2 right-2 w-6 h-6 bg-red-500 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                     animate={{
                       rotate: [0, 180, 360],
                       scale: [1, 0.8, 1],
                     }}
                     transition={{
                       duration: 4,
                       repeat: Infinity,
                       ease: "easeInOut",
                       delay: 1.5
                     }}
                   >
                     ▶
                   </motion.div>
                   
                   {/* Pulsing Background Rings */}
                   <motion.div
                     className="absolute inset-0 border-4 border-white/30 rounded-2xl"
                     animate={{
                       scale: [1, 1.3, 1],
                       opacity: [0.6, 0, 0.6],
                     }}
                     transition={{
                       duration: 2.5,
                       repeat: Infinity,
                       ease: "easeInOut"
                     }}
                   />
                   <motion.div
                     className="absolute inset-2 bg-gradient-to-r from-teal-400 to-blue-400 rounded-xl"
                     animate={{
                       scale: [1, 1.1, 1],
                       opacity: [0.6, 0.3, 0.6],
                     }}
                     transition={{
                       duration: 2,
                       repeat: Infinity,
                       ease: "easeInOut",
                       delay: 0.3
                     }}
                   />
                   <motion.div
                     className="relative z-10"
                     animate={{
                       scale: [1, 1.05, 1],
                     }}
                     transition={{
                       duration: 2,
                       repeat: Infinity,
                       ease: "easeInOut",
                       delay: 0.6
                     }}
                   >
                     <feature.icon className="h-10 w-10 text-white" />
                   </motion.div>
                   
                   {/* Like/Heart Animations */}
                   <motion.div
                     className="absolute top-4 left-1/2 transform -translate-x-1/2 text-red-500 text-lg"
                     animate={{
                       y: [0, -20, -40],
                       opacity: [1, 1, 0],
                       scale: [0.8, 1, 1.2],
                     }}
                     transition={{
                       duration: 2,
                       repeat: Infinity,
                       ease: "easeOut",
                       delay: 0.5
                     }}
                   >
                     ❤️
                   </motion.div>
                   
                   <motion.div
                     className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-yellow-500 text-sm"
                     animate={{
                       y: [0, -15, -30],
                       opacity: [1, 1, 0],
                       scale: [0.8, 1, 1.1],
                     }}
                     transition={{
                       duration: 1.8,
                       repeat: Infinity,
                       ease: "easeOut",
                       delay: 1.2
                     }}
                   >
                     👍
                   </motion.div>
                   
                   <motion.div
                     className="absolute top-1/2 right-0 transform -translate-y-1/2 text-blue-400 text-sm"
                     animate={{
                       x: [0, 15, 30],
                       opacity: [1, 1, 0],
                       scale: [0.8, 1, 1.1],
                     }}
                     transition={{
                       duration: 2.2,
                       repeat: Infinity,
                       ease: "easeOut",
                       delay: 0.8
                     }}
                   >
                     💬
                   </motion.div>
                 </motion.div>
               )}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before and After Section */}
      <section className="py-20 bg-gradient-to-br from-gray-950 via-purple-950/10 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent"
            >
              Photos Into Videos
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              Cinematic property videos built from still photos
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Before Video */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-4 border border-gray-700">
                <div className="aspect-video rounded-xl overflow-hidden mb-4">
                  <video
                    src="https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/pixel-polish-reel.webm"
                    className="w-full h-full object-cover"
                    controls
                    loop
                    muted
                    autoPlay
                    playsInline
                  />
                </div>
                <h3 className="text-3xl font-bold text-gray-300 mb-2 text-center">Before</h3>
                <p className="text-gray-400 text-center">Static property photos</p>
              </div>
            </motion.div>

            {/* After Video */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-purple-500/10 via-teal-500/10 to-blue-500/10 rounded-2xl shadow-2xl p-4 border-2 border-transparent bg-clip-border backdrop-blur-sm relative"
                style={{
                  backgroundImage: 'linear-gradient(to bottom right, rgba(139, 92, 246, 0.1), rgba(20, 184, 166, 0.1), rgba(59, 130, 246, 0.1)), linear-gradient(to bottom right, rgb(139, 92, 246), rgb(20, 184, 166))',
                  backgroundOrigin: 'border-box',
                  backgroundClip: 'content-box, border-box'
                }}
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-4">
                  <video
                    src="https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/pixel-polish-reel-after.webm"
                    className="w-full h-full object-cover"
                    controls
                    loop
                    muted
                    autoPlay
                    playsInline
                  />
                </div>
                <h3 className="text-4xl font-black bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent mb-2 text-center drop-shadow-lg">After</h3>
                <p className="text-white text-center font-bold text-lg">Polish video content</p>
              </div>
            </motion.div>
          </div>

          {/* Examples Button */}
          <div className="text-center mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link
                to="/examples"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
              >
                Examples
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            src="https://upqcejrfjebvfgyfoelb.supabase.co/storage/v1/object/public/content/pixel-polish-reel-after.webm"
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950/80 via-purple-950/60 to-gray-950/80"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Real Estate Agents Choose{' '}
                <span className="bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
                  Pixel Polish
                </span>
              </h2>
              <p className="text-xl text-purple-100 mb-12 max-w-2xl mx-auto leading-relaxed">
                Join thousands of successful agents who are already using video to 
                sell properties faster and attract more qualified buyers.
              </p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-gray-800/40 hover:bg-gray-800/60 transition-all group backdrop-blur-sm border border-gray-700/50"
                  >
                    <benefit.icon className="h-5 w-5 text-teal-400 group-hover:text-teal-300 transition-colors" />
                    <span className="text-white group-hover:text-gray-100 transition-colors">
                      {benefit.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Traditional vs Pixel Polish Section */}
      <TraditionalVsPixelPolishSection />

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              Trusted by Top Agents
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              See what real estate professionals are saying about Pixel Polish
            </motion.p>
          </div>

          {/* Scrolling Testimonials */}
          <div className="relative overflow-hidden">
            <motion.div
              className="flex space-x-6"
              animate={{
                x: [0, -100 * testimonials.length],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: testimonials.length * 4,
                  ease: "linear",
                },
              }}
            >
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.name}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: (index % 6) * 0.1 }}
                  className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl shadow-lg p-6 border border-gray-700/50 backdrop-blur-sm text-center flex-shrink-0 w-80"
                >
                  <div className="flex items-center justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-200 mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="border-t border-gray-700 pt-4">
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-gray-300 text-sm">{testimonial.role}</div>
                    <div className="text-purple-400 font-medium">{testimonial.company}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-teal-500 to-blue-600 animate-gradient-x">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">2,000+</div>
              <div className="text-purple-100 text-lg">Videos Created</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">3x</div>
              <div className="text-purple-100 text-lg">More Engagement</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-purple-100 text-lg">Cups of Coffee</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">&lt;24hrs</div>
              <div className="text-purple-100 text-lg">Avg Video Creation Time</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-teal-500 to-blue-600 animate-gradient-x">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to create your own?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Start creating professional video content for your property listings today.
            </p>
            <Link
              to="/order"
              className="inline-flex items-center justify-center px-10 py-4 bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-xl"
            >
              Get your AI video now
              <ChevronRight className="ml-2 h-6 w-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Hero Video Modal */}
      <VideoModal 
        isOpen={showHeroVideoModal}
        singleVideoUrl="https://www.youtube.com/embed/SHspqFITC-Q"
        onClose={() => setShowHeroVideoModal(false)}
      />
    </div>
  );
};