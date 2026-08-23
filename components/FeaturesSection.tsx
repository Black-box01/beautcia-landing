'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { SectionHeader, GradientBlob } from '@/components/ui';
import { gradients } from '@/lib/constants';
import { fetchSiteContentClient, mapContentItems, getSettingValue } from '@/lib/cms';

const DEFAULT_FEATURES = [
  {
    id: 1,
    title: 'Get Paid Upfront',
    description: 'Customers pay before the appointment. No payment, no confirmed booking. Simple.',
    icon: 'credit-card',
    imageAspect: '16:9',
  },
  {
    id: 2,
    title: 'No-Show Protection',
    description: 'If they don\'t show up, you still get paid. Payment is held securely by Beautcia.',
    icon: 'shield',
    imageAspect: '3:2',
  },
  {
    id: 3,
    title: 'Instant Payouts',
    description: 'The moment the service is done, Beautcia sends the money straight to you.',
    icon: 'zap',
    imageAspect: '16:9',
  },
  {
    id: 4,
    title: 'Get Discovered',
    description: 'New customers can find and book you directly on the app. No marketing needed.',
    icon: 'users',
    imageAspect: '9:16',
  },
  {
    id: 5,
    title: 'Manage Your Business',
    description: 'Add your services, set your prices, and manage your availability in minutes.',
    icon: 'settings',
    imageAspect: '3:2',
  },
  {
    id: 6,
    title: 'Staff Management',
    description: 'Add your staff, assign tasks easily, and avoid customer scheduling clashes.',
    icon: 'briefcase',
    imageAspect: '16:9',
  },
  {
    id: 7,
    title: 'Real-time Chat',
    description: 'Communicate directly with customers for special requests and coordination.',
    icon: 'message',
    imageAspect: '3:2',
  },
  {
    id: 8,
    title: 'Reviews & Ratings',
    description: 'Build your reputation with authentic reviews from real customers.',
    icon: 'star',
    imageAspect: '16:9',
  },
];

const ICONS: Record<string, React.ReactNode> = {
  'credit-card': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
    </svg>
  ),
  shield: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  zap: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  users: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  settings: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
  ),
  briefcase: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
    </svg>
  ),
  message: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.186.061-2.158.842-2.45 1.892m9.345-8.334a2.126 2.126 0 01.476.095 48.6 48.6 0 018.048 0c1.131.061 2.104.842 2.396 1.892M12 12.75h.008v.008H12v-.008z" />
    </svg>
  ),
  star: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  ),
  heart: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  'home': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  'clock': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'calendar': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  ),
  'search': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  'wallet': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
    </svg>
  ),
  'check': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'gift': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 3.75h9a1.5 1.5 0 011.5 1.5v6h-12v-6a1.5 1.5 0 011.5-1.5zM12 3.75h-9a1.5 1.5 0 00-1.5 1.5v6h12v-6a1.5 1.5 0 00-1.5-1.5z" />
    </svg>
  ),
  'sparkles': (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
};

export const FeaturesSection = () => {
  const [features, setFeatures] = useState(DEFAULT_FEATURES);
  const [header, setHeader] = useState({
    kicker: 'Features',
    title: 'Everything You Need to Get Paid & Grow',
    subtitle: 'Powerful features designed specifically for beauty professionals and business owners',
  });

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Features header settings
      const title = getSettingValue(content.settings, 'features', 'title');
      const description = getSettingValue(content.settings, 'features', 'description');
      if (title || description) {
        setHeader((prev) => ({
          ...prev,
          title: title || prev.title,
          subtitle: description || prev.subtitle,
        }));
      }
      // Features content items
      const mapped = mapContentItems(content.contentItems['features']);
      if (mapped.length > 0) {
        setFeatures(mapped.map((f, i) => ({
          ...f,
          imageAspect: DEFAULT_FEATURES[i]?.imageAspect ?? '16:9',
        })));
      }
    });
  }, []);
  return (
    <section 
      className="relative w-full overflow-hidden"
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
            kicker={header.kicker}
            title={header.title}
            subtitle={header.subtitle}
          />
        </div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ marginTop: '40px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {features.map((feature: any, index: number) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div
                className="relative h-full rounded-2xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-6 transition-all duration-300 hover:shadow-2xl hover:border-secondary/30 group"
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div style={{ 
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%'
                }}>
                {/* Icon with Premium Gradient */}
                <div className="relative mb-5" style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                      paddingBottom: '10px'
                }}>
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #B28B53 0%, #D4A574 100%)',
                      boxShadow: '0 8px 24px rgba(178, 139, 83, 0.25)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                  >
                    <div className="text-white">
                      {ICONS[feature.icon]}
                    </div>
                  </div>
                  {/* Subtle glow effect */}
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                    style={{
                      // background: 'linear-gradient(135deg, #B28B53 0%, #D4A574 100%)',
                      transform: 'scale(1.2)',
                      zIndex: -1,
                    }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-lg font-black text-gray-900 mb-3 group-hover:text-secondary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm font-semibold leading-relaxed text-gray-600">
                  {feature.description}
                </p>
                </div>

                {/* Decorative bottom accent */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(90deg, #B28B53 0%, #D4A574 50%, #B28B53 100%)',
                  }}
                />
              </div>
            </motion.div>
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
            data-track="features_download_google"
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
