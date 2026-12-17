"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, Heart, Lightbulb, UserRound } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";

const cards = [
  {
    number: "01",
    title: "The person",
    subtitle: "A student of computer science",
    detail:
      "I’m Jeel, a Computer Science Engineering student building a strong foundation in software development and problem solving.",
    icon: UserRound,
    tone: "moss",
  },
  {
    number: "02",
    title: "The practice",
    subtitle: "From interface to database",
    detail:
      "I enjoy working across the stack—from shaping a clear, responsive interface to connecting it with practical backend and data solutions.",
    icon: Heart,
    tone: "plum",
  },
  {
    number: "03",
    title: "The curiosity",
    subtitle: "How the pieces fit together",
    detail:
      "My interests sit at the intersection of full-stack development, thoughtful UI/UX, and the engineering choices that make products dependable.",
    icon: Lightbulb,
    tone: "amber",
  },
  {
    number: "04",
    title: "The direction",
    subtitle: "Keep learning. Keep making.",
    detail:
      "I’m focused on deepening my React and Java skills, learning system design, and growing into an engineer who makes useful things with care.",
    icon: Compass,
    tone: "blue",
  },
];

export function AboutSection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <section id="about" className="section-block about-section">
      <div className="page-width">
        <div className="about-intro">
          <SectionHeading
            eyebrow="A little about me"
            title="Good work starts with good questions."
            description="A bit of context behind the code, the curiosity, and what I’m working toward."
          />
          <p className="about-side-note">
            <span>Tap or click</span>
            Open a card to get to know me a little better.
          </p>
        </div>

        <div className="about-card-grid">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const isOpen = activeCard === card.number;

            return (
              <motion.button
                key={card.number}
                type="button"
                className={`about-card about-card-${card.tone}${isOpen ? " is-open" : ""}`}
                onClick={() => setActiveCard(isOpen ? null : card.number)}
                aria-expanded={isOpen}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
              >
                <span className="about-card-top">
                  <span>{card.number} / 04</span>
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="about-card-title">{card.title}</span>
                <span className="about-card-subtitle">{card.subtitle}</span>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.span
                      className="about-card-detail"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24 }}
                    >
                      {card.detail}
                    </motion.span>
                  )}
                </AnimatePresence>
                <span className="about-card-action" aria-hidden="true">
                  {isOpen ? "A little more about me" : "Read my note"} <ArrowUpRight size={15} />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
