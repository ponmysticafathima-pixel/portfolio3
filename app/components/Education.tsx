"use client";

import { motion } from "framer-motion";

const education = [
  {
    year: "2022 – 2026",
    title: "B.E. Electronics and Communication Engineering",
    institute: "Arunachala College of Engineering for Women",
    extra: "Anna University • CGPA: 8.03",
  },
  {
    year: "2021 – 2022",
    title: "Higher Secondary Certificate (HSC)",
    institute: "Fatima Girls Higher Secondary School, Vallioor",
    extra: "72%",
  },
  {
    year: "2019 – 2020",
    title: "Secondary School Leaving Certificate (SSLC)",
    institute: "Fatima Girls Higher Secondary School, Vallioor",
    extra: "67.2%",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Education
        </motion.h2>

        <div className="space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-zinc-900 border border-cyan-500/30 rounded-2xl p-8 hover:scale-[1.02] transition-all"
            >
              <h3 className="text-cyan-400 text-xl font-semibold">
                {item.year}
              </h3>

              <h2 className="text-2xl font-bold mt-2">
                {item.title}
              </h2>

              <p className="text-gray-300 mt-2">
                {item.institute}
              </p>

              <p className="text-gray-400 mt-2">
                {item.extra}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}