"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Mobile",
    skills: ["React Native"],
  },
  {
    title: "Backend",
    skills: ["Spring Boot", "Microservices", "REST APIs"],
  },
  {
    title: "Languages",
    skills: ["Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Tools & Concepts",
    skills: ["Git", "GitHub", "HCI", "Fitts’ Law"],
  },
];

export default function Skills() {
  return (
    <section className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold mb-10"
      >
        Skills & Tech Stack
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-neutral-900 border border-neutral-800 rounded-xl p-6"
          >
            <h3 className="text-xl font-medium mb-4">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm rounded-full bg-neutral-800 text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
