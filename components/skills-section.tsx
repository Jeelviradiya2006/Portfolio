"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Database,
  Figma,
  Layers3,
  PanelsTopLeft,
  Terminal,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const skillGroups = [
  {
    name: "Frontend",
    detail: "Building the experience",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    icon: PanelsTopLeft,
    tone: "moss",
  },
  {
    name: "Backend",
    detail: "Powering the product",
    skills: ["Node.js", "Express.js"],
    icon: Braces,
    tone: "plum",
  },
  {
    name: "Database",
    detail: "Working with data",
    skills: ["MongoDB", "MySQL"],
    icon: Database,
    tone: "blue",
  },
  {
    name: "Programming",
    detail: "Thinking in systems",
    skills: ["Java"],
    icon: Terminal,
    tone: "amber",
  },
  {
    name: "Tools & cloud",
    detail: "Building and shipping",
    skills: ["Git", "GitHub", "AWS"],
    icon: Layers3,
    tone: "moss",
  },
  {
    name: "Design",
    detail: "Making it feel right",
    skills: ["UI/UX Design"],
    icon: Figma,
    tone: "plum",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="section-block skills-section">
      <div className="page-width">
        <SectionHeading
          eyebrow="Tools of the trade"
          title="A growing toolkit."
          description="Technologies I’m learning and using to bring ideas to life."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                className={`skill-card skill-card-${group.tone}`}
                key={group.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.055 }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                  <span className="skill-arrow" aria-hidden="true">↗</span>
                </div>
                <h3>{group.name}</h3>
                <p>{group.detail}</p>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
