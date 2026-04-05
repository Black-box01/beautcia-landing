'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, GradientBlob, Button } from '@/components/ui';
import { animations, components, gradients } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Briefcase, Users } from 'lucide-react';

// Sample preview images - using carousel images from public folder
const PREVIEW_IMAGES = [
  { id: 1, title: 'Hair Services', image: '/carousel/1.png' },
  { id: 2, title: 'Makeup Artists', image: '/carousel/2.png' },
  { id: 3, title: 'Nail Salons', image: '/carousel/3.png' },
  { id: 4, title: 'Skincare', image: '/carousel/4.png' },
  { id: 5, title: 'Spa Services', image: '/carousel/5.png' },
];

/**
 * Hero Section Component
 * Features 3D carousel animation and compelling CTA
 */
export const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFloating, setIsFloating] = useState(true);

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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ padding: '50px' }}>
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
              SaaS for Beauty & Wellness
            </span>

            {/* Headline */}
            <h1 className="text-[44px] md:text-[56px] font-black leading-[50px] md:leading-[64px] text-gray-900">
              The Digital Infrastructure for Beauty Services
            </h1>

            {/* Lead Paragraph */}
            <p className="text-[14px] md:text-[16px] font-bold leading-[20px] md:leading-[28px] text-gray-600 max-w-[660px]">
              Discover, book, and experience premium beauty services at your fingertips. 
              Connect with top-rated professionals, manage appointments seamlessly, 
              and grow your beauty business effortlessly.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-[12px]" style={{ marginTop: '20px' }}>
              <Button size="lg" variant="primary" style={{ padding: '16px 32px', fontSize: '16px' }}>
                Get Started Free
              </Button>
              <Button size="lg" variant="secondary" style={{ padding: '16px 32px', fontSize: '16px' }}>
                Learn More
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-[10px]" style={{ marginTop: '20px' }}>
              <Button size="hero-pill" variant="secondary" style={{ display: 'flex', flexDirection: 'row', gap: '5px', justifyContent: 'center', alignItems: 'center', padding: '10px' }}>
                500+ Businesses
              </Button>
              <Button size="hero-pill" variant="secondary" style={{ display: 'flex', flexDirection: 'row', gap: '5px', justifyContent: 'center', alignItems: 'center', padding: '10px' }}>
                10K+ Users
              </Button>
              <Button size="hero-icon" variant="secondary" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Button>
              <Button size="hero-icon" variant="secondary" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </Button>
              <Button size="hero-icon" variant="secondary" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Button>
            </div>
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
