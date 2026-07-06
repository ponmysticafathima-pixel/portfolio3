"use client";

import { motion } from "framer-motion";

export default function About() {
  return (

<section
id="about"
className="bg-zinc-950 text-white py-28 px-10"
>

<div className="max-w-6xl mx-auto">

<motion.h2

initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}

className="text-5xl font-bold text-center"
>

About Me

</motion.h2>

<p className="text-gray-400 mt-10 text-lg leading-9 text-center">

I am Pon Mystica Fathima, an Electronics and Communication Engineering
student passionate about Data Analytics. I enjoy transforming raw
data into meaningful insights using Power BI, Excel, Python and SQL.
I have internship experience in Data Analytics and UI/UX Design and
love building interactive dashboards.

</p>

</div>

</section>

  );
}