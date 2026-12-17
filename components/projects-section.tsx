"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { SectionHeading } from "@/components/section-heading";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  repo: string;
  demo?: string;
  demoLabel?: string;
  visual: "skillpatch" | "jlearning" | "codeverse" | "student" | "sainath" | "trade";
};

const projects: Project[] = [
  {
    number: "01",
    title: "SkillPatch",
    category: "Job portal · Full stack",
    description:
      "A MERN-stack job portal where candidates can discover and apply for roles, while recruiters manage postings and applications.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    repo: "https://github.com/Jeelviradiya2006/SkillPatch",
    visual: "skillpatch",
  },
  {
    number: "02",
    title: "Jlearning AI",
    category: "AI learning platform · Web",
    description:
      "An interactive learning platform with AI-assisted tutoring, programming practice, an online compiler, language translation, courses, and personalized progress tracking.",
    technologies: ["React", "Vite", "JavaScript"],
    repo: "https://github.com/Jeelviradiya2006/Jlearning-ai",
    demo: "https://jlearning-ai.vercel.app",
    visual: "jlearning",
  },
  {
    number: "03",
    title: "CodeVerse",
    category: "Developer platform · Community fork",
    description:
      "A developer platform for documenting a learning journey, organizing coding tasks, and sharing reusable snippets with a community.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    repo: "https://github.com/Jeelviradiya2006/CodeVerse",
    demo: "https://codeverse.manavvalani.in/",
    demoLabel: "Original demo",
    visual: "codeverse",
  },
  {
    number: "04",
    title: "Student Management System",
    category: "Student tools · Desktop",
    description:
      "A Java application for managing student records, including creating, searching, updating, and removing information.",
    technologies: ["Java", "MySQL", "JDBC", "OOP"],
    repo: "https://github.com/Jeelviradiya2006/Student-managment-system",
    visual: "student",
  },
  {
    number: "05",
    title: "Sainath Investments",
    category: "Investment portal · Full stack",
    description:
      "A full-stack investment portal organized around client management, investment tracking, and portfolio insights.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    repo: "https://github.com/Jeelviradiya2006/Sainath-Investments",
    demo: "https://sainath-investments.vercel.app",
    visual: "sainath",
  },
  {
    number: "06",
    title: "Trade with JV",
    category: "Trading · Investment",
    description:
      "A stock trading and investment platform with market insights and portfolio management, as described in the project repository.",
    technologies: ["JavaScript"],
    repo: "https://github.com/Jeelviradiya2006/Trade-WIth-JV",
    demo: "https://trade-w-ith-jv.vercel.app",
    visual: "trade",
  },
];

function ProjectCover({ project }: { project: Project }) {
  return (
    <div className={`project-cover project-cover-${project.visual}`} aria-hidden="true">
      <div className="cover-orbit cover-orbit-one" />
      <div className="cover-orbit cover-orbit-two" />
      <span className="cover-index">PROJECT / {project.number}</span>
      <div className={`preview-window preview-window-${project.visual}`}>
        <div className="preview-topbar">
          <span className="preview-brand">{project.title.slice(0, 1)}</span>
          <span className="preview-product-name">{project.title}</span>
          <span className="preview-window-dots"><i /><i /><i /></span>
        </div>
        <ProjectPreview visual={project.visual} />
      </div>
      <span className="cover-caption">{project.category}</span>
      <span className="cover-corner-mark">↗</span>
    </div>
  );
}

function ProjectPreview({
  visual,
}: {
  visual: Project["visual"];
}) {
  switch (visual) {
    case "jlearning":
      return (
        <div className="preview-learning-dashboard">
          <aside>
            <span>JLEARNING / AI</span>
            <b>⌂ &nbsp; My learning</b>
            <b>⌘ &nbsp; AI tutor</b>
            <b>〈〉 &nbsp; Practice</b>
          </aside>
          <div className="preview-learning-content">
            <div className="preview-learning-greeting">
              <span><small>YOUR LEARNING SPACE</small><strong>Keep your curiosity in motion.</strong></span>
              <i>JV</i>
            </div>
            <div className="preview-learning-feature">
              <span><small>CONTINUE LEARNING</small><strong>Build something new.</strong><b>Explore a lesson ↗</b></span>
              <i>✳</i>
            </div>
            <div className="preview-learning-courses">
              <span>Pick up where you left off</span>
              <div><i>JS</i><b>Programming practice</b><i>AI</i><b>Ask your tutor</b></div>
            </div>
          </div>
        </div>
      );
    case "skillpatch":
      return (
        <div className="preview-job-board">
          <p>CAREER BOARD / DISCOVER</p>
          <h4>Find your next role.</h4>
          <div className="preview-search">Search roles, companies, or skills <span>⌕</span></div>
          <div className="preview-job-row">
            <span className="preview-job-mark">S</span>
            <span><strong>Frontend developer</strong><small>Product team · Remote</small></span>
            <b>View role ↗</b>
          </div>
          <div className="preview-job-row preview-job-row-secondary">
            <span className="preview-job-mark">N</span>
            <span><strong>Software engineer</strong><small>Platform team · Hybrid</small></span>
            <b>View role ↗</b>
          </div>
        </div>
      );
    case "codeverse":
      return (
        <div className="preview-code-workspace">
          <aside>
            <span>WORKSPACE</span>
            <b>◈ &nbsp; Learning path</b>
            <b>⌁ &nbsp; Coding tasks</b>
            <b>⌘ &nbsp; Snippets</b>
          </aside>
          <div className="preview-code-editor">
            <span>learning-journey.ts</span>
            <code><i>01</i> <b>const</b> journey = {"{"}</code>
            <code><i>02</i> &nbsp; learn: <em>"build"</em>,</code>
            <code><i>03</i> &nbsp; practice: <em>"repeat"</em>,</code>
            <code><i>04</i> {"}"};</code>
            <div className="preview-progress"><span /></div>
          </div>
        </div>
      );
    case "student":
      return (
        <div className="preview-student-table">
          <div className="preview-student-heading">
            <span><small>RECORDS / 2026</small><strong>Students</strong></span>
            <b>＋ Add student</b>
          </div>
          <div className="preview-table-row preview-table-labels">
            <span>STUDENT</span><span>PROGRAM</span><span>STATUS</span>
          </div>
          {["Student 01", "Student 02", "Student 03"].map((student, index) => (
            <div className="preview-table-row" key={student}>
              <span><i>{String(index + 1).padStart(2, "0")}</i>{student}</span>
              <span>Computer science</span>
              <span><b /> Active</span>
            </div>
          ))}
        </div>
      );
    case "sainath":
      return (
        <div className="preview-investment-dashboard">
          <div className="preview-dashboard-heading">
            <span><small>OVERVIEW / PORTFOLIO</small><strong>Investment summary</strong></span>
            <b>All accounts⌄</b>
          </div>
          <div className="preview-metric-row">
            <span><small>CLIENTS</small><b>Portfolio view</b></span>
            <span><small>INVESTMENTS</small><b>Account details</b></span>
            <span><small>ACTIVITY</small><b>Recent updates</b></span>
          </div>
          <div className="preview-chart">
            <span>Portfolio overview</span>
            <svg viewBox="0 0 440 62" preserveAspectRatio="none">
              <path d="M0 50 C35 42 39 48 72 35 S112 47 145 29 S188 37 220 23 S263 34 292 18 S337 27 365 13 S408 18 440 4" />
            </svg>
          </div>
        </div>
      );
    case "trade":
      return (
        <div className="preview-market-dashboard">
          <div className="preview-dashboard-heading">
            <span><small>MARKET / WATCHLIST</small><strong>Market overview</strong></span>
            <b><i /> Market view</b>
          </div>
          <div className="preview-market-layout">
            <div className="preview-market-chart">
              <div><span>Market movement</span><small>1D &nbsp; 1W &nbsp; 1M</small></div>
              <svg viewBox="0 0 360 70" preserveAspectRatio="none">
                <path d="M0 57 C23 51 24 61 48 42 S83 50 106 35 S136 43 159 24 S194 38 216 27 S246 31 270 18 S310 31 332 12 S348 21 360 7" />
              </svg>
            </div>
            <div className="preview-watchlist">
              <span>YOUR WATCHLIST</span>
              <b>Market index <i>↗</i></b>
              <b>Company shares <i>↗</i></b>
              <b>Portfolio <i>↗</i></b>
            </div>
          </div>
        </div>
      );
  }
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [2.4, -2.4]),
    { stiffness: 150, damping: 22 },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-2.4, 2.4]),
    { stiffness: 150, damping: 22 },
  );

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.article
      className={`project-card${index === 0 ? " project-card-featured" : ""}`}
      key={project.title}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index === 0 ? 0 : (index % 2) * 0.08 }}
      whileHover={{ y: -4 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <a
        className="project-cover-link"
        href={`${project.repo}#readme`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read about ${project.title} on GitHub`}
      >
        <ProjectCover project={project} />
      </a>
      <div className="project-card-content">
        <div className="project-title-line">
          <div>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          <a
            className="project-github-link"
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              {project.demoLabel ?? "Live demo"} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            GitHub repo <ArrowDownRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-block projects-section">
      <div className="page-width">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="Proof of work."
            description="A selection of projects from my portfolio and public repositories."
          />
          <div className="projects-heading-meta">
            <span className="projects-heading-count">
              {String(projects.length).padStart(2, "0")} projects <span aria-hidden="true">↘</span>
            </span>
            <a
              className="projects-all-link"
              href="https://github.com/Jeelviradiya2006?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              All repositories <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        <p className="projects-footnote">
          Interface previews are illustrative artwork. Live demos are linked where available;
          otherwise, project links open GitHub. CodeVerse is a community fork by Manav Valani;
          its demo belongs to the original project.
        </p>
      </div>
    </section>
  );
}
