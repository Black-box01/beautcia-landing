'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, GradientBlob, Button } from '@/components/ui';
import { animations, components, gradients } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Briefcase, Users } from 'lucide-react';
import { fetchSiteContentClient, getSettingValue } from '@/lib/cms';

// Default values matching actual vendor landing content
const DEFAULTS = {
  eyebrow: 'Get Paid Before Your Clients Even Show Up',
  headline: 'Stop Losing Money to No-Shows & Cancellations',
  lead: 'Beautcia holds payment before every appointment so your money is always protected. Get booked, get paid, and let new customers find you\u2014 all in ONE app.',
};

const TRUST_DEFAULTS = {
  text: '',
  stars: '5',
  name: '',
  image: '',
};

// Sample preview images - using carousel images from public folder
const PREVIEW_IMAGES = [
  { id: 1, title: '', image: '/carousel/1.png' },
  { id: 2, title: '', image: '/carousel/2.png' },
  { id: 3, title: '', image: '/carousel/3.png' },
  { id: 4, title: '', image: '/carousel/4.png' },
  { id: 5, title: '', image: '/carousel/5.png' },
];

/**
 * Hero Section Component
 * Features 3D carousel animation and compelling CTA
 */
export const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFloating, setIsFloating] = useState(true);
  const [content, setContent] = useState(DEFAULTS);
  const [trustBadge, setTrustBadge] = useState(TRUST_DEFAULTS);

  // Fetch hero content from CMS
  useEffect(() => {
    fetchSiteContentClient().then((c) => {
      const eyebrow = getSettingValue(c.settings, 'hero', 'eyebrow');
      const headline = getSettingValue(c.settings, 'hero', 'headline');
      const lead = getSettingValue(c.settings, 'hero', 'lead');
      if (eyebrow || headline || lead) {
        setContent({
          eyebrow: eyebrow || DEFAULTS.eyebrow,
          headline: headline || DEFAULTS.headline,
          lead: lead || DEFAULTS.lead,
        });
      }
      // Fetch trust badge settings
      const trustText = getSettingValue(c.settings, 'hero', 'trust_text');
      const trustStars = getSettingValue(c.settings, 'hero', 'trust_stars');
      const trustName = getSettingValue(c.settings, 'hero', 'trust_name');
      const trustImage = getSettingValue(c.settings, 'hero', 'trust_image');
      if (trustText || trustName) {
        setTrustBadge({
          text: trustText || TRUST_DEFAULTS.text,
          stars: trustStars || TRUST_DEFAULTS.stars,
          name: trustName || TRUST_DEFAULTS.name,
          image: trustImage || TRUST_DEFAULTS.image,
        });
      }
    });
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PREVIEW_IMAGES.length);
    }, 2800); // 1150ms animation + 1650ms pause

    return () => clearInterval(timer);
  }, []);

  // Calculate card positions for 3D carousel
  const getCardStyle = (index: number, totalCards: number) => {
    const offset = index - currentIndex;
    const normalizedOffset = ((offset % totalCards) + totalCards) % totalCards;
    const position = normalizedOffset > totalCards / 2 ? normalizedOffset - totalCards : normalizedOffset;

    // Base positions matching the provided design
    const basePositions: Record<number, any> = {
      '-3': { x: -260, y: 78, scale: 0.62, rotateZ: -20, rotateY: 22, opacity: 0 },
      '-2': { x: -190, y: 56, scale: 0.72, rotateZ: -18, rotateY: 18, opacity: 0.22 },
      '-1': { x: -96, y: 18, scale: 0.90, rotateZ: -12, rotateY: 12, opacity: 0.55 },
      '0': { x: 0, y: 0, scale: 1.18, rotateZ: -6, rotateY: 0, opacity: 1, zIndex: 3 },
      '1': { x: 104, y: 18, scale: 0.90, rotateZ: 12, rotateY: -12, opacity: 0.35 },
      '2': { x: 198, y: 56, scale: 0.72, rotateZ: 18, rotateY: -18, opacity: 0.22 },
      '3': { x: 268, y: 78, scale: 0.62, rotateZ: 20, rotateY: -22, opacity: 0 },
    };

    return basePositions[position] || { x: 0, y: 0, scale: 0.5, rotateZ: 0, rotateY: 0, opacity: 0, zIndex: 0 };
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden" style={{ padding: '30px' }}>
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{ background: gradients.decorative.problem }}
      />

      {/* Decorative Blobs */}
      <GradientBlob 
        size="large" 
        color="gold" 
        position={{ top: '-10%', left: '-5%' }} 
      />
      <GradientBlob 
        size="medium" 
        color="lightGold" 
        position={{ bottom: '-5%', right: '-5%' }} 
      />

      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <div className="flex flex-col lg:flex-row items-center gap-[34px]">
          
          {/* Left Column - Content */}
          <motion.div 
            className="flex-1 min-w-[320px] flex flex-col gap-[24px]"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Logo */}
            {/* Logo and Company Name */}
            <div className="mb-2 flex items-center gap-3">
              <div 
                className="rounded-full p-4 shadow-lg"
                style={{ 
                  boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.42)',
                  border: '1px solid rgba(178, 139, 83, 0.1)',
                  width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                }}
              >
                <img 
                  src="/logo.png" 
                  alt="Beautcia Logo" 
                  className="h-8 w-8 object-contain"
                />
              </div>
              <h2 className="text-3xl font-black text-gray-900">
                Beaut<span className="text-secondary">cia</span>
              </h2>
            </div>

            {/* Kicker */}
            <span className="text-[12px] font-black uppercase tracking-[1.2px] text-secondary">
              {content.eyebrow}
            </span>

            {/* Headline */}
            <h1 className="text-[44px] md:text-[56px] font-black leading-[50px] md:leading-[64px] text-gray-900">
              {content.headline.includes(' to ') ? (
                <>
                  {content.headline.split(' to ')[0]}<br />
                  <span className="text-secondary">to {content.headline.split(' to ')[1]}</span>
                </>
              ) : (
                content.headline
              )}
            </h1>

            {/* Lead Paragraph */}
            <p className="text-[14px] md:text-[16px] font-bold leading-[20px] md:leading-[28px] text-gray-600 max-w-[660px]">
              {content.lead}
            </p>

            {/* Download Buttons */}
            <div className="flex flex-wrap gap-[20px]" style={{ marginTop: '32px' }}>
              <a 
                href="https://play.google.com/store/apps/details?id=com.yeka1.beautcia"
                target="_blank"
                rel="noopener noreferrer"
                data-track="hero_download_google"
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
                data-track="hero_download_apple"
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
            </div>

            {/* Trust Badge Card */}
            {trustBadge.text && trustBadge.name && (
            <div 
              className="mt-6 p-5 rounded-2xl backdrop-blur-md border"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.7)',
                borderColor: 'rgba(178, 139, 83, 0.2)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
                padding: '10px',
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className={`w-5 h-5 ${star <= parseInt(trustBadge.stars || '5') ? 'text-yellow-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-sm font-bold leading-relaxed text-gray-800 mb-4 italic">
                &ldquo;{trustBadge.text}&rdquo;
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                {trustBadge.image ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                    <img src={trustBadge.image} alt={trustBadge.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-black text-sm">
                    {trustBadge.name?.charAt(0) || '?'}
                  </div>
                )}
                <div>
                  <p className="text-sm font-black text-gray-900">{trustBadge.name}</p>
                </div>
              </div>
            </div>
            )}
          </motion.div>

          {/* Right Column - 3D Carousel */}
          <motion.div 
            className="flex-1 min-w-[320px]"
            style={{ perspective: '1200px' }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="relative w-full h-[400px] flex items-center justify-center">
              {/* Carousel Glow Background */}
              <div 
                className="absolute w-[320px] h-[320px] rounded-full blur-3xl opacity-30"
                style={{ 
                  backgroundColor: 'rgba(178, 139, 83, 0.1)',
                  border: '1px solid rgba(178, 139, 83, 0.2)'
                }}
              />

              <AnimatePresence mode="popLayout">
                {PREVIEW_IMAGES.map((card, index) => {
                  const style = getCardStyle(index, PREVIEW_IMAGES.length);

                  return (
                    <motion.div
                      key={card.id}
                      className="absolute w-[172px] h-[302px] rounded-[24px] overflow-hidden cursor-pointer"
                      style={{
                        border: '1px solid rgba(178,139,83,0.2)',
                        boxShadow: '0px 12px 20px rgba(0, 0, 0, 0.22)',
                        transformStyle: 'preserve-3d',
                        opacity: style.opacity,
                        x: style.x,
                        y: style.y,
                        scale: style.scale,
                        rotateY: style.rotateY,
                        rotateZ: style.rotateZ,
                        zIndex: style.zIndex,
                      }}
                      initial={false}
                      animate={{
                        opacity: style.opacity,
                        x: style.x,
                        y: style.y,
                        scale: style.scale,
                        rotateY: style.rotateY,
                        rotateZ: style.rotateZ,
                        zIndex: style.zIndex,
                      }}
                      transition={{
                        duration: 1.15,
                        ease: [0.33, 1, 0.68, 1],
                      }}
                      whileHover={{ scale: style.scale * 1.05, zIndex: 10 }}
                      onClick={() => setCurrentIndex(index)}
                    >
                      {/* Card Image */}
                      <div className="relative w-full h-full">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Glassmorphic Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      
                      {/* Title Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className="text-xs font-bold text-white text-center">{card.title}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Floating Animation Wrapper */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                  y: isFloating ? [-10, 10, -10] : 0,
                }}
                transition={{
                  duration: 6.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>

            {/* Progress Indicator */}
            <div className="flex justify-center gap-2" style={{ marginTop: '30px' }}>
              {PREVIEW_IMAGES.map((_, index) => (
                <button
                  key={index}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-8 bg-secondary' : 'w-2 bg-gray-300'
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
