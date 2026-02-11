"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center max-w-5xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
      >
        Braide Paul Kobina
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-4 text-2xl md:text-3xl text-gray-400"
      >
        Full-Stack Web Developer
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-6 max-w-2xl text-lg text-gray-300 leading-relaxed"
      >
        Crafting reliable, scalable web and mobile applications that solve real-world problems. 
        Passionate about clean architecture, user experience, and innovative solutions.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-10 flex gap-6"
      >
        <a
          href="https://github.com/pkbraide"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors"
          title="GitHub"
        >
          <Github size={24} />
        </a>
        <a
          href="https://linkedin.com/in/pkbraide"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors"
          title="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="https://instagram.com/pkbraide"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors"
          title="Instagram"
        >
          <Instagram size={24} />
        </a>
        <a
          href="mailto:braidepaulkobina@gmail.com"
          className="p-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors"
          title="Email"
        >
          <Mail size={24} />
        </a>
      </motion.div>
    </section>
  );
}
