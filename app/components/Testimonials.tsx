'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    content: 'HUCO Studio transformed our online presence completely. Our conversion rate increased by 340% in just 3 months. Their attention to detail and strategic approach is unmatched.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Founder, GrowthLabs',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    content: 'The automation solutions they implemented saved us 25 hours per week. The ROI was immediate and the team was incredible to work with throughout the entire process.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director, Bloom Co',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    content: 'Our Google Ads campaigns are now performing 5x better than before. HUCO\'s data-driven approach and constant optimization have been game-changing for our business.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Owner, Summit Retail',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    content: 'From website design to SEO, every service exceeded expectations. We rank #1 for all our key terms and our site looks absolutely stunning. Worth every penny.',
    rating: 5,
  },
  {
    name: 'Jennifer Adams',
    role: 'VP Operations, Nexus Corp',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    content: 'Professional, responsive, and results-driven. HUCO Studio doesn\'t just deliver projects - they deliver business growth. Our revenue has doubled since partnering with them.',
    rating: 5,
  },
  {
    name: 'Robert Martinez',
    role: 'Founder, Elevate Fitness',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
    content: 'Best decision we made for our business. The website they built is fast, beautiful, and converts like crazy. Customer support is exceptional - always there when we need them.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 relative bg-gradient-to-b from-white via-orange-50/20 to-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-orange-400 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-red-400 rounded-full filter blur-3xl" />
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
            Client Success Stories
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            Loved by Businesses
            <br />
            <span className="gradient-text">Worldwide</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear what our clients have to say about their experience.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-strong rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-16 h-16 text-orange-600" />
              </div>

              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-orange-500 fill-orange-500" />
                ))}
              </div>

              {/* Testimonial content */}
              <p className="text-gray-700 mb-6 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              {/* Author info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-orange-400 to-red-400">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-2 glass-strong rounded-full px-8 py-4">
            <Star className="w-6 h-6 text-orange-500 fill-orange-500" />
            <span className="text-2xl font-bold text-gray-900">4.9/5</span>
            <span className="text-gray-600">Average rating from 127+ reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

