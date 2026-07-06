"use client";

import { motion } from "framer-motion";

const experience = [
  {
    company: "Novitech R&D Pvt. Ltd",
    role: "Data Analytics Intern",
    duration: "Feb 2025 – Apr 2025",
    points: [
      "Developed interactive Power BI dashboards to visualize KPIs and business metrics.",
      "Performed data cleaning, validation and transformation using MS Excel.",
      "Generated analytical reports to support business decision-making.",
    ],
  },
  {
    company: "Techvolt Software Pvt. Ltd",
    role: "UI/UX Design Intern",
    duration: "Jul 2024 – Aug 2024",
    points: [
      "Designed wireframes and interactive prototypes using Figma and Adobe XD.",
      "Conducted usability testing and improved interface designs.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen bg-zinc-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Experience
        </motion.h2>

        <div className="space-y-10">

          {experience.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="bg-zinc-900 rounded-2xl border border-cyan-500/30 p-8 hover:shadow-cyan-500/20 hover:shadow-xl transition"
            >

              <div className="flex flex-col md:flex-row justify-between">

                <div>
                  <h3 className="text-3xl font-bold">
                    {item.role}
                  </h3>

                  <p className="text-cyan-400 mt-2">
                    {item.company}
                  </p>
                </div>

                <span className="text-gray-400 mt-3 md:mt-0">
                  {item.duration}
                </span>

              </div>

              <ul className="mt-6 space-y-3 list-disc pl-6 text-gray-300">

                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}

              </ul>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}