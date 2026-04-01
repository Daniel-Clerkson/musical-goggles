"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Banner from "@/public/hero.jpg"

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0a1628]/70" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32">
        {/* Gold line accent */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 bg-[#C9A84C] mb-6"
        />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none tracking-tight mb-6"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Experience <br />
          <span className="text-[#C9A84C]">The Divine</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/70 text-base md:text-lg max-w-md mb-10 leading-relaxed"
        >
          Join a global community dedicated to spreading the message of hope and
          the miraculous power of God.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="/join"
            className="px-8 py-3 bg-[#C9A84C] hover:bg-[#b8943d] text-white font-semibold rounded-md transition-colors duration-200"
          >
            Join Us
          </Link>
          <Link
            href="/watch-live"
            className="px-8 py-3 border border-white/40 hover:border-white text-white font-semibold rounded-md transition-colors duration-200"
          >
            Watch Live
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
