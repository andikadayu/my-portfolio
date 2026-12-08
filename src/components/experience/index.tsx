import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "PT Venturo Pro Indonesia",
    period: "Oct 2022 – Present",
    duration: "2+ years",
    description:
      "Build and optimize APIs using Go and C# .NET. Work with microservices, RabbitMQ, gRPC, MongoDB, and Redis Cache. Develop web admin applications using Next.js, Tailwind, Shadcn, and Redux.",
    highlights: [
      "Architect and optimize production APIs in Go and C# .NET across distributed microservices.",
      "Implement asynchronous event pipelines with RabbitMQ, internal gRPC contracts, MongoDB persistence, and Redis caching.",
      "Deliver responsive enterprise web admin consoles using Next.js, Tailwind CSS, Shadcn UI, and Redux.",
    ],
    skills: ["Go", "C# .NET", "Microservices", "RabbitMQ", "gRPC", "MongoDB", "Redis", "Next.js", "Tailwind", "Redux"],
    current: true,
  },
  {
    title: "Full Stack Developer",
    company: "CV Global Solusindo",
    period: "Jul 2021 – Feb 2022",
    duration: "8 months",
    description:
      "Developed enterprise websites and web crawling applications. Built desktop apps with Python and Android apps in Java with real-time Firebase location tracking. Designed embedded systems and IoT solutions with Arduino.",
    highlights: [
      "Built enterprise web applications alongside automated web crawling and data extraction tools.",
      "Shipped Python desktop utilities and native Java Android apps with real-time Firebase location tracking.",
      "Designed and integrated Arduino-based embedded hardware and IoT monitoring workflows.",
    ],
    skills: ["Python", "Java", "Android", "Firebase", "Arduino", "IoT", "Web Crawling"],
    current: false,
  },
  {
    title: "Software Intern",
    company: "PT Internusa Cipta Solusi Perdana",
    period: "Jun 2019 – Jun 2020",
    duration: "1 year",
    description:
      "Built a warehouse dataset management website using Laravel and PHP. Handled data operations with MySQL and Microsoft Excel, gaining foundational web development experience.",
    highlights: [
      "Developed a warehouse dataset management web platform using Laravel and PHP.",
      "Managed structured relational datasets and reporting workflows across MySQL and Microsoft Excel.",
    ],
    skills: ["Laravel", "PHP", "MySQL", "Data Management", "Microsoft Excel"],
    current: false,
  },
];

const Experience = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="experience"
      className="border-b border-[var(--border)] bg-[var(--bg-base)]"
      aria-label="Work Experience"
    >
      <div className="max-w-7xl mx-auto border-x border-[var(--border)]">
        {/* Section Header */}
        <div className="px-6 py-12 sm:px-10 sm:py-14 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            Work Experience
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            Over three years of production engineering across distributed backend services, enterprise web admin, and embedded systems.
          </p>
        </div>

        {/* Experience Ledger */}
        <div className="divide-y divide-[var(--border)]">
          {experiences.map((exp, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={exp.company}
                className={`transition-colors ${
                  exp.current ? "bg-[var(--bg-card)]" : "bg-[var(--bg-base)]"
                }`}
              >
                {/* Lit active-status band for current role */}
                {exp.current && (
                  <div className="h-0.5 w-full bg-[var(--accent)]" aria-hidden="true" />
                )}

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 py-6 sm:px-10 grid grid-cols-1 md:grid-cols-[180px_1fr_auto] items-start md:items-center gap-3 md:gap-6 hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                >
                  {/* Period & Status */}
                  <div className="flex items-center gap-2.5">
                    {exp.current ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-[var(--accent)] text-[var(--text-on-accent)] font-mono-code text-[10px] tracking-[0.06em] uppercase font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-white pulse-soft" />
                        Active
                      </span>
                    ) : (
                      <span className="font-mono-code text-xs text-[var(--text-muted)] tabular-nums">
                        {exp.duration}
                      </span>
                    )}
                  </div>

                  {/* Role & Company */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                      {exp.title}
                    </h3>
                    <div className="font-mono-code text-xs text-[var(--text-secondary)] mt-1">
                      {exp.company} · {exp.period}
                    </div>
                  </div>

                  {/* Expand indicator */}
                  <div className="font-mono-code text-xs tracking-[0.06em] uppercase text-[var(--text-muted)]">
                    {isOpen ? "[ − ]" : "[ + ]"}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] as const }}
                      className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-card)]"
                    >
                      <div className="px-6 py-6 sm:px-10 md:pl-[calc(2.5rem+180px+1.5rem)] max-w-4xl">
                        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] mb-4">
                          {exp.description}
                        </p>
                        <ul className="space-y-2 mb-5">
                          {exp.highlights.map((point, pIdx) => (
                            <motion.li
                              key={point}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: pIdx * 0.05, duration: 0.22 }}
                              className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                            >
                              <span className="font-mono-code text-[var(--accent)] mt-0.5 select-none" aria-hidden="true">
                                —
                              </span>
                              <span>{point}</span>
                            </motion.li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-[2px] border border-[var(--border)] bg-[var(--bg-base)] font-mono-code text-xs text-[var(--text-primary)]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
