'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, SectionHeader, Button } from '@/components/ui';
import { cn } from '@/lib/utils';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Amara Okafor',
    role: 'Makeup Artist',
    avatar: 'AO',
    rating: 5,
    quote: 'What I love most about the app is that even when I am working, my clients can still book me. They are no longer complaining that they can\'t reach me. I\'m so Happy 😊',
  },
  {
    id: 2,
    name: 'Chioma Johnson',
    role: 'Frequent Customer',
    avatar: 'CJ',
    rating: 4,
    quote: 'Beautcia has transformed how I book my hair appointments. I can now find top stylists and book instantly without multiple phone calls!',
  },
  {
    id: 3,
    name: 'Fatima Ibrahim',
    role: 'Salon Owner',
    avatar: 'FI',
    rating: 5,
    quote: 'The recurring appointment feature is a game-changer for my regular clients. It saves time and ensures consistent bookings every week.',
  },
  {
    id: 4,
    name: 'Blessing Eze',
    role: 'Nail Technician',
    avatar: 'BE',
    rating: 4,
    quote: 'I love the flexibility of offering home services. Beautcia handles the booking and payment, so I can focus on delivering great service.',
  },
  {
    id: 5,
    name: 'Zainab Mohammed',
    role: 'Customer',
    avatar: 'ZM',
    rating: 5,
    quote: 'Finding reliable beauty professionals near me used to be stressful. Now I can read reviews, compare prices, and book with confidence.',
  },
  {
    id: 6,
    name: 'Ngozi Adeleke',
    role: 'Spa Manager',
    avatar: 'NA',
    rating: 4,
    quote: 'The analytics dashboard helps me understand peak times and popular services. We\'ve optimized our staffing and increased revenue significantly.',
  },
];

const CARD_WIDTH = 360;
const GAP = 14;
const STEP = CARD_WIDTH + GAP;

export const TestimonialMarquee = () => {
  const [offset, setOffset] = useState(0);

  const handlePrev = () => {
    setOffset((prev) => prev + STEP);
  };

  const handleNext = () => {
    setOffset((prev) => prev - STEP);
  };

  return (
    <section className="relative overflow-hidden" style={{ padding: '50px' }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <div className="flex justify-center mb-[40px]">
          <SectionHeader
            kicker="Testimonials"
            title="Loved by Thousands"
            subtitle="See what our customers and business partners are saying"
          />
        </div>

        {/* Marquee Container */}
        <div className="relative w-full overflow-hidden" style={{ marginTop: '20px' }}>
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-[36px] h-[36px] rounded-full border-2 border-gray-300 bg-white flex items-center justify-center hover:border-secondary hover:text-secondary transition-colors"
            aria-label="Previous testimonials"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-[36px] h-[36px] rounded-full border-2 border-gray-300 bg-white flex items-center justify-center hover:border-secondary hover:text-secondary transition-colors"
            aria-label="Next testimonials"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Animated Track */}
          <motion.div
            className="flex gap-[14px]"
            animate={{ x: offset }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ width: 'max-content' }}
          >
            {/* Original Testimonials */}
            {[...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="w-[360px] flex-shrink-0"
              >
                <GlassCard hover={false} className="h-full" style={{ padding: '24px' }}>
                  {/* Avatar & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-[38px] h-[38px] rounded-[14px] bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-black text-sm">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="text-[13px] font-black text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-[12px] font-bold text-gray-600">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Quote */}
                  <blockquote className="text-[13px] font-bold leading-[18px] text-gray-700 italic">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Stars */}
                  <div className="flex gap-1 mt-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-4 h-4 ${star <= testimonial.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </GlassCard>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
