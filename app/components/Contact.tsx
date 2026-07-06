"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-14"
        >
          Contact
        </motion.h2>

        <div className="space-y-6 text-lg">

          <p className="flex justify-center gap-3 items-center">
            <FaEnvelope className="text-cyan-400"/>
            ponmysticafathima@gmail.com
          </p>

          <p className="flex justify-center gap-3 items-center">
            <FaPhone className="text-cyan-400"/>
            +91 9345236729
          </p>

          <div className="flex justify-center gap-8 text-3xl mt-8">

            <a
              href="https://github.com/ponmysticafathima-pixel"
              target="_blank"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/pon-mystica-fathima-s-5849b7259"
              target="_blank"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}