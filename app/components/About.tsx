"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold mb-6"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-gray-300 leading-relaxed max-w-3xl"
      >
        I’m a full-stack web developer who enjoys building scalable, efficient,
        and user-focused applications. I work across both web and mobile
        platforms, turning ideas into real products using modern technologies.
        <br /><br />
        I’m especially interested in systems that solve real-world problems,
        improve user experience, and scale well as they grow. Whether it’s a
        ride-sharing platform, productivity tool, or enterprise-style system,
        I focus on clean architecture and thoughtful design.
      </motion.p>
    </section>
  );
}
