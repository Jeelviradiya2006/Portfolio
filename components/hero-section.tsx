
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Terminal } from "lucide-react";
import Image from "next/image";

export function HeroBackground() {
  return (
    <div className="hero-background" aria-hidden="true">

      {/* Animated gradient background */}
      <div className="liquid-base" />

      {/* Main liquid shapes */}
      <motion.div
        className="liquid-blob blob-one"
        animate={{
          x: [0, 70, -40, 0],
          y: [0, -60, 40, 0],
          rotate: [0, 90, 180, 360],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="liquid-blob blob-two"
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 60, -50, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="liquid-blob blob-three"
        animate={{
          x: [0, 50, -60, 0],
          y: [0, -40, 60, 0],
          rotate: [0, -120, 120, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Light effects */}
      <div className="hero-light light-one" />
      <div className="hero-light light-two" />

      {/* Grid overlay */}
      <div className="hero-grid" />

      {/* Floating particles */}
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.span
          key={i}
          className="hero-particle"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.7, 0.15],
          }}
          transition={{
            duration: 3 + (i % 5),
            repeat: Infinity,
            delay: i * 0.15,
          }}
        />
      ))}

      {/* Noise texture */}
      <div className="hero-noise" />
    </div>
  );
}

export function HeroSection() {
  const currentYear = new Date().getFullYear();

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="hero-content page-width">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-overline"><span />Portfolio · {currentYear}</p>
          <p className="hero-role">
            Full Stack Developer <span> | </span> Creative Problem Solver
          </p>
          <h1>
            <span className="hero-greeting">Hi, I&apos;m</span>
            Jeel
            <span className="hero-surname">Viradiya<span className="hero-period">.</span></span>
          </h1>
          <p className="hero-intro">
            Building digital experiences where creativity meets technology.
            Turning complex ideas into simple, elegant, and powerful solutions.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore projects <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="button-quiet" href="#contact">
              Let&apos;s connect <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <a
            className="hero-social-link"
            href="https://github.com/Jeelviradiya2006"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} aria-hidden="true" />
            Find me on GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-orbit portrait-orbit-outer" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-inner" aria-hidden="true" />
          <div className="portrait-frame">
            <Image
              src="/profile.webp"
              alt="Portrait of Jeel Viradiya"
              fill
              priority
              sizes="(max-width: 760px) 76vw, 42vw"
              className="portrait-image"
            />
          </div>
          <div className="portrait-note">
            <span className="portrait-note-icon"><Terminal size={15} /></span>
            <span><strong>Curious by nature</strong><small>Learning through building</small></span>
          </div>
          <span className="portrait-index" aria-hidden="true">01 / 05</span>
        </motion.div>

        <div className="hero-bottomline">
          <span>Curiosity, craft &amp; a little bit of code</span>
          <a href="#about" aria-label="Scroll to About">
            Scroll to explore <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
