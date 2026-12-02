import { motion } from "framer-motion";
import {
  ServerIcon,
  CodeIcon,
  DatabaseIcon,
  SmartphoneIcon,
} from "@/components/icons";

const skillLayers = [
  {
    layer: "LAYER 01",
    title: "Backend Development",
    role: "Core APIs, services & concurrency",
    summary: "Designing REST and RPC services, concurrent worker pools, and maintainable domain logic for high-volume enterprise backends.",
    Icon: ServerIcon,
    skills: ["Go", "C# .NET", "Python", "PHP", "Laravel"],
  },
  {
    layer: "LAYER 02",
    title: "Frontend & Full-Stack",
    role: "Admin interfaces & SSR web apps",
    summary: "Building responsive internal tools, SSR dashboards, and strongly typed component systems with predictable state management.",
    Icon: CodeIcon,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
  },
  {
    layer: "LAYER 03",
    title: "Databases & Messaging",
    role: "Persistence, caching & event queues",
    summary: "Tuning query performance, distributed Redis caching, RabbitMQ event pipelines, and low-latency gRPC service contracts.",
    Icon: DatabaseIcon,
    skills: ["MongoDB", "Redis", "Firebase", "RabbitMQ", "gRPC"],
  },
  {
    layer: "LAYER 04",
    title: "Mobile & IoT",
    role: "Edge telemetry & native clients",
    summary: "Connecting physical hardware sensors and Android field apps to cloud backends for real-time tracking and monitoring.",
    Icon: SmartphoneIcon,
    skills: ["Java (Android)", "Arduino", "IoT Systems", "Embedded", "Microservices"],
  },
];

const Skills = () => (
  <section
    id="skills"
    className="border-b border-[var(--border)] bg-[var(--bg-surface)]"
    aria-label="Technical Skills"
  >
    <div className="max-w-7xl mx-auto border-x border-[var(--border)]">
      {/* Section Header */}
      <div className="px-6 py-12 sm:px-10 sm:py-14 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          Technical Architecture &amp; Stack
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
          Production technologies organized from distributed backend runtimes and message brokers down to web interfaces and edge hardware.
        </p>
      </div>

      {/* System Layer Cutaway Matrix */}
      <div className="divide-y divide-[var(--border)] bg-[var(--bg-card)]">
        {skillLayers.map((item, idx) => {
          const LayerIcon = item.Icon;
          return (
            <motion.div
              key={item.layer}
              className="grid grid-cols-1 lg:grid-cols-[280px_1fr] group hover:bg-[var(--bg-surface)] transition-colors"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.38, ease: [0.22, 1, 0.36, 1] as const }}
            >
              {/* Left: Layer ID & Title */}
              <div className="px-6 py-6 sm:px-10 lg:border-r border-[var(--border)] flex items-start gap-3">
                <div className="w-8 h-8 rounded-[2px] border border-[var(--border)] bg-[var(--bg-base)] flex items-center justify-center text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0 mt-0.5">
                  <LayerIcon size={16} />
                </div>
                <div>
                  <div className="font-mono-code text-[11px] tracking-[0.06em] text-[var(--text-muted)]">
                    {item.layer}
                  </div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)] mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{item.role}</p>
                </div>
              </div>

              {/* Right: Practice Summary + Hairline Pointer + Capability Tags */}
              <div className="px-6 py-6 sm:px-10 flex flex-col justify-center gap-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <motion.span
                    className="hidden sm:inline-block w-7 h-px bg-[var(--border-strong)] opacity-40 mr-1 group-hover:bg-[var(--accent)] group-hover:opacity-100 transition-colors origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 + 0.15, duration: 0.4, ease: "easeOut" }}
                    aria-hidden="true"
                  />
                  {item.skills.map((skill, sIdx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: idx * 0.05 + sIdx * 0.04,
                        duration: 0.25,
                        ease: "easeOut",
                      }}
                      whileHover={{ y: -2 }}
                      className="px-3 py-1.5 rounded-[2px] border border-[var(--border)] bg-[var(--bg-base)] font-mono-code text-xs text-[var(--text-primary)] group-hover:border-[var(--accent-border)] transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
