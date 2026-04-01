"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/public/logo.svg";

const links = [
  { name: "About", address: "/#about" },
  { name: "Services", address: "/#services" },
  { name: "Groups", address: "/#groups" },
  { name: "Resources", address: "/#resources" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#1B3A6B] shadow-lg" : "bg-transparent"
      }`}
    >
      {" "}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <Image
            alt="Christ Embassy Logo"
            src={Logo}
            width={200}
            height={200}
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.address}
              className="text-white/80 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="https://pastorchrislive.org/v2/"
            className="px-5 py-2 bg-[#C9A84C] hover:bg-[#b8943d] text-white text-sm font-semibold rounded-md transition-colors duration-200"
          >
            Watch Live
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white origin-center transition-all"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white origin-center transition-all"
          />
        </button>
      </div>
      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#0a1628] border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-5">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.address}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/80 hover:text-white text-base font-medium tracking-wide transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/watch-live"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center px-5 py-3 bg-[#C9A84C] hover:bg-[#b8943d] text-white font-semibold rounded-md transition-colors"
              >
                Watch Live
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
