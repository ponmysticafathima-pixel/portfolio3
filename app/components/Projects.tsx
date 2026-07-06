"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "IPL Cricket Analytics Dashboard",
    tech: "Power BI • Excel",
    description:
      "Developed an interactive IPL dashboard for match, team and player analysis with season-wise insights.",
  },
  {
    title: "Monthly Performance Report Dashboard",
    tech: "Power BI • Excel",
    description:
      "Designed KPI dashboards to monitor monthly revenue and business performance using dynamic filters.",
  },
  {
    title: "Sales Analysis Dashboard",
    tech: "Power BI",
    description:
      "Analyzed revenue trends, regional performance and identified top-performing products and customers.",
  },
  {
    title: "Pivot Table Analysis Dashboard",
    tech: "MS Excel",
    description:
      "Created interactive Pivot Table reports with KPIs, summaries and trend analysis for decision making.",
  },
  {
    title: "Complete Blood Check Using Mask R-CNN",
    tech: "Python • OpenCV • Deep Learning",
    description:
      "Built an automated blood cell detection system using Mask R-CNN to identify RBC, WBC and Platelets.",
  },
  {
    title: "Arduino Real-Time Path Finding System",
    tech: "Arduino • IoT",
    description:
      "Developed an obstacle detection and path-finding system using sensors for real-time navigation.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-zinc-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="rounded-2xl bg-zinc-900 border border-cyan-500/30 p-6 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-cyan-400">
                {project.title}
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                {project.tech}
              </p>

              <p className="text-gray-300 mt-5 leading-7">
                {project.description}
              </p>
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}