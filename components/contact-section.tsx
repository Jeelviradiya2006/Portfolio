"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Mail } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  return (
    <section id="contact" className="section-block contact-section">
      <div className="page-width">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div className="contact-decoration" aria-hidden="true">JV<span>.</span></div>
          <div className="contact-copy">
            <SectionHeading
              eyebrow="The next hello"
              title="Have something in mind?"
              description="I’m always glad to connect with people who care about building thoughtful things. Email me or find me on GitHub and LeetCode."
            />
            <div className="contact-actions">
              <a
                className="button-primary"
                href="mailto:jeelviradiya2005@gmail.com"
              >
                <Mail size={17} aria-hidden="true" />
                jeelviradiya2005@gmail.com
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="button-quiet"
                href="https://github.com/Jeelviradiya2006"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} aria-hidden="true" />
                GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                className="button-quiet"
                href="https://leetcode.com/u/Jeel9428/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode profile <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <span className="contact-note">Let&apos;s make something meaningful.</span>
        </motion.div>
      </div>
    </section>
  );
}
