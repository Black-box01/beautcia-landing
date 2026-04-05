'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, SectionHeader } from '@/components/ui';

const TEAM_MEMBERS = [
  {
    name: 'Onyekachi',
    role: 'Co-Founder & CEO',
    initials: 'ON',
  },
  {
    name: 'Favour',
    role: 'Co-Founder & CTO',
    initials: 'FA',
  },
  {
    name: 'Emmanuel',
    role: 'Lead Developer',
    initials: 'EM',
  },
  {
    name: 'Eustecia',
    role: 'Head of Operations',
    initials: 'EU',
  },
];

export const TeamSection = () => {
  return (
    <section className="relative py-[34px] px-[18px] md:px-[34px]">
      <div className="container mx-auto max-w-[1200px]">
        <SectionHeader
          kicker="Our Team"
          title="Meet the Founders"
          subtitle="The visionaries building the future of beauty services"
        />

        <motion.div 
          className="flex flex-wrap gap-[14px] mt-[34px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {TEAM_MEMBERS.map((member) => (
            <GlassCard
              key={member.name}
              className="flex-1 min-w-[260px] max-w-[300px] flex flex-col items-center text-center p-6"
              hover
            >
              {/* Avatar */}
              <div className="w-full aspect-square rounded-[18px] border-2 border-gray-200 overflow-hidden mb-3 bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                <span className="text-4xl font-black text-secondary">{member.initials}</span>
              </div>

              {/* Name */}
              <h3 className="text-[14px] font-black text-gray-900 mt-3">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-[13px] font-bold leading-[18px] text-gray-600 mt-2">
                {member.role}
              </p>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
