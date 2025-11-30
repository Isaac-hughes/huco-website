'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What services does HUCO Studio offer?',
    answer: 'We specialize in four core areas: Website Design & Management (custom, responsive websites with ongoing support), Process Automation (workflow optimization and integration services), Modern SEO (data-driven strategies to boost visibility), and Facebook & Google Ads (targeted campaigns with ROI optimization).',
  },
  {
    question: 'How long does a typical website project take?',
    answer: 'Most website projects take 4-8 weeks from start to launch, depending on complexity. We follow a structured process: discovery and planning (1 week), design and feedback (2-3 weeks), development (2-3 weeks), and testing/launch (1 week). Rush timelines are available for urgent projects.',
  },
  {
    question: 'Do you provide ongoing support after launch?',
    answer: 'Absolutely! We offer comprehensive ongoing support including regular updates, security monitoring, performance optimization, content updates, and technical assistance. We have monthly retainer packages tailored to different business needs, or pay-as-you-go support options.',
  },
  {
    question: 'What makes your SEO approach different?',
    answer: 'Our SEO strategy is data-driven and holistic. We focus on long-term sustainable growth through comprehensive keyword research, technical SEO audits, high-quality content strategy, and continuous performance tracking. We don\'t use black-hat techniques - only proven, white-hat methods that deliver lasting results.',
  },
  {
    question: 'How much do your services cost?',
    answer: 'Investment varies based on project scope and goals. Website design typically starts at $5,000, automation projects at $3,000, SEO packages from $1,500/month, and ad management from $1,000/month plus ad spend. We offer free consultations to provide accurate quotes tailored to your specific needs.',
  },
  {
    question: 'Can you help with an existing website?',
    answer: 'Yes! We can audit, optimize, and redesign existing websites. Whether you need a complete overhaul or specific improvements (speed optimization, SEO fixes, design updates), we\'ll assess your current site and recommend the best path forward to achieve your goals.',
  },
  {
    question: 'Do you work with businesses in my industry?',
    answer: 'We work with businesses across all industries including e-commerce, professional services, healthcare, technology, hospitality, and more. Our strategies are customized to your specific industry dynamics, target audience, and competitive landscape.',
  },
  {
    question: 'What results can I expect?',
    answer: 'While results vary by project, our clients typically see: 200-400% increase in conversion rates, 150-300% growth in organic traffic within 6 months, 3-5x ROI on ad campaigns, and significant time savings through automation. We set realistic expectations and provide regular performance reports.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-32 px-6 relative bg-white">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 rounded-full glass text-sm font-medium text-gray-700">
            FAQ
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            Questions?
            <br />
            <span className="gradient-text">We've Got Answers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our services and how we work.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="glass-strong rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-orange-600" />
                  ) : (
                    <Plus className="w-6 h-6 text-orange-600" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            Still have questions? We're here to help.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 rounded-full bg-linear-to-r from-orange-600 to-orange-500 text-white font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition-all hover:scale-105"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}

