'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, SectionHeader } from '@/components/ui';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    question: 'How do I book an appointment?',
    answer: 'Simply browse businesses by category or search for specific services. Select your desired service, choose a staff member if applicable, pick a time and location, then confirm and pay. The entire process takes less than 2 minutes!',
  },
  {
    question: 'Can I choose my service provider?',
    answer: 'Absolutely! You can view profiles of different stylists and professionals, see their ratings and reviews, and choose the one that best fits your needs. You can also request a specific professional when booking.',
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'We accept payments via Flutterwave (supporting all major cards and bank transfers) and you can also use your Beautcia wallet balance. All transactions are secure and encrypted.',
  },
  {
    question: 'How do I become a business owner on Beautcia?',
    answer: 'Sign up for a business account, complete your profile with verification documents, add your services and pricing, upload photos of your work, and start accepting bookings. Our team will verify your business within 24-48 hours.',
  },
  {
    question: 'Can I reschedule or cancel appointments?',
    answer: 'Yes, you can reschedule or cancel appointments from your dashboard. Please note that cancellation policies vary by business, so check the specific terms when booking. Late cancellations may incur fees.',
  },
  {
    question: 'Is there a referral program?',
    answer: 'Yes! Share your unique referral code with friends and family. When they sign up and complete their first booking, you both receive credits in your Beautcia wallets that can be used for future appointments.',
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => (
  <GlassCard 
    hover={false}
    className="cursor-pointer transition-all duration-300"
    style={{ padding: '24px' }}
    onClick={onClick}
  >
    <div className="flex items-start justify-between gap-4">
      <h3 className="text-[13px] font-black text-gray-900 flex-1">
        {question}
      </h3>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className="w-6 h-6 flex-shrink-0 text-secondary"
      >
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </div>
    
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-[12px] font-bold leading-[16px] text-gray-600 mt-2">
            {answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </GlassCard>
);

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden" style={{ padding: '50px' }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: '1200px' }}>
        <div className="flex justify-center mb-[40px]">
          <SectionHeader
            kicker="FAQ"
            title="Common Questions"
            subtitle="Everything you need to know about Beautcia"
          />
        </div>

        <motion.div 
          className="flex flex-wrap gap-[14px] justify-center"
          style={{ marginTop: '20px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {FAQS.map((faq, index) => (
            <div key={index} className="flex-1 min-w-[320px] max-w-[520px]">
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
