"use client";

import { motion } from "framer-motion";

const achievements = [
  "Completed multiple internships in Data Analytics and UI/UX Design.",
  "Built interactive dashboards using Power BI.",
  "Developed a deep learning based medical image analysis project.",
];

export default function Achievements() {
  return (
    <section id="achievements" className="bg-zinc-950 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-14"
        >
          Achievements
        </motion.h2>

        <div className="space-y-6">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 10 }}
              className="bg-zinc-900 border-l-4 border-cyan-400 rounded-xl p-6"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}