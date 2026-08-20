'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, SectionHeader } from '@/components/ui';
import { cn } from '@/lib/utils';
import { fetchFAQsClient, fetchSiteContentClient, getSettingValue } from '@/lib/cms';
import type { FAQ } from '@/lib/cms';

const DEFAULT_FAQS: FAQ[] = [
  {
    question: 'How does the payment system work?',
    answer: 'When a customer books you on Beautcia, they pay upfront before the appointment is confirmed. Beautcia holds the payment securely. After you deliver the service, the money is sent straight to you. We only charge a 10% platform fee per transaction. No monthly subscription, no hidden charges.',
  },
  {
    question: 'What happens if a customer doesn\'t show up?',
    answer: 'If the customer doesn\'t show up, the payment stays held by Beautcia. They have 72 hours to agree on a reschedule date with you. If no reschedule is agreed within 72 hours, the money comes to you. No automatic refund to the customer. No money disappearing. Your time was blocked, your slot was taken - Beautcia makes sure that means something.',
  },
  {
    question: 'How much does Beautcia charge?',
    answer: 'Beautcia charges a 10% platform fee per transaction. That\'s it. No monthly subscription, no setup fees, no hidden charges. You only pay when you get paid. For example, if you earn ₦10,000 from a booking, Beautcia keeps ₦1,000 and sends you ₦9,000.',
  },
  {
    question: 'How do I get started on Beautcia?',
    answer: 'It\'s simple! Download the app, sign up for a business account, complete your profile with verification documents, add your services and pricing, upload photos of your work, and start accepting bookings. Our team will verify your business within 24-48 hours. New customers can find and book you directly on the app.',
  },
  {
    question: 'Can I manage my staff on Beautcia?',
    answer: 'Yes! You can add your staff members, assign tasks easily, and avoid customer scheduling clashes. Manage all your appointments, track payments, and monitor your business performance - all from one place.',
  },
  {
    question: 'How do I get paid?',
    answer: 'After you complete a service, Beautcia automatically sends the money to your wallet. From there, you can withdraw to your bank account. No more sending account numbers to clients, no more "I\'ll send it later," no more checking your bank app every five minutes.',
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
  const [faqs, setFaqs] = useState<FAQ[]>(DEFAULT_FAQS);
  const [header, setHeader] = useState({
    kicker: 'FAQ',
    title: 'Common Questions from Beauty Professionals',
    subtitle: 'Everything you need to know about getting paid with Beautcia',
  });

  useEffect(() => {
    fetchFAQsClient().then((data) => {
      if (data.length > 0) setFaqs(data);
    });
    fetchSiteContentClient().then((content) => {
      const kicker = getSettingValue(content.settings, 'faq', 'kicker');
      const title = getSettingValue(content.settings, 'faq', 'title');
      const subtitle = getSettingValue(content.settings, 'faq', 'subtitle');
      if (kicker || title || subtitle) {
        setHeader((prev) => ({
          kicker: kicker || prev.kicker,
          title: title || prev.title,
          subtitle: subtitle || prev.subtitle,
        }));
      }
    });
  }, []);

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

        <motion.div 
          className="flex flex-wrap gap-[14px] justify-center"
          style={{ marginTop: '20px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {faqs.map((faq, index) => (
            <div key={faq.id || index} className="flex-1 min-w-[320px] max-w-[520px]">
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
