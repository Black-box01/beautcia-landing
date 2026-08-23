import {
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  TestimonialMarquee,
  FAQSection,
  CTASection,
  Footer,
} from '@/components';
import { JsonLd } from '@/lib/seo/JsonLd';
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
  faqPageSchema,
  howToSchema,
  serviceSchema,
} from '@/lib/seo/schemas';

const VENDOR_FAQS = [
  { question: 'How does the payment system work?', answer: 'When a customer books you on Beautcia, they pay upfront before the appointment is confirmed. Beautcia holds the payment securely. After you deliver the service, the money is sent straight to you. We only charge a 10% platform fee per transaction. No monthly subscription, no hidden charges.' },
  { question: 'What happens if a customer doesn\'t show up?', answer: 'If the customer doesn\'t show up, the payment stays held by Beautcia. They have 72 hours to agree on a reschedule date with you. If no reschedule is agreed within 72 hours, the money comes to you. No automatic refund to the customer. No money disappearing. Your time was blocked, your slot was taken - Beautcia makes sure that means something.' },
  { question: 'How much does Beautcia charge?', answer: 'Beautcia charges a 10% platform fee per transaction. That\'s it. No monthly subscription, no setup fees, no hidden charges. You only pay when you get paid. For example, if you earn \u20a610,000 from a booking, Beautcia keeps \u20a61,000 and sends you \u20a69,000.' },
  { question: 'How do I get started on Beautcia?', answer: 'It\'s simple! Download the app, sign up for a business account, complete your profile with verification documents, add your services and pricing, upload photos of your work, and start accepting bookings. Our team will verify your business within 24-48 hours. New customers can find and book you directly on the app.' },
  { question: 'Can I manage my staff on Beautcia?', answer: 'Yes! You can add your staff members, assign tasks easily, and avoid customer scheduling clashes. Manage all your appointments, track payments, and monitor your business performance - all from one place.' },
  { question: 'How do I get paid?', answer: 'After you complete a service, Beautcia automatically sends the money to your wallet. From there, you can withdraw to your bank account. No more sending account numbers to clients, no more "I\'ll send it later," no more checking your bank app every five minutes.' },
];

const VENDOR_HOW_TO_STEPS = [
  { title: 'Sign Up and Get Listed', description: 'Set up your profile in minutes. Add your services, your prices, and when you are available. New customers can find and book you directly on the app.' },
  { title: 'Your Customer Pays Before the Appointment', description: 'When someone books you on Beautcia they pay before the appointment is confirmed. No payment. No confirmed booking. Simple. We charge a 10% platform fee per transaction.' },
  { title: 'Do Your Work and Get Paid', description: 'Deliver your service. The moment it is done Beautcia sends the money straight to you. No more sending account numbers. No more "I\'ll send it later." No more checking your bank app every five minutes.' },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          localBusinessSchema(),
          faqPageSchema(VENDOR_FAQS),
          howToSchema(VENDOR_HOW_TO_STEPS),
          serviceSchema(),
        ]}
      />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialMarquee />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
}
