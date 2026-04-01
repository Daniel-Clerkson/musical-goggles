"use client";

import { motion } from "framer-motion";
import { Users, User, Heart, GraduationCap, Smile } from "lucide-react";

const groups = [
  { title: "Men", subtitle: "Brotherhood", icon: Users },
  { title: "Women", subtitle: "Virtuous", icon: User },
  { title: "Singles", subtitle: "Purpose", icon: Heart },
  { title: "Teens", subtitle: "NextGen", icon: GraduationCap },
  { title: "Children", subtitle: "Heritage", icon: Smile },
];

const Groups = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#1B3A6B]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase mb-3 block">
            Community
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-white leading-tight mb-4">
            Small <span className="text-[#C9A84C] italic">Groups</span>
          </h2>
          <p className="text-white/60 max-w-md mx-auto text-sm leading-relaxed italic">
            Finding your place in the family of God begins with a community that
            cares for your growth.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {groups.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-[#1B3A6B] border border-white/10 hover:border-[#C9A84C]/50 rounded-xl p-6 flex flex-col items-center gap-4 cursor-pointer transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-white/10 group-hover:bg-[#C9A84C]/20 flex items-center justify-center transition-colors duration-300">
                  <Icon size={24} className="text-[#C9A84C]" />
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-base">{group.title}</p>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-1">
                    {group.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Groups;