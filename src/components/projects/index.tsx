import { useState } from "react";
import { motion } from "framer-motion";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  scope: string;
  tech: string[];
  lang: string;
  nodes: [string, string, string];
}

const projects: ProjectItem[] = [
  {
    id: "SYS-01",
    title: "Warehouse Management System",
    description:
      "Comprehensive warehouse management with inventory tracking, order management, and real-time stock monitoring. Automated reorder points with detailed reporting.",
    scope: "Inventory tracking · Automated reorder thresholds · Stock reporting",
    tech: ["Laravel", "React", "MySQL", "REST APIs"],
    lang: "PHP",
    nodes: ["React UI", "Laravel API", "MySQL DB"],
  },
  {
    id: "SYS-02",
    title: "Enterprise Admin Dashboard",
    description:
      "Optimized web admin with Next.js SSR, Tailwind CSS styling, and Redux state management for modern, responsive enterprise interfaces.",
    scope: "Server-side rendering · Centralized Redux state · Responsive ops UI",
    tech: ["Next.js", "Tailwind CSS", "Redux", "TypeScript"],
    lang: "TypeScript",
    nodes: ["Next.js SSR", "Redux Store", "REST / RPC"],
  },
  {
    id: "SYS-03",
    title: "Microservices API Platform",
    description:
      "High-performance API layer via Go and C# microservices. RabbitMQ message queues and gRPC inter-service communication cut response times by 60%.",
    scope: "60% faster response times · gRPC contracts · Async RabbitMQ queues",
    tech: ["Go", "C#", "RabbitMQ", "gRPC", "Docker"],
    lang: "Go",
    nodes: ["Go / gRPC", "RabbitMQ", "C# Worker"],
  },
  {
    id: "SYS-04",
    title: "Mobile & Desktop Suite",
    description:
      "Cross-platform Android apps in Java with real-time Firebase location tracking. Desktop utilities with Python, optimized for UX and performance.",
    scope: "Real-time GPS sync · Native Android client · Python desktop tools",
    tech: ["Java", "Android", "Firebase", "Python"],
    lang: "Java",
    nodes: ["Android App", "Firebase RT", "Python CLI"],
  },
  {
    id: "SYS-05",
    title: "IoT & Embedded Systems",
    description:
      "Arduino-based IoT solutions with sensor integration, real-time data collection, and monitoring dashboards for industrial use cases.",
    scope: "Sensor acquisition · Embedded C++ firmware · Live telemetry UI",
    tech: ["Arduino", "C++", "IoT", "Embedded Systems"],
    lang: "C++",
    nodes: ["Sensors", "Arduino MCU", "Monitor UI"],
  },
  {
    id: "SYS-06",
    title: "Web Crawling & Data Pipeline",
    description:
      "Advanced web scrapers for structured data extraction, with scheduling, error handling, and automated ETL pipelines using Scrapy and Pandas.",
    scope: "Scheduled extraction · Fault-tolerant retries · Pandas ETL output",
    tech: ["Python", "Scrapy", "Pandas", "Automation"],
    lang: "Python",
    nodes: ["Scrapy", "Pandas ETL", "Structured DB"],
  },
];

const ProjectCallout = ({
  nodes,
  hovered,
}: {
  nodes: [string, string, string];
  hovered: boolean;
}) => (
  <div className="border border-[var(--border)] bg-[var(--bg-base)] p-3 rounded-[2px] mb-5">
    <svg
      width="100%"
      viewBox="0 0 320 48"
      className="block w-full h-auto"
      aria-hidden="true"
    >
      <motion.line
        x1="92" y1="24" x2="114" y2="24"
        stroke="var(--accent)"
        strokeWidth="1.25"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <motion.line
        x1="206" y1="24" x2="228" y2="24"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
      />

      {hovered && (
        <motion.circle
          r="3"
          fill="var(--accent)"
          initial={{ cx: 92, cy: 24, opacity: 0 }}
          animate={{ cx: [92, 114, 206, 228], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <rect x="2" y="8" width="90" height="32" rx="2" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="47" y="28" fontSize="10" fontFamily="'JetBrains Mono Variable', monospace" fill="var(--text-primary)" textAnchor="middle">
        {nodes[0]}
      </text>

      <rect x="114" y="8" width="92" height="32" rx="2" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.25" />
      <text x="160" y="28" fontSize="10" fontFamily="'JetBrains Mono Variable', monospace" fill="var(--accent)" textAnchor="middle">
        {nodes[1]}
      </text>

      <rect x="228" y="8" width="90" height="32" rx="2" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="273" y="28" fontSize="10" fontFamily="'JetBrains Mono Variable', monospace" fill="var(--text-primary)" textAnchor="middle">
        {nodes[2]}
      </text>
    </svg>
  </div>
);

const ProjectCard = ({ project, index }: { project: ProjectItem; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col justify-between group hover:bg-[var(--bg-base)] transition-colors"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <div>
        {/* Spec Header */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="font-mono-code text-[11px] tracking-[0.06em] uppercase text-[var(--text-muted)]">
            {project.id}
          </span>
          <span className="px-2.5 py-0.5 rounded-[2px] border border-[var(--border)] font-mono-code text-[11px] text-[var(--accent)]">
            {project.lang}
          </span>
        </div>

        <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>

        <ProjectCallout nodes={project.nodes} hovered={hovered} />

        <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-3">
          {project.description}
        </p>

        <p className="font-mono-code text-[11px] text-[var(--text-muted)] mb-6">
          {project.scope}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
        {project.tech.map((item) => (
          <span
            key={item}
            className="px-2.5 py-1 rounded-[2px] border border-[var(--border)] bg-[var(--bg-surface)] font-mono-code text-[11px] text-[var(--text-primary)]"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

const Projects = () => (
  <section
    id="projects"
    className="border-b border-[var(--border)] bg-[var(--bg-surface)]"
    aria-label="Shipped Projects"
  >
    <div className="max-w-7xl mx-auto border-x border-[var(--border)]">
      {/* Section Header */}
      <div className="px-6 py-12 sm:px-10 sm:py-14 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          Featured Projects
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
          Selected backend architectures, enterprise dashboards, data pipelines, and embedded telemetry systems.
        </p>
      </div>

      {/* 2-Column Hairline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[var(--border)]">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
