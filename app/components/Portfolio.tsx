'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, TrendingUp } from 'lucide-react';

const projects = [
  {
    title: 'TechVision Solutions',
    category: 'Web Design & SEO',
    description: 'Complete website redesign and SEO overhaul resulting in 280% increase in organic traffic.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    stats: [
      { label: 'Traffic Increase', value: '280%' },
      { label: 'Conversion Rate', value: '4.2%' },
    ],
    tags: ['Web Design', 'SEO', 'Analytics'],
  },
  {
    title: 'Bloom Boutique',
    category: 'E-commerce & Ads',
    description: 'Custom e-commerce platform with integrated Google Ads campaign driving 5x ROI.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
    stats: [
      { label: 'Revenue Growth', value: '420%' },
      { label: 'Ad ROI', value: '5.3x' },
    ],
    tags: ['E-commerce', 'Google Ads', 'Automation'],
  },
  {
    title: 'Summit Consulting',
    category: 'Automation & Integration',
    description: 'Process automation saving 30+ hours per week with seamless CRM integration.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
    stats: [
      { label: 'Time Saved', value: '30hrs/week' },
      { label: 'Efficiency Gain', value: '65%' },
    ],
    tags: ['Automation', 'Integration', 'CRM'],
  },
  {
    title: 'Elevate Fitness',
    category: 'Full Digital Transformation',
    description: 'End-to-end digital solution including website, booking system, and Facebook Ads.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    stats: [
      { label: 'New Members', value: '340%' },
      { label: 'Booking Rate', value: '89%' },
    ],
    tags: ['Web Design', 'Automation', 'Facebook Ads'],
  },
];

export default function Portfolio() {
  return (
    <section className="py-32 px-6 relative bg-white">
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
            Our Work
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            Success Stories
            <br />
            <span className="gradient-text">That Inspire</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real projects, real results. See how we've helped businesses like yours achieve exceptional growth.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group glass-strong rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Project image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-6 h-6 text-orange-600" />
                </div>
              </div>

              {/* Project content */}
              <div className="p-8">
                <div className="text-sm font-semibold text-orange-600 mb-2">
                  {project.category}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {project.stats.map((stat, idx) => (
                    <div key={idx} className="glass rounded-xl p-4 text-center">
                      <div className="flex items-center justify-center gap-1 text-2xl font-bold gradient-text mb-1">
                        <TrendingUp className="w-5 h-5 text-orange-600" />
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View case study link */}
                <button className="text-orange-600 font-medium hover:text-orange-700 transition-colors group/btn flex items-center gap-2">
                  View Case Study
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass-strong text-gray-900 font-semibold hover:bg-white transition-all hover:shadow-lg"
          >
            Start Your Success Story
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

