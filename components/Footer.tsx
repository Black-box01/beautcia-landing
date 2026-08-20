'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchSiteContentClient, getSettingValue } from '@/lib/cms';

const DEFAULT_FOOTER = {
  aboutText: 'Get paid before your clients even show up. Beautcia holds payment before every appointment so your money is always protected. The digital infrastructure for beauty professionals.',
  copyrightText: 'Beautcia',
  devCreditName: 'Black-Box Tech',
  devCreditUrl: 'https://blackboxtech.online',
  devCreditEmail: 'info@blackboxtech.online',
  devCreditPhone1: '+2348050205349',
  devCreditPhone2: '+2349024787192',
};

const FOOTER_LINKS = {
  company: [
    { label: 'About Us', href: '#' },
  ],
  support: [
    { label: 'Privacy Policy', href: '#' },
  ],
  social: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/share/14Xa78npsGr/?mibextid=wwXIfr',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/beautcia?igsh=bmQwOXI3eTZneWQ3',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.072 4.849-.072zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      label: 'Twitter',
      href: 'https://x.com/Beautcia1315881',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@beautcia?_r=1&_t=ZS-95amweAsToG',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
        </svg>
      ),
    },
  ],
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [footer, setFooter] = useState(DEFAULT_FOOTER);
  const [socialLinks, setSocialLinks] = useState(FOOTER_LINKS.social);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Footer settings
      const aboutText = getSettingValue(content.settings, 'footer', 'aboutText');
      const copyrightText = getSettingValue(content.settings, 'footer', 'copyrightText');
      const devCreditName = getSettingValue(content.settings, 'footer', 'devCreditName');
      const devCreditUrl = getSettingValue(content.settings, 'footer', 'devCreditUrl');
      const devCreditEmail = getSettingValue(content.settings, 'footer', 'devCreditEmail');
      const devCreditPhone1 = getSettingValue(content.settings, 'footer', 'devCreditPhone1');
      const devCreditPhone2 = getSettingValue(content.settings, 'footer', 'devCreditPhone2');
      setFooter({
        aboutText: aboutText || DEFAULT_FOOTER.aboutText,
        copyrightText: copyrightText || DEFAULT_FOOTER.copyrightText,
        devCreditName: devCreditName || DEFAULT_FOOTER.devCreditName,
        devCreditUrl: devCreditUrl || DEFAULT_FOOTER.devCreditUrl,
        devCreditEmail: devCreditEmail || DEFAULT_FOOTER.devCreditEmail,
        devCreditPhone1: devCreditPhone1 || DEFAULT_FOOTER.devCreditPhone1,
        devCreditPhone2: devCreditPhone2 || DEFAULT_FOOTER.devCreditPhone2,
      });
      // Social links from CMS
      const socialSettings = content.settings['social'] || [];
      if (socialSettings.length > 0) {
        const socialMap: Record<string, string> = {};
        for (const s of socialSettings) {
          socialMap[s.key] = s.value || '';
        }
        const platforms = [
          { key: 'facebookUrl', label: 'Facebook', iconKey: 'facebook' },
          { key: 'instagramUrl', label: 'Instagram', iconKey: 'instagram' },
          { key: 'xUrl', label: 'Twitter', iconKey: 'x' },
          { key: 'tiktokUrl', label: 'TikTok', iconKey: 'tiktok' },
        ];
        const updated: typeof FOOTER_LINKS.social = [];
        for (const p of platforms) {
          const url = socialMap[p.key];
          const defaultLink = FOOTER_LINKS.social.find(s => s.label.toLowerCase() === p.label.toLowerCase());
          const href = url || defaultLink?.href || '';
          if (href) {
            updated.push({ label: p.label, href, icon: defaultLink?.icon || FOOTER_LINKS.social[0].icon });
          }
        }
        if (updated.length > 0) setSocialLinks(updated);
      }
    });
  }, []);

  const handleAboutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowAboutModal(true);
  };

  return (
    <footer className="relative w-full bg-gradient-to-b from-white to-gray-50 border-t border-gray-200" style={{ padding: '50px' }}>
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Link href="/" className="inline-block mb-4">
                <h2 className="text-2xl font-black text-gray-900">
                  Beaut<span className="text-secondary">cia</span>
                </h2>
              </Link>
              <p className="text-sm text-gray-600 leading-relaxed mb-4 max-w-sm">
                {footer.aboutText}
              </p>
            </motion.div>
          </div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h3 className="font-black text-gray-900 mb-4">Support</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h3 className="font-black text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  {link.label === 'About Us' ? (
                    <button
                      onClick={handleAboutClick}
                      className="text-sm text-gray-600 hover:text-secondary transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            
            {/* Social Links */}
            <div className="mt-6">
              <h3 className="font-black text-gray-900 mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-secondary hover:text-white transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            className="text-sm text-gray-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            © {currentYear} {footer.copyrightText}. All rights reserved.
          </motion.p>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Link href="#" className="text-sm text-gray-600 hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
          </motion.div>
        </div>

        {/* Developer Credit */}
        <motion.div
          className="mt-6 pt-4 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <p className="text-sm text-gray-700 font-medium">
            Designed and Developed by{' '}
            <a href={footer.devCreditUrl} target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-secondary underline transition-colors font-semibold">
              {footer.devCreditName}
            </a>
            {' | '}
            <a href={footer.devCreditUrl} target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-secondary underline transition-colors font-semibold">
              {footer.devCreditUrl.replace('https://', '')}
            </a>
            {' | '}
            <a href={`mailto:${footer.devCreditEmail}?subject=${encodeURIComponent('Inquiry from Beautcia')}&body=${encodeURIComponent(`Hello ${footer.devCreditName},

We are reaching out regarding a project. We would love to discuss how you can help us.

Thank you.`)}`} className="text-gray-800 hover:text-secondary underline transition-colors font-semibold">
              {footer.devCreditEmail}
            </a>
            {' | '}
            <a href={`tel:${footer.devCreditPhone1}`} className="text-gray-800 hover:text-secondary underline transition-colors font-semibold">
              {footer.devCreditPhone1}
            </a>
            {', '}
            <a href={`tel:${footer.devCreditPhone2}`} className="text-gray-800 hover:text-secondary underline transition-colors font-semibold">
              {footer.devCreditPhone2}
            </a>
          </p>
        </motion.div>
      </div>

      {/* About Us Modal */}
      <AnimatePresence>
        {showAboutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAboutModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative"
              style={{ padding: '32px' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowAboutModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Content */}
              <h2 className="text-2xl font-black text-gray-900 mb-6">
                About Beautcia App
              </h2>
              
              <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
                <p>
                  Beautcia App is a tool that helps beauticians manage their clients appointments, receive payments and manage their staff easily in a secured and automated way.
                </p>
                
                <p>
                  We hold payment before every appointment so your money is always protected. If a client doesn't show up, you still get paid. No more losing money to no-shows and cancellations.
                </p>
                
                <p className="font-bold text-gray-900">
                  Get booked, get paid, and let new customers find you—all in ONE app.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
