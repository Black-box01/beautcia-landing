'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, Button, GradientBlob } from '@/components/ui';
import { gradients } from '@/lib/constants';
import { fetchSiteContentClient, getSettingValue } from '@/lib/cms';
import { captureLead } from '@/lib/tracking';

export const CTASection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [header, setHeader] = useState({
    kicker: 'Start Getting Paid Today',
    title: 'Whether you are a makeup artist, hair stylist, nail tech, lash tech, brow artist, esthetician, massage therapist, spa worker, wellness professional, mobile beautician, salon owner, student entrepreneur, or you do beauty on the side after your 9 to 5\u2026',
    subtitle: 'Beautcia holds payment before every appointment. No more losing money to no-shows. Get booked, get paid, and grow your business\u2014all in ONE app. We only charge a 10% platform fee when you get paid. No monthly subscription. No hidden charges.',
  });

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      const kicker = getSettingValue(content.settings, 'cta', 'kicker');
      const title = getSettingValue(content.settings, 'cta', 'title');
      const subtitle = getSettingValue(content.settings, 'cta', 'subtitle');
      if (kicker || title || subtitle) {
        setHeader((prev) => ({
          kicker: kicker || prev.kicker,
          title: title || prev.title,
          subtitle: subtitle || prev.subtitle,
        }));
      }
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    captureLead(email);
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 4000);
  };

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
              kicker={header.kicker}
              title={header.title}
              subtitle={header.subtitle}
            />
          </div>

          <div className="flex flex-wrap gap-[24px] justify-center" style={{ marginTop: '40px' }}>
            <a 
              href="https://play.google.com/store/apps/details?id=com.yeka1.beautcia"
              target="_blank"
              rel="noopener noreferrer"
              data-track="download_google"
              className="flex items-center gap-4 px-12 py-7 rounded-2xl font-bold text-[18px] transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-gray-300"
              style={{ 
                backgroundColor: '#FFFFFF',
                color: '#000000',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                  padding: '10px'
              }}
            >
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.396 12l2.302-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-[12px] font-medium">GET IT ON</span>
                <span className="text-[22px] font-bold leading-tight">Google Play</span>
              </div>
            </a>
            <a 
              href="https://apps.apple.com/us/app/beautcia/id6754828178"
              target="_blank"
              rel="noopener noreferrer"
              data-track="download_apple"
              className="flex items-center gap-4 px-12 py-7 rounded-2xl font-bold text-[18px] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ 
                backgroundColor: '#B28B53',
                color: '#FFFFFF',
                boxShadow: '0 10px 30px rgba(178, 139, 83, 0.4)',
                  padding: '10px'
              }}
            >
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-[12px] font-medium">Download on the</span>
                <span className="text-[22px] font-bold leading-tight">App Store</span>
              </div>
            </a>
          </div>

          {/* Email Capture Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full flex justify-center"
            style={{ marginTop: '40px' }}
          >
            <div style={{ width: '100%', maxWidth: '500px' }}>
              {submitted ? (
                <p style={{ color: '#fff', fontSize: '1rem', fontWeight: 600, textAlign: 'center', padding: '12px 0' }}>
                  Thank you! We'll be in touch soon.
                </p>
              ) : (
                <>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', textAlign: 'center', marginBottom: '12px' }}>
                    Enter your email to get started
                  </p>
                  <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', width: '100%' }}>
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{
                        flex: 1,
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.1)',
                        color: '#fff',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        padding: '14px 28px',
                        borderRadius: '12px',
                        border: 'none',
                        background: '#B28B53',
                        color: '#fff',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.3s',
                      }}
                    >
                      Get Started
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
