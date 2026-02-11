"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Piqqr",
    description: "Ride-sharing app that lets you be both a driver and rider on the same platform. Built with modern microservices architecture.",
    tech: ["React Native", "Spring Boot", "Microservices"],
    status: "Coming Soon",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    name: "Sunday School Attendance App",
    description: "Digital attendance tracking system for Sunday school, replacing traditional paper-based methods.",
    tech: ["React JS"],
    status: "Live",
    github: "https://linkedin.com/in/pkbraide",
    live: "https://linkedin.com/in/pkbraide",
  },
  {
    id: 3,
    name: "Student Task Planner",
    description: "Helps high school and college students organize and plan their activities seamlessly.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Live",
    github: "https://linkedin.com/in/pkbraide",
    live: "https://linkedin.com/in/pkbraide",
  },
  {
    id: 4,
    name: "CS3 Login System",
    description: "Secure login system for student portals with intuitive authentication.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Live",
    github: "#",
    live: "#",
  },
  {
    id: 5,
    name: "Human Preference System",
    description: "HCI-based system that learns and adapts to user preferences using Fitts' Law principles.",
    tech: ["Python", "Tkinter"],
    status: "Live",
    github: "#",
    live: "#",
  },
  {
    id: 6,
    name: "Smart Construction Site App",
    description: "Helps construction workers complete tasks on time and reduces accident rates.",
    tech: ["React Native", "Spring Boot"],
    status: "Live",
    github: "#",
    live: "#",
  },
  {
    id: 7,
    name: "Lyft Clone",
    description: "Full-featured ride-sharing application mimicking Lyft's core functionality.",
    tech: ["React Native", "Spring Boot"],
    status: "Live",
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold mb-10"
      >
        Featured Projects
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-neutral-700 transition-colors flex flex-col"
          >
            <h3 className="text-xl font-semibold mb-3">{project.name}</h3>
            
            <p className="text-gray-300 text-sm mb-4 flex-grow">
              {project.description}
            </p>

            <div className="mb-4">
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs rounded bg-neutral-800 text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-400">
                  {project.status}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded bg-neutral-800 hover:bg-neutral-700 transition-colors text-sm"
              >
                <Github size={16} />
                Code
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded bg-neutral-800 hover:bg-neutral-700 transition-colors text-sm"
              >
                <ExternalLink size={16} />
                Live
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
