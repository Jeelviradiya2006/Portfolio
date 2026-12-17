"use client";

import { motion } from "framer-motion";
import { BookOpen, Braces, GraduationCap, MoveUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const milestones = [
  {
    label: "The foundation",
    title: "Computer Science Engineering",
    description:
      "Studying the fundamentals of computing and building a base in programming, problem solving, and software development.",
    icon: GraduationCap,
  },
  {
    label: "The exploration",
    title: "Finding my way across the stack",
    description:
      "Learning Java, React, Node.js, Express, databases, and the tools that help bring a web application together.",
    icon: Braces,
  },
  {
    label: "The practice",
    title: "Learning by building",
    description:
      "Taking ideas into projects—from job and investment portals to student tools—and getting hands-on with real implementation decisions.",
    icon: BookOpen,
  },
  {
    label: "The next chapter",
    title: "Growing into the details",
    description:
      "Continuing with advanced React, DSA in Java, and system design while aiming to write clearer, more reliable software.",
    icon: MoveUpRight,
  },
];

export function JourneySection() {
  return (
    <section id="journey" className="section-block journey-section">
      <div className="page-width journey-layout">
        <div className="journey-heading">
          <SectionHeading
            eyebrow="The journey so far"
            title="Progress over shortcuts."
            description="No made-up milestones—just the chapters shaping my path as a developer."
          />
          <span className="journey-aside">Still in the making <span aria-hidden="true">↗</span></span>
        </div>

        <div className="journey-list">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="journey-item"
                key={item.label}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="journey-marker" aria-hidden="true"><Icon size={17} /></span>
                <div className="journey-item-copy">
                  <p>{item.label}</p>
                  <h3>{item.title}</h3>
                  <span>{item.description}</span>
                </div>
                <span className="journey-number" aria-hidden="true">0{index + 1}</span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
