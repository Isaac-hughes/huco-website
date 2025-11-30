"use client";

import { motion } from "framer-motion";
import { Users, Target, Headphones } from "lucide-react";

export default function About() {
  const benefits = [
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Seasoned professionals with decades of combined experience in design, development, and digital marketing.",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description:
        "Every project is measured by impact. We focus on metrics that matter to your bottom line.",
    },
    {
      icon: Headphones,
      title: "Full Support",
      description:
        "We're with you every step of the way, from initial concept to ongoing optimization and growth.",
    },
  ];

  return (
    <section
      id="about"
      className="py-32 px-6 relative overflow-hidden bg-linear-to-b from-white via-orange-50/30 to-white"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4 px-4 py-2 rounded-full glass text-sm font-medium text-gray-700">
              Why Choose HUCO
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-gray-900">
              Your Partner in
              <br />
              <span className="gradient-text">Digital Excellence</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We don&apos;t just build websites – we create digital experiences
              that drive real business growth. With cutting-edge technology and
              strategic thinking, we transform your vision into reality.
            </p>

            <div className="space-y-6">
              {benefits.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex gap-4"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-full bg-linear-to-r from-orange-600 to-orange-500 flex items-center justify-center text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right side - Feature cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "Premium", label: "Quality" },
                { value: "Fast", label: "Delivery" },
                { value: "Scalable", label: "Solutions" },
                { value: "Proven", label: "Methods" },
              ].map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-strong rounded-2xl p-8 text-center hover:shadow-xl transition-all"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {card.value}
                  </div>
                  <div className="text-gray-600 text-sm">{card.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Decorative element */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-linear-to-r from-orange-400 to-red-400 rounded-full filter blur-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
