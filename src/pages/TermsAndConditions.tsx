import React from 'react';
import { motion } from 'framer-motion';

export const TermsAndConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-950 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-8"
        >
          <h1 className="text-3xl font-bold text-white mb-8 text-center">Terms and Conditions</h1>
          
          <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Pixel Polish's services, you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Service Description</h2>
              <p>
                Pixel Polish provides AI-powered video creation services for real estate professionals. We transform property photos 
                into professional video content for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Payment Terms</h2>
              <p>
                Payment is required at the time of order placement. All prices are in USD and are subject to change without notice. 
                We accept payment through Stripe's secure payment processing system.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Delivery and Processing</h2>
              <p>
                We aim to deliver completed videos within 24 hours of order placement and payment confirmation. 
                Delivery times may vary based on order complexity and current demand.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Content Requirements</h2>
              <p>
                You are responsible for providing high-quality property photos and ensuring you have the right to use all submitted content. 
                We reserve the right to refuse service for inappropriate or copyrighted content.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Intellectual Property</h2>
              <p>
                Upon full payment, you receive full rights to the completed video content. However, Pixel Polish retains the right 
                to use completed videos for marketing and promotional purposes unless otherwise requested.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Refund Policy</h2>
              <p>
                Refunds may be issued at our discretion for orders that cannot be completed due to technical issues or insufficient 
                source material. Refunds are not available once video production has begun.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Limitation of Liability</h2>
              <p>
                Pixel Polish shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
                including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Privacy Policy</h2>
              <p>
                We are committed to protecting your privacy. All personal information and property photos are kept confidential 
                and are not shared with third parties except as necessary to provide our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Modifications</h2>
              <p>
                Pixel Polish reserves the right to modify these terms at any time. Changes will be effective immediately upon 
                posting on our website. Continued use of our services constitutes acceptance of modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Contact Information</h2>
              <p>
                For questions about these Terms and Conditions, please contact us at:
              </p>
              <div className="ml-4">
                <p>Email: walter@pixelpolishmedia.com</p>
                <p>Phone: (940) 597-1232</p>
                <p>Website: www.pixelpolishmedia.com</p>
              </div>
            </section>

            <section className="border-t border-gray-700 pt-6 mt-8">
              <p className="text-sm text-gray-400">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};