"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "C", "C++", "SQL"],
  },
  {
    title: "Data Analytics",
    skills: [
      "Power BI",
      "MS Excel",
      "Pivot Tables",
      "Data Visualization",
      "Data Cleaning",
    ],
  },
  {
    title: "Tools",
    skills: ["GitHub", "VS Code", "Figma", "Adobe XD"],
  },
  {
    title: "Technologies",
    skills: ["OpenCV", "Deep Learning", "Arduino", "IoT"],
  },
  {
    title: "Domains",
    skills: [
      "Data Analytics",
      "Business Intelligence",
      "UI/UX Design",
      "Embedded Systems",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Technical Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-zinc-900 border border-cyan-500/30 rounded-2xl p-6 hover:scale-105 transition-all"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-cyan-500/10 border border-cyan-500 text-cyan-300 px-4 py-2 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}