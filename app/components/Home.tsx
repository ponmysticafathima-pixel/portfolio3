"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center justify-center"
    >
      <div className="text-center max-w-4xl px-6">

        <motion.h1
        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        transition={{duration:1}}
        className="text-6xl font-bold"
        >
          Pon Mystica Fathima
        </motion.h1>

        <motion.h2
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{delay:0.5}}
        className="text-cyan-400 text-2xl mt-6"
        >
          Aspiring Data Analyst
        </motion.h2>

        <motion.p
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{delay:1}}
        className="text-gray-400 mt-8 leading-8"
        >
          Aspiring Data Analyst skilled in Power BI, Excel, Python and SQL
          with hands-on experience in dashboards, data cleaning,
          visualization and business analytics.
        </motion.p>

        <div className="flex justify-center gap-5 mt-10">

          <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-full font-semibold">
            Download Resume
          </button>

          <button className="border border-cyan-500 px-8 py-3 rounded-full hover:bg-cyan-500">
            Contact Me
          </button>

        </div>

      </div>
    </section>
  );
}