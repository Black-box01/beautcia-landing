'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { GlassCard, SectionHeader, Button } from '@/components/ui';
import { cn } from '@/lib/utils';
import { fetchTestimonialsClient, getSettingValue, fetchSiteContentClient } from '@/lib/cms';
import type { Testimonial } from '@/lib/cms';

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Amara O.',
    role: 'Makeup Artist, Lagos',
    avatar: 'AO',
    rating: 5,
    quote: 'Before Beautcia I was losing at least two bookings a week. Now my customers pay before I even pick up my kit. I have not had a no-show since I joined.',
  },
  {
    id: 2,
    name: 'Chisom N.',
    role: 'Nail Technician, Port Harcourt',
    avatar: 'CN',
    rating: 5,
    quote: 'My DMs were everywhere before. Now everything is in one place and my customers actually show up because they already paid.',
  },
  {
    id: 3,
    name: 'Blessing A.',
    role: 'Hair Stylist, Abuja',
    avatar: 'BA',
    rating: 5,
    quote: 'I was sceptical at first. But the verification was quick and now new customers find me on the app every week without me doing anything extra.',
  },
  {
    id: 4,
    name: 'Fatima I.',
    role: 'Salon Owner, Kano',
    avatar: 'FI',
    rating: 5,
    quote: 'The no-show protection is a game-changer. If a client doesn\'t show up, I still get paid for my time. Beautcia makes sure my time means something.',
  },
  {
    id: 5,
    name: 'Ngozi E.',
    role: 'Lash Technician, Lagos',
    avatar: 'NE',
    rating: 5,
    quote: 'I love that Beautcia handles all the payments automatically. No more chasing clients for money or sending account numbers. The money comes straight to me.',
  },
  {
    id: 6,
    name: 'Zainab M.',
    role: 'Esthetician, Abuja',
    avatar: 'ZM',
    rating: 5,
    quote: 'As someone who does beauty on the side after my 9 to 5, Beautcia has been perfect. I get booked while I am at work and my clients pay upfront.',
  },
];

const CARD_WIDTH = 360;
const GAP = 14;
const STEP = CARD_WIDTH + GAP;

export const TestimonialMarquee = () => {
  const [offset, setOffset] = useState(0);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [header, setHeader] = useState({
    kicker: 'Testimonials',
    title: 'What Beauty Business Owners Are Saying',
    subtitle: 'Real stories from real beauty professionals who get paid with Beautcia',
  });

  useEffect(() => {
    fetchTestimonialsClient().then((data) => {
      if (data.length > 0) setTestimonials(data);
    });
    fetchSiteContentClient().then((content) => {
      const kicker = getSettingValue(content.settings, 'testimonials', 'kicker');
      const title = getSettingValue(content.settings, 'testimonials', 'title');
      const subtitle = getSettingValue(content.settings, 'testimonials', 'subtitle');
      if (kicker || title || subtitle) {
        setHeader((prev) => ({
          kicker: kicker || prev.kicker,
          title: title || prev.title,
          subtitle: subtitle || prev.subtitle,
        }));
      }
    });
  }, []);

  const handlePrev = () => {
    setOffset((prev) => prev + STEP);
  };

  const handleNext = () => {
    setOffset((prev) => prev - STEP);
  };

  return (
    <section className="relative w-full overflow-hidden" style={{ padding: '50px' }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <div className="flex justify-center mb-[40px]">
          <SectionHeader
            kicker={header.kicker}
            title={header.title}
            subtitle={header.subtitle}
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
            {testimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="w-[360px] flex-shrink-0"
              >
                <GlassCard hover={false} className="h-full" style={{ padding: '24px' }}>
                  {/* Avatar & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    {testimonial.avatar && (testimonial.avatar.startsWith('http') || testimonial.avatar.startsWith('/')) ? (
                      <div className="w-[38px] h-[38px] rounded-[14px] overflow-hidden flex-shrink-0">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={38}
                          height={38}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-[38px] h-[38px] rounded-[14px] bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-black text-sm">
                        {testimonial.avatar}
                      </div>
                    )}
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
