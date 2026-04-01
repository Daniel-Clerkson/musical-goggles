"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, Play, ArrowRight } from "lucide-react";

// ─── RESOURCES ───────────────────────────────────────────
export const Resources = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Rhapsody Card — light */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative rounded-2xl overflow-hidden h-80"
        >
          <Image
            src="/rhapsody.jpg"
            alt="Rhapsody of Realities"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <div className="w-8 h-8 rounded-md bg-[#C9A84C] flex items-center justify-center mb-4">
              <BookOpen size={16} className="text-white" />
            </div>
            <span className="text-white/50 text-xs tracking-widest uppercase mb-1">
              Daily Devotion
            </span>
            <h3 className="text-2xl font-black text-white mb-2">
              Rhapsody of Realities
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Download your daily dose of the Word and transform your world with
              fresh spiritual insights every single morning.
            </p>
            <a
              href="https://rhapsodyofrealities.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#C9A84C] text-sm font-semibold hover:gap-3 transition-all duration-200"
            >
              <ArrowRight size={14} />
              Explore Now
            </a>
          </div>
        </motion.div>

        {/* PCDL Card — navy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="group relative rounded-2xl overflow-hidden h-80 bg-[#1B3A6B]"
        >
          <Image
            src="/pcdl.png"
            alt="Digital Resource Center"
            fill
            className="object-cover opacity-30 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <div className="w-8 h-8 rounded-md bg-[#C9A84C] flex items-center justify-center mb-4">
              <Play size={16} className="text-white" />
            </div>
            <span className="text-white/50 text-xs tracking-widest uppercase mb-1">
              Digital Library
            </span>
            <h3 className="text-2xl font-black text-white mb-2">
              Digital Resource Center
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Access thousands of life-changing audio and video messages from
              any device, anywhere in the world.
            </p>
            <a
              href="https://pcdl.co"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#C9A84C] text-sm font-semibold hover:gap-3 transition-all duration-200"
            >
              <ArrowRight size={14} />
              Explore PCDL
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// ─── CONNECT FORM ─────────────────────────────────────────
export const Connect = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase mb-3 block">
            Connection
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-[#1B3A6B] leading-tight mb-6">
            Connect <br />
            With <span className="text-[#C9A84C] italic">Us</span>
          </h2>
          <p className="text-gray-500 leading-relaxed mb-6 max-w-sm">
            We're here to pray with you and help you on your faith journey. Reach out today.
          </p>
          <div className="w-10 h-0.5 bg-[#C9A84C]" />
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">
              Your Message
            </label>
            <textarea
              rows={4}
              placeholder="How can we help you today?"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
            />
          </div>

          <button className="w-full py-3 bg-[#1B3A6B] hover:bg-[#C9A84C] text-white font-semibold rounded-lg transition-colors duration-300">
            Send Message
          </button>
        </motion.div>

      </div>
    </section>
  );
};