"use client";

import { motion } from "framer-motion";
import {
  AppWindow,
  Database,
  LayoutTemplate,
  PanelsTopLeft,
  Server,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const services = [
  { title: "Full-stack development", description: "Connecting polished interfaces with practical server-side logic.", icon: AppWindow },
  { title: "Frontend development", description: "Building clear, responsive experiences with modern web tools.", icon: PanelsTopLeft },
  { title: "Backend development", description: "Creating the routes and application logic that power a product.", icon: Server },
  { title: "Responsive web design", description: "Designing layouts that feel considered on every screen.", icon: LayoutTemplate },
  { title: "Database integration", description: "Working with structured and document data for web applications.", icon: Database },
];

export function ServicesSection() {
  return (
    <section className="section-block services-section">
      <div className="page-width services-layout">
        <SectionHeading
          eyebrow="Ways I can help"
          title="From first sketch to working product."
          description="The kinds of development work I’m building my practice around."
        />
        <div className="services-list">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                className="service-row"
                key={service.title}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <span className="service-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-index" aria-hidden="true">0{index + 1}</span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
