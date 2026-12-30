import { useState, useEffect, type KeyboardEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MapPinIcon } from "@/components/icons";

const roles = [
  "Full Stack Developer",
  "Software Engineer",
  "Backend Developer",
  "API Engineer",
  "Microservices Architect",
];

const stats = [
  { value: "5+", label: "Years Experience", sub: "Backend, APIs & Full-Stack" },
  { value: "20+", label: "Technologies", sub: "Go, .NET, Next.js, Data & IoT" },
  { value: "10+", label: "Systems Shipped", sub: "Enterprise, Web & Embedded" },
];

const profileRows = [
  { key: "CURRENT ROLE", value: "PT Venturo Pro Indonesia" },
  { key: "PRIMARY STACK", value: "Go · C# .NET · Next.js" },
  { key: "MESSAGING", value: "gRPC · RabbitMQ · Redis" },
  { key: "DATA LAYER", value: "MongoDB · MySQL · Firebase" },
  { key: "TIMEZONE", value: "WIB (UTC+7) · Remote Ready" },
];

type NodeId = "gw" | "go" | "dotnet" | "mq";

const nodeSpecs: Record<NodeId, { label: string; detail: string }> = {
  gw: {
    label: "API GATEWAY",
    detail: "REST & auth boundary routing requests to internal services",
  },
  go: {
    label: "GO / gRPC",
    detail: "Low-latency concurrent workers & typed Protobuf contracts",
  },
  dotnet: {
    label: "C# .NET",
    detail: "Domain business services, background jobs & enterprise APIs",
  },
  mq: {
    label: "REDIS / RABBITMQ",
    detail: "Sub-millisecond cache layer & durable async event queues",
  },
};

const RoleTicker = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  return (
    <span className="inline-flex overflow-hidden h-5 items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[roleIndex]}
          initial={shouldReduceMotion ? false : { y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { y: -10, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }}
          className="font-mono-code text-xs sm:text-sm font-medium text-[var(--accent-text)]"
        >
          {roles[roleIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const MicroservicesSchematic = () => {
  const [activeNode, setActiveNode] = useState<NodeId>("go");
  const shouldReduceMotion = useReducedMotion();
  const currentSpec = nodeSpecs[activeNode];
  const selectNode = (node: NodeId) => setActiveNode(node);
  const handleNodeKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    node: NodeId
  ) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    selectNode(node);
  };

  return (
    <div className="border border-[var(--border)] bg-[var(--bg-card)] p-4 rounded-[2px]">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-code text-[11px] tracking-[0.08em] uppercase text-[var(--text-muted)]">
          Microservices Topology
        </span>
        <span className="font-mono-code text-[10px] text-[var(--accent-text)] uppercase tracking-[0.06em]">
          Interactive · gRPC / AMQP
        </span>
      </div>

      <svg
        width="100%"
        viewBox="0 0 360 136"
        className="block w-full h-auto"
        role="group"
        aria-label="Interactive microservices architecture schematic connecting API Gateway to Go gRPC, C# .NET, and Redis/RabbitMQ"
      >
        {/* Connection paths with draw-in */}
        <motion.line
          x1="92" y1="68" x2="136" y2="32"
          stroke={activeNode === "gw" || activeNode === "go" ? "var(--accent)" : "var(--border-strong)"}
          strokeWidth={activeNode === "gw" || activeNode === "go" ? "1.75" : "1.1"}
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.line
          x1="92" y1="68" x2="136" y2="104"
          stroke={activeNode === "gw" || activeNode === "dotnet" ? "var(--accent)" : "var(--border-strong)"}
          strokeWidth={activeNode === "gw" || activeNode === "dotnet" ? "1.75" : "1.1"}
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        />
        <motion.line
          x1="232" y1="32" x2="268" y2="68"
          stroke={activeNode === "go" || activeNode === "mq" ? "var(--accent)" : "var(--border-strong)"}
          strokeWidth={activeNode === "go" || activeNode === "mq" ? "1.75" : "1.1"}
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        />
        <motion.line
          x1="232" y1="104" x2="268" y2="68"
          stroke={activeNode === "dotnet" || activeNode === "mq" ? "var(--accent)" : "var(--border-strong)"}
          strokeWidth={activeNode === "dotnet" || activeNode === "mq" ? "1.75" : "1.1"}
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        />

        {/* Dual-lane telemetry packets */}
        {!shouldReduceMotion && (
          <>
            <motion.circle
              r="3"
              fill="var(--accent)"
              animate={{ cx: [92, 136, 232, 268], cy: [68, 32, 32, 68], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              r="2.5"
              fill="var(--text-primary)"
              animate={{ cx: [92, 136, 232, 268], cy: [68, 104, 104, 68], opacity: [0, 0.85, 0.85, 0] }}
              transition={{ duration: 2.6, delay: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}

        {/* Nodes */}
        <g
          role="button"
          tabIndex={0}
          aria-pressed={activeNode === "gw"}
          aria-label={`${nodeSpecs.gw.label}: ${nodeSpecs.gw.detail}`}
          aria-controls="topology-node-readout"
          className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
          onFocus={() => selectNode("gw")}
          onMouseEnter={() => selectNode("gw")}
          onClick={() => selectNode("gw")}
          onKeyDown={(event) => handleNodeKeyDown(event, "gw")}
        >
          <rect
            x="8" y="46" width="84" height="44" rx="2"
            fill="var(--bg-base)"
            stroke={activeNode === "gw" ? "var(--accent)" : "var(--border-strong)"}
            strokeWidth={activeNode === "gw" ? "1.75" : "1.25"}
          />
          <text
            x="50" y="72" fontSize="11" fontFamily="'JetBrains Mono Variable', monospace"
            fill={activeNode === "gw" ? "var(--accent-text)" : "var(--text-primary)"}
            textAnchor="middle"
          >
            API GW
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-pressed={activeNode === "go"}
          aria-label={`${nodeSpecs.go.label}: ${nodeSpecs.go.detail}`}
          aria-controls="topology-node-readout"
          className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
          onFocus={() => selectNode("go")}
          onMouseEnter={() => selectNode("go")}
          onClick={() => selectNode("go")}
          onKeyDown={(event) => handleNodeKeyDown(event, "go")}
        >
          <rect
            x="136" y="10" width="96" height="44" rx="2"
            fill="var(--bg-base)"
            stroke={activeNode === "go" ? "var(--accent)" : "var(--border-strong)"}
            strokeWidth={activeNode === "go" ? "1.75" : "1.25"}
          />
          <text
            x="184" y="36" fontSize="11" fontFamily="'JetBrains Mono Variable', monospace"
            fill={activeNode === "go" ? "var(--accent-text)" : "var(--text-primary)"}
            textAnchor="middle"
          >
            Go / gRPC
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-pressed={activeNode === "dotnet"}
          aria-label={`${nodeSpecs.dotnet.label}: ${nodeSpecs.dotnet.detail}`}
          aria-controls="topology-node-readout"
          className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
          onFocus={() => selectNode("dotnet")}
          onMouseEnter={() => selectNode("dotnet")}
          onClick={() => selectNode("dotnet")}
          onKeyDown={(event) => handleNodeKeyDown(event, "dotnet")}
        >
          <rect
            x="136" y="82" width="96" height="44" rx="2"
            fill="var(--bg-base)"
            stroke={activeNode === "dotnet" ? "var(--accent)" : "var(--border-strong)"}
            strokeWidth={activeNode === "dotnet" ? "1.75" : "1.25"}
          />
          <text
            x="184" y="108" fontSize="11" fontFamily="'JetBrains Mono Variable', monospace"
            fill={activeNode === "dotnet" ? "var(--accent-text)" : "var(--text-primary)"}
            textAnchor="middle"
          >
            C# .NET
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-pressed={activeNode === "mq"}
          aria-label={`${nodeSpecs.mq.label}: ${nodeSpecs.mq.detail}`}
          aria-controls="topology-node-readout"
          className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
          onFocus={() => selectNode("mq")}
          onMouseEnter={() => selectNode("mq")}
          onClick={() => selectNode("mq")}
          onKeyDown={(event) => handleNodeKeyDown(event, "mq")}
        >
          <rect
            x="268" y="46" width="84" height="44" rx="2"
            fill="var(--bg-base)"
            stroke={activeNode === "mq" ? "var(--accent)" : "var(--border-strong)"}
            strokeWidth={activeNode === "mq" ? "1.75" : "1.25"}
          />
          <text
            x="310" y="72" fontSize="11" fontFamily="'JetBrains Mono Variable', monospace"
            fill={activeNode === "mq" ? "var(--accent-text)" : "var(--text-primary)"}
            textAnchor="middle"
          >
            Redis / MQ
          </text>
        </g>
      </svg>

      {/* Live node readout */}
      <div
        id="topology-node-readout"
        className="mt-3 pt-3 border-t border-[var(--border)] min-h-[44px]"
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: "easeOut" }}
          >
            <div className="font-mono-code text-[10px] tracking-[0.06em] uppercase text-[var(--accent-text)]">
              {currentSpec.label}
            </div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
              {currentSpec.detail}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const About = () => {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)]"
      aria-label="About Andika Dayu"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] border-x border-[var(--border)]">
        {/* Left: Primary Identity & Actions */}
        <motion.div
          className="px-6 py-12 sm:px-10 sm:py-16 lg:py-20 lg:border-r border-[var(--border)] flex flex-col justify-between gap-12"
          variants={heroStagger}
          initial="hidden"
          animate="visible"
        >
          <div>
            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-3 font-mono-code text-xs tracking-[0.06em] uppercase text-[var(--text-muted)] mb-6"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon size={13} />
                Malang, Indonesia
              </span>
              <span aria-hidden="true">/</span>
              <RoleTicker />
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-4xl sm:text-6xl xl:text-[4.5rem] font-bold tracking-[-0.03em] leading-[0.98] text-[var(--text-primary)] mb-6"
            >
              Muhammad Andika Dayu
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-lg sm:text-xl leading-relaxed text-[var(--text-secondary)] max-w-2xl"
            >
              Building high-throughput APIs, Go and C# .NET microservices, gRPC pipelines, and Next.js enterprise interfaces—engineered for reliability from database index to browser.
            </motion.p>

            <motion.p
              variants={heroItem}
              className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)] max-w-2xl mt-4"
            >
              I specialize in turning complex operational workflows into resilient backend services—combining message queues, Redis caching, and clean frontend tooling so teams ship faster without sacrificing system stability.
            </motion.p>

            <motion.div variants={heroItem} className="flex flex-wrap items-center gap-4 mt-8">
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--text-on-accent)] hover:text-[var(--text-on-accent-hover)] font-mono-code text-xs tracking-[0.06em] uppercase font-medium rounded-[2px] transition-colors"
              >
                Get in Touch
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] font-mono-code text-xs tracking-[0.06em] uppercase font-medium rounded-[2px] transition-colors"
              >
                Inspect Projects
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            variants={heroItem}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[var(--border)]"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono-code text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tabular-nums">
                  {stat.value}
                </div>
                <div className="font-mono-code text-[11px] tracking-[0.06em] uppercase text-[var(--text-primary)] mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: System Profile & Interactive Topology Schematic */}
        <motion.aside
          className="px-6 py-10 sm:px-8 sm:py-12 bg-[var(--bg-surface)] border-t lg:border-t-0 border-[var(--border)] flex flex-col justify-between gap-8"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <div className="space-y-6">
            <div>
              <h2 className="font-mono-code text-xs tracking-[0.08em] uppercase text-[var(--text-muted)] pb-3 border-b border-[var(--border)] mb-3">
                System Profile
              </h2>
              <dl className="divide-y divide-[var(--border)]">
                {profileRows.map((row) => (
                  <div key={row.key} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="font-mono-code text-[11px] tracking-[0.05em] uppercase text-[var(--text-muted)]">
                      {row.key}
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)] text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <MicroservicesSchematic />
          </div>

          <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px] text-[var(--text-muted)]">
            <a href="mailto:dikapolk@gmail.com" className="hover:text-[var(--accent-text)] transition-colors">
              dikapolk@gmail.com
            </a>
            <a
              href="https://t.me/andikadayu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-text)] transition-colors"
            >
              @andikadayu
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default About;
