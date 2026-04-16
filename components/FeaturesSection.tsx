'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { GlassCard, SectionHeader, GradientBlob } from '@/components/ui';
import { gradients, components } from '@/lib/constants';
import { cn } from '@/lib/utils';

const FEATURES = [
  {
    id: 1,
    title: 'Browse by Category',
    description: 'Explore 26+ service categories from Hair & Makeup to Nails, Skincare, and more',
    icon: 'grid',
    imageAspect: '16:9',
  },
  {
    id: 2,
    title: 'Book Appointments',
    description: 'Schedule services instantly with real-time availability and confirmation',
    icon: 'calendar',
    imageAspect: '3:2',
  },
  {
    id: 3,
    title: 'Choose Location',
    description: 'Get services at your home, office, or visit the business location',
    icon: 'location',
    imageAspect: '16:9',
  },
  {
    id: 4,
    title: 'Select Your Stylist',
    description: 'Choose from verified professionals with ratings and reviews',
    icon: 'users',
    imageAspect: '9:16',
  },
  {
    id: 5,
    title: 'Secure Payments',
    description: 'Pay safely with Flutterwave or use your Beautcia wallet balance',
    icon: 'credit-card',
    imageAspect: '3:2',
  },
  {
    id: 6,
    title: 'Recurring Bookings',
    description: 'Book any appointment you want again',
    icon: 'refresh',
    imageAspect: '16:9',
  },
  {
    id: 7,
    title: 'Real-time Chat',
    description: 'Communicate directly with businesses for special requests',
    icon: 'message',
    imageAspect: '3:2',
  },
  {
    id: 8,
    title: 'Reviews & Ratings',
    description: 'Read authentic reviews and rate your own experiences',
    icon: 'star',
    imageAspect: '16:9',
  },
];

const ICONS: Record<string, React.ReactNode> = {
  grid: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  calendar: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  location: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  users: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  'credit-card': (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  refresh: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  message: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  star: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
};

export const FeaturesSection = () => {
  return (
    <section 
      className="relative overflow-hidden"
      style={{ padding: '50px' }}
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{ background: gradients.decorative.features }}
      />

      {/* Decorative Blobs */}
      <GradientBlob 
        size="large" 
        color="lightGold" 
        position={{ top: '20%', right: '-5%' }} 
        opacity={0.5}
      />
      <GradientBlob 
        size="medium" 
        color="gold" 
        position={{ bottom: '10%', left: '-5%' }} 
        opacity={0.4}
      />

      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <div className="flex justify-center mb-[40px]">
          <SectionHeader
            kicker="Features"
            title="Everything You Need"
            subtitle="Discover powerful features designed for both customers and beauty professionals"
          />
        </div>

        {/* Features Grid */}
        <motion.div 
          className="flex flex-wrap gap-[14px] justify-center"
          style={{ marginTop: '20px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {FEATURES.map((feature, index) => (
            <GlassCard
              key={feature.id}
              className={cn(
                'flex-1 min-w-[320px] max-w-[420px]',
                'flex flex-col gap-[12px] items-center text-center'
              )}
              hover
              style={{ padding: '24px' }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-secondary">
                {ICONS[feature.icon]}
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-[14px] font-black text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-[13px] font-bold leading-[18px] text-gray-600">
                  {feature.description}
                </p>
              </div>

              {/* Preview Image Placeholder */}
              <div className="rounded-[20px] border border-gray-200 p-[8px] overflow-hidden w-full" style={{ marginTop: '20px' }}>
                <div 
                  className="w-full bg-gradient-to-br from-secondary/10 to-accent/10 rounded-[12px] overflow-hidden"
                  style={{
                    height: feature.imageAspect === '16:9' ? '118px' : feature.imageAspect === '9:16' ? '180px' : '92px',
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-white/30 backdrop-blur-sm flex items-center justify-center">
                        {ICONS[feature.icon]}
                      </div>
                      <p className="text-xs font-bold text-gray-600">{feature.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </motion.div>

        {/* Download Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-[20px]"
          style={{ marginTop: '50px' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a 
            href="https://play.google.com/store/apps/details?id=com.yeka1.beautcia"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 px-10 py-6 rounded-2xl font-bold text-[16px] transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-gray-300"
            style={{ 
              backgroundColor: '#FFFFFF',
              color: '#000000',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                  padding: '10px'
            }}
          >
            <svg className="w-9 h-9" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.396 12l2.302-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
            </svg>
            <div className="flex flex-col items-start">
              <span className="text-[11px] font-medium">GET IT ON</span>
              <span className="text-[20px] font-bold leading-tight">Google Play</span>
            </div>
          </a>
          <a 
            href="https://apps.apple.com/us/app/beautcia/id6754828178"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 px-10 py-6 rounded-2xl font-bold text-[16px] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ 
              backgroundColor: '#B28B53',
              color: '#FFFFFF',
              boxShadow: '0 8px 24px rgba(178, 139, 83, 0.4)',
                  padding: '10px'
            }}
          >
            <svg className="w-9 h-9" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            <div className="flex flex-col items-start">
              <span className="text-[11px] font-medium">Download on the</span>
              <span className="text-[20px] font-bold leading-tight">App Store</span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
