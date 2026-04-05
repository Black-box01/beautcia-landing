'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, SectionHeader, GradientBlob } from '@/components/ui';
import { gradients } from '@/lib/constants';
import { cn } from '@/lib/utils';

const CUSTOMER_STEPS = [
  {
    step: 1,
    title: 'Browse & Search',
    description: 'Explore beauty businesses by category or search for specific services near you',
  },
  {
    step: 2,
    title: 'Select Services',
    description: 'Choose your desired services and pick your preferred stylist or professional',
  },
  {
    step: 3,
    title: 'Choose Time & Location',
    description: 'Pick a convenient time and decide between home, office, or business visit',
  },
  {
    step: 4,
    title: 'Confirm & Pay',
    description: 'Review your appointment details and complete payment securely',
  },
];

const BUSINESS_STEPS = [
  {
    step: 1,
    title: 'Create Profile',
    description: 'Set up your business profile with photos, services, and pricing information',
  },
  {
    step: 2,
    title: 'Add Services & Staff',
    description: 'List your services and create profiles for your team members',
  },
  {
    step: 3,
    title: 'Manage Bookings',
    description: 'Receive and manage appointments through an intuitive dashboard',
  },
  {
    step: 4,
    title: 'Grow Your Business',
    description: 'Attract new customers, build reputation, and expand your reach',
  },
];

interface StepCardProps {
  step: number;
  title: string;
  description: string;
  isMobile?: boolean;
}

const StepCard = ({ step, title, description, isMobile }: StepCardProps) => (
  <motion.div
    className={cn(
      'flex gap-[14px]',
      isMobile ? 'flex-col' : 'flex-row items-start'
    )}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.4, delay: step * 0.1 }}
  >
    {/* Step Badge */}
    <div className={cn(
      'w-[28px] h-[28px] rounded-[12px]',
      'bg-gradient-to-br from-secondary to-accent',
      'flex items-center justify-center',
      'flex-shrink-0',
      isMobile && 'self-start'
    )}>
      <span className="text-[12px] font-black text-white">{step}</span>
    </div>

    {/* Content */}
    <div className="flex-1">
      <h3 className="text-[14px] font-black text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-[12px] font-bold leading-[16px] text-gray-600">
        {description}
      </p>
    </div>
  </motion.div>
);

export const HowItWorksSection = () => {
  return (
    <section 
      className="relative overflow-hidden"
      style={{ padding: '50px' }}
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
        <div className="flex justify-center mb-[40px]">
          <SectionHeader
            kicker="How It Works"
            title="Simple & Straightforward"
            subtitle="Get started in minutes whether you're a customer or business owner"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[50px]" style={{ marginTop: '20px' }}>
          {/* For Customers */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="h-full" style={{ padding: '24px' }}>
              <div className="flex items-center gap-3 mb-6 justify-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-[18px] font-black text-gray-900">For Customers</h3>
              </div>

              <div className="space-y-6">
                {CUSTOMER_STEPS.map((item) => (
                  <StepCard key={item.step} {...item} />
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* For Business Owners */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="h-full" style={{ padding: '24px' }}>
              <div className="flex items-center gap-3 mb-6 justify-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-1 0h-1m-2-1h-4m-2 0h-2m-4 0H5m14 0h-2m-2 0h-2m-2 0H9m-2 0H7m-2 0H5m14 0a2 2 0 01-2 2H7a2 2 0 01-2-2" />
                  </svg>
                </div>
                <h3 className="text-[18px] font-black text-gray-900">For Businesses</h3>
              </div>

              <div className="space-y-6">
                {BUSINESS_STEPS.map((item) => (
                  <StepCard key={item.step} {...item} />
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
