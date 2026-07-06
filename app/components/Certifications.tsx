"use client";

import { motion } from "framer-motion";

const certifications = [
  "Data Analytics – Novitech R&D Pvt. Ltd",
  "UI/UX Design – Techvolt Software Pvt. Ltd",
  "Python Programming and Data Analytics",
];

export default function Certifications() {
  return (
    <section id="certifications" className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-14"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-zinc-900 border border-cyan-500/30 rounded-2xl p-6"
            >
              <h3 className="text-cyan-400 font-semibold">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}