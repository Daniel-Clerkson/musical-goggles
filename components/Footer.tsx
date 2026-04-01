"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";
import Logo from "@/public/logo.svg";

// ─── SCRIPTURE BANNER ─────────────────────────────────────
export const ScriptureBanner = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Gold divider */}
        <div className="w-0.5 h-12 bg-[#C9A84C] mx-auto mb-10" />

        <blockquote className="text-2xl md:text-4xl font-black text-[#1B3A6B] italic leading-snug mb-6">
          "Being confident of this very thing, that he which hath begun a{" "}
          <span className="text-[#C9A84C]">good work</span> in you will perform
          it until the day of Jesus Christ."
        </blockquote>

        <p className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase">
          Philippians 1:6
        </p>
      </motion.div>
    </section>
  );
};

// ─── FOOTER ───────────────────────────────────────────────
export const Footer = () => {
  const links = [
    { name: "KingsChat", "link": "https://kingsch.at" },
    { name: "Loveworld News", "link": "https://loveworldnews.org"},
    { name: "Healing School", "link": "https://enterthehealingschool.org/home" },
    { name: "Foundation School", "link": "https://lwfoundationschool.org/" },
  ];
  return (
    <footer className="bg-[#1B3A6B] text-white px-6 md:px-12 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Image
              src={Logo}
              alt="Christ Embassy"
              width={48}
              height={48}
              className="mb-4"
            />
            <p className="text-white font-black text-xl leading-tight mb-3">
              Christ <br /> Embassy
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Taking the divine presence of God to the peoples of the world and
              demonstrating the character of the Spirit.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: FaFacebook, href: "#" },
                { icon: FaInstagram, href: "#" },
                { icon: FaYoutube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-8 h-8 rounded-full border border-white/20 hover:border-[#C9A84C] flex items-center justify-center hover:text-[#C9A84C] transition-colors duration-200"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">
              Navigate
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              {[
                "Privacy Policy",
                "Terms of Service",
                "Global Giving",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-[#C9A84C] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Network */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">
              Network
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              {links.map((item) => (
                <li key={item.name}>
                  <Link
                    href="#"
                    className="hover:text-[#C9A84C] transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* HQ */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">
              Headquarters
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              Christ Embassy International <br />
              Plot 312, Amore City Street <br />
              Oregun, Lagos, Nigeria
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/30 text-xs">
          <p>
            © {new Date().getFullYear()} Christ Embassy. All Rights Reserved.
          </p>
          <p>
            Designed & Built by <span className="text-[#C9A84C]">Daniel</span>{" "}
            Clerkson
          </p>
          <p>Built with love for the Kingdom 🕊️</p>
        </div>
      </div>
    </footer>
  );
};
