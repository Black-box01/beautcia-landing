'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, SectionHeader, GradientBlob } from '@/components/ui';
import { gradients } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { fetchSiteContentClient, mapContentItemsToSteps, getSettingValue } from '@/lib/cms';

const DEFAULT_STEPS = [
  {
    step: 1,
    title: 'Sign Up and Get Listed',
    description: 'Set up your profile in minutes. Add your services, your prices, and when you are available. New customers can find and book you directly on the app.',
  },
  {
    step: 2,
    title: 'Your Customer Pays Before the Appointment',
    description: 'When someone books you on Beautcia they pay before the appointment is confirmed. No payment. No confirmed booking. Simple. We charge a 10% platform fee per transaction.',
  },
  {
    step: 3,
    title: 'Do Your Work and Get Paid',
    description: 'Deliver your service. The moment it is done Beautcia sends the money straight to you. No more sending account numbers. No more "I\'ll send it later." No more checking your bank app every five minutes.',
  },
];

interface StepCardProps {
  step: number;
  title: string;
  description: string;
  index?: number;
  isMobile?: boolean;
}

const StepCard = ({ step, title, description, index = 0, isMobile }: StepCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.4, delay: index * 0.15 }}
    className="group"
    style={{
        padding: '10px'}}
  >
    <div 
      className={cn(
        'relative rounded-2xl border border-gray-200/50 bg-white/60 backdrop-blur-sm p-6 transition-all duration-300 hover:shadow-xl hover:border-secondary/30',
        isMobile ? 'flex flex-col gap-4' : 'flex items-start gap-5'
      )}
      style={{
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
        gap: '1rem',
        padding: '10px',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Step Badge */}
      <div 
        className={cn(
          'w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center transition-all duration-300 group-hover:scale-110',
          isMobile && 'self-start'
        )}
        style={{
          background: 'linear-gradient(135deg, #B28B53 0%, #D4A574 100%)',
          boxShadow: '0 6px 20px rgba(178, 139, 83, 0.25)',
        }}
      >
        <span className="text-xl font-black text-white">{step}</span>
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:text-secondary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm font-semibold leading-relaxed text-gray-600">
          {description}
        </p>
      </div>
    </div>
  </motion.div>
);

export const HowItWorksSection = () => {
  const [steps, setSteps] = useState(DEFAULT_STEPS);
  const [header, setHeader] = useState({
    kicker: 'How It Works',
    title: 'Here is How Beautcia Works',
    subtitle: 'Get paid before your clients even show up in 3 simple steps',
  });

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Header settings
      const kicker = getSettingValue(content.settings, 'how_it_works', 'kicker');
      const title = getSettingValue(content.settings, 'how_it_works', 'title');
      const subtitle = getSettingValue(content.settings, 'how_it_works', 'subtitle');
      if (kicker || title || subtitle) {
        setHeader((prev) => ({
          kicker: kicker || prev.kicker,
          title: title || prev.title,
          subtitle: subtitle || prev.subtitle,
        }));
      }
      // Steps content items
      const mapped = mapContentItemsToSteps(content.contentItems['how_it_works']);
      if (mapped.length > 0) setSteps(mapped);
    });
  }, []);

  return (
    <section 
      className="relative w-full overflow-hidden"
      style={{ padding: '80px 24px' }}
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{ background: gradients.decorative.works }}
      />

      {/* Decorative Blobs */}
      <GradientBlob 
        size="medium" 
        color="white" 
        position={{ top: '10%', left: '5%' }} 
        opacity={0.4}
      />
      <GradientBlob 
        size="large" 
        color="gold" 
        position={{ bottom: '-10%', right: '10%' }} 
        opacity={0.5}
      />

      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <div className="flex justify-center mb-[60px]">
          <SectionHeader
            kicker={header.kicker}
            title={header.title}
            subtitle={header.subtitle}
          />
        </div>

        <div className="flex justify-center" style={{ marginTop: '20px' }}>
          {/* For Vendors Only */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="max-w-[900px] rounded-3xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-8 md:p-12"
              style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)', padding: '20px' }}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-10 justify-center">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #B28B53 0%, #D4A574 100%)',
                    boxShadow: '0 8px 24px rgba(178, 139, 83, 0.3)',
                  }}
                >
                  <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-gray-900">For Beauty Professionals</h3>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {steps.map((item: any, index: number) => (
                  <StepCard key={item.step} {...item} index={index} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
