"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

const About = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* ABOUT SECTION */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left — Image with quote overlay */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-[480px] rounded-lg overflow-hidden border border-[#C9A84C]/30">
              <Image
                src="/pastor.avif"
                alt="Pastor speaking"
                fill
                className="object-cover"
              />
            </div>

            {/* Quote card overlay */}
            <div className="absolute bottom-6 left-6 right-12 bg-[#1B3A6B]/90 backdrop-blur-sm rounded-lg p-5">
              <p className="text-white/80 text-sm italic leading-relaxed">
                "To take the divine presence of God to the peoples of the world
                and demonstrate the character of the Spirit."
              </p>
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#C9A84C]" />
              <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase">
                Our Mandate
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-[#1B3A6B] leading-tight mb-6">
              Changing Lives{" "}
              <span className="text-[#C9A84C] italic">Forever</span>
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              We are committed to global evangelism and building lives on the
              Word. Our mission is to raise people who will demonstrate the
              power and love of God in their daily lives.
            </p>

            <button
              onClick={() => setModalOpen(true)}
              className="group flex items-center cursor-pointer gap-3 text-[#1B3A6B] font-semibold hover:text-[#C9A84C] transition-colors duration-200"
            >
              <span className="w-10 h-10 rounded-full border-2 border-[#C9A84C] flex items-center justify-center group-hover:bg-[#C9A84C] transition-colors duration-200">
                <span className="text-[#C9A84C] group-hover:text-white text-lg">→</span>
              </span>
              Read Our Story
            </button>
          </motion.div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="fixed inset-x-4 top-[10%] bottom-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[680px] bg-white rounded-2xl z-50 overflow-y-auto shadow-2xl"
            >
              {/* Modal Header Image */}
              <div className="relative w-full h-56">
                <Image
                  src="/pastor3.jpg"
                  alt="About"
                  fill
                  className="object-cover rounded-t-2xl"
                />
                <div className="absolute inset-0 bg-[#1B3A6B]/60 rounded-t-2xl" />
                <div className="absolute bottom-6 left-8">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-0.5 bg-[#C9A84C]" />
                    <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase">
                      Our Story
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-white">
                    Who We Are
                  </h3>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-8 space-y-5 text-gray-600 leading-relaxed">
                <p>
                  Christ Embassy is a global ministry founded by Pastor Chris
                  Oyakhilome, with a vision of taking God's divine presence to
                  the nations of the world and demonstrating the character of
                  the Holy Spirit.
                </p>
                <p>
                  Our church is driven by a passion to see men and women all
                  over the world come to the knowledge of the divine life made
                  available in Christ Jesus — transforming lives, families, and
                  communities.
                </p>
                <p>
                  Through worship, the Word, and fellowship, we build a
                  community of believers who carry God's presence into every
                  sphere of life — from homes to workplaces, cities to nations.
                </p>

                <div className="border-l-4 border-[#C9A84C] pl-5 py-1">
                  <p className="text-[#1B3A6B] font-semibold italic">
                    "We are not just a church — we are a movement."
                  </p>
                </div>

                <p>
                  At Christ Embassy, you'll find a place to belong, grow, and
                  fulfil your God-given purpose. Whether you're new to faith or
                  a seasoned believer, there's a place for you here.
                </p>

                <button
                  onClick={() => setModalOpen(false)}
                  className="mt-4 w-full py-3 bg-[#1B3A6B] hover:bg-[#C9A84C] text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default About;