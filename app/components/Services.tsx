'use client';

import { motion } from 'framer-motion';
import { Palette, Zap, Search, Megaphone, ArrowRight, Check } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: 'Website Design & Management',
    description: 'Beautiful, responsive websites that captivate your audience and drive results. We handle everything from design to ongoing maintenance.',
    features: ['Custom Design', 'Mobile-First', 'SEO Optimized', 'Ongoing Support'],
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Streamline your operations with intelligent automation. Save time, reduce errors, and focus on what matters most.',
    features: ['Workflow Automation', 'Integration Services', 'Custom Solutions', 'Analytics & Reporting'],
  },
  {
    icon: Search,
    title: 'Modern SEO',
    description: 'Get found by the right people at the right time. Our data-driven SEO strategies boost your visibility and organic traffic.',
    features: ['Keyword Research', 'On-Page SEO', 'Content Strategy', 'Performance Tracking'],
  },
  {
    icon: Megaphone,
    title: 'Facebook & Google Ads',
    description: 'Maximize your ROI with targeted advertising campaigns that convert. We manage every aspect from strategy to optimization.',
    features: ['Campaign Strategy', 'Ad Creation', 'A/B Testing', 'ROI Optimization'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 relative bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-400 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-400 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-4 px-4 py-2 rounded-full glass text-sm font-medium text-gray-700">
            Our Services
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            Everything You Need to
            <br />
            <span className="gradient-text">Dominate Online</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital solutions designed to grow your business and exceed your goals.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group glass-strong rounded-3xl p-8 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-r from-orange-600 to-orange-500 text-white mb-6"
                >
                  <Icon className="w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features list */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-orange-600 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button className="text-orange-600 font-medium hover:text-orange-700 transition-colors group/btn flex items-center gap-2">
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

