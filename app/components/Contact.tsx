"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <section className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold mb-8"
      >
        Get In Touch
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="bg-neutral-900 border border-neutral-800 rounded-lg p-8 mb-8"
      >
        <p className="text-gray-300 mb-6 max-w-2xl">
          I'm always open to new opportunities and collaborations. Whether you have a project in mind, 
          want to discuss tech, or just want to say hello—feel free to reach out!
        </p>
        
        <a
          href="mailto:braidepaulkobina@gmail.com"
          className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
        >
          Send me an email
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex gap-6"
      >
        <a
          href="https://github.com/pkbraide"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-lg border border-neutral-800 hover:border-neutral-700 transition-colors group"
        >
          <Github size={20} className="group-hover:text-white" />
          <span className="text-gray-400 group-hover:text-white transition-colors">GitHub</span>
        </a>
        
        <a
          href="https://linkedin.com/in/pkbraide"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-lg border border-neutral-800 hover:border-neutral-700 transition-colors group"
        >
          <Linkedin size={20} className="group-hover:text-white" />
          <span className="text-gray-400 group-hover:text-white transition-colors">LinkedIn</span>
        </a>

        <a
          href="https://instagram.com/pkbraide"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-lg border border-neutral-800 hover:border-neutral-700 transition-colors group"
        >
          <Instagram size={20} className="group-hover:text-white" />
          <span className="text-gray-400 group-hover:text-white transition-colors">Instagram</span>
        </a>
      </motion.div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-20 pt-8 border-t border-neutral-800 text-center text-gray-500 text-sm"
      >
        <p>© 2025 Braide Paul Kobina. All rights reserved.</p>
      </motion.footer>
    </section>
  );
}
