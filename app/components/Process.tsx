'use client';

import { motion } from 'framer-motion';
import { Lightbulb, PenTool, Code, Rocket, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    number: '01',
    title: 'Discovery & Strategy',
    description: 'We dive deep into your business goals, target audience, and competitive landscape to create a tailored strategy.',
    details: ['Business analysis', 'Market research', 'Goal setting', 'Strategy roadmap'],
  },
  {
    icon: PenTool,
    number: '02',
    title: 'Design & Planning',
    description: 'Our design team creates stunning mockups and user experiences that align with your brand and convert visitors.',
    details: ['Wireframing', 'UI/UX design', 'Brand integration', 'Client feedback'],
  },
  {
    icon: Code,
    number: '03',
    title: 'Development & Implementation',
    description: 'Clean, efficient code brings your vision to life with cutting-edge technology and best practices.',
    details: ['Frontend development', 'Backend systems', 'Integrations', 'Quality assurance'],
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Launch & Optimize',
    description: 'We ensure a smooth launch and continuously optimize based on real data and performance metrics.',
    details: ['Final testing', 'Deployment', 'Performance monitoring', 'Ongoing optimization'],
  },
];

export default function Process() {
  return (
    <section className="py-32 px-6 relative bg-linear-to-b from-white via-orange-50/30 to-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-linear-to-r from-orange-400 to-red-400 rounded-full filter blur-3xl" />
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
            How We Work
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            Our Proven
            <br />
            <span className="gradient-text">Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A streamlined approach that ensures your project is delivered on time, on budget, and exceeds expectations.
          </p>
        </motion.div>

        {/* Process steps */}
        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
              >
                <div className={`flex flex-col md:flex-row gap-8 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-strong rounded-3xl p-8 md:p-10 hover:shadow-2xl transition-all"
                    >
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 rounded-2xl bg-linear-to-r from-orange-600 to-orange-500 flex items-center justify-center">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-orange-600 mb-2">
                            STEP {step.number}
                          </div>
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed mb-6">
                            {step.description}
                          </p>
                          <div className="grid grid-cols-2 gap-3">
                            {step.details.map((detail, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                <CheckCircle2 className="w-4 h-4 text-orange-600 flex-shrink-0" />
                                {detail}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Number badge */}
                  <div className="flex-shrink-0 hidden md:block">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.5, type: 'spring' }}
                      className="w-24 h-24 rounded-full bg-linear-to-br from-orange-400 to-red-400 flex items-center justify-center text-4xl font-bold text-white shadow-xl"
                    >
                      {step.number}
                    </motion.div>
                  </div>
                </div>

                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-1/2 top-full w-0.5 h-8 bg-linear-to-b from-orange-400 to-transparent transform -translate-x-1/2" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col md:flex-row items-center gap-4 glass-strong rounded-3xl p-8">
            <div className="text-left">
              <div className="text-xl font-bold text-gray-900 mb-2">
                Ready to get started?
              </div>
              <div className="text-gray-600">
                Let's discuss your project and create something amazing together.
              </div>
            </div>
            <a
              href="#contact"
              className="whitespace-nowrap px-8 py-4 rounded-full bg-linear-to-r from-orange-600 to-orange-500 text-white font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition-all hover:scale-105"
            >
              Start Your Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

