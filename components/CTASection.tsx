'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, Button, GradientBlob } from '@/components/ui';
import { gradients } from '@/lib/constants';

export const CTASection = () => {
  return (
    <section className="relative overflow-hidden" style={{ padding: '50px' }}>
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{ background: gradients.decorative.cta }}
      />

      {/* Decorative Blobs */}
      <GradientBlob 
        size="large" 
        color="gold" 
        position={{ top: '-20%', left: '20%' }} 
        opacity={0.6}
      />
      <GradientBlob 
        size="medium" 
        color="lightGold" 
        position={{ bottom: '-10%', right: '20%' }} 
        opacity={0.5}
      />

      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-[50px]">
            <SectionHeader
              kicker="Get Started"
              title="Ready to Transform Your Beauty Experience?"
              subtitle="Join thousands of satisfied customers and successful business owners on Beautcia"
            />
          </div>

          <div className="flex flex-wrap gap-[16px] justify-center" style={{ marginTop: '30px' }}>
            <Button size="lg" variant="primary" style={{ padding: '16px 32px', fontSize: '16px' }}>
              Create Free Account
            </Button>
            <Button size="lg" variant="secondary" style={{ padding: '16px 32px', fontSize: '16px' }}>
              Register Your Business
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-8 justify-center" style={{ marginTop: '40px' }}>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-bold text-gray-700">No credit card required</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-bold text-gray-700">Free to get started</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-bold text-gray-700">Cancel anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
