"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Sunday Service",
    times: "08:00 AM & 10:30 AM",
    location: "Main Sanctuary / Online",
    cta: "Get Directions",
    href: "https://maps.google.com",
  },
  {
    title: "Mid-Week",
    times: "06:00 PM (Wednesdays)",
    location: "All Centers",
    cta: "Join Stream",
    href: "#",
  },
  {
    title: "Prayer Hour",
    times: "05:00 AM Daily",
    location: "PCDL Platform",
    cta: "Learn More",
    href: "#",
  },
];

const Services = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-0.5 bg-[#C9A84C]" />
              <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase">
                Fellowship
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-[#1B3A6B] leading-tight">
              Weekly <br />
              <span className="text-[#C9A84C] italic">Services</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-500 max-w-xs mt-6 md:mt-0 leading-relaxed text-sm"
          >
            Join us in person or online for any of our weekly services designed
            to uplift your spirit and empower your faith.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group border border-gray-100 rounded-xl p-7 hover:border-[#C9A84C]/40 hover:shadow-lg transition-all duration-300"
            >
              {/* Gold top accent */}
              <div className="w-8 h-0.5 bg-[#C9A84C] mb-5" />

              <h3 className="text-xl font-black text-[#1B3A6B] mb-5">
                {service.title}
              </h3>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock size={14} className="text-[#C9A84C]" />
                  <span>{service.times}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin size={14} className="text-[#C9A84C]" />
                  <span>{service.location}</span>
                </div>
              </div>

              <a
                href={service.href}
                className="flex items-center gap-2 text-[#1B3A6B] text-sm font-semibold group-hover:text-[#C9A84C] transition-colors duration-200"
              >
                {service.cta}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;