import { motion } from "framer-motion";
import { MailIcon, SendIcon, MapPinIcon } from "@/components/icons";

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contactMethods = [
  {
    Icon: MailIcon,
    label: "Email",
    value: "dikapolk@gmail.com",
    desc: "Best for role inquiries, architecture discussions, or project briefs",
    link: "mailto:dikapolk@gmail.com",
  },
  {
    Icon: SendIcon,
    label: "Telegram",
    value: "@andikadayu",
    desc: "Fast async chat for quick introductions and scheduling",
    link: "https://t.me/andikadayu",
  },
];

const socialLinks = [
  {
    icon: <GitHubIcon />,
    label: "GitHub (Personal)",
    handle: "github.com/andikadayu",
    desc: "Personal experiments & open repositories",
    url: "https://github.com/andikadayu",
  },
  {
    icon: <GitHubIcon />,
    label: "GitHub (Work)",
    handle: "github.com/andikaventuro",
    desc: "Production engineering & team contributions",
    url: "https://github.com/andikaventuro",
  },
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    handle: "Muhammad Andika Dayu",
    desc: "Career timeline & professional network",
    url: "https://www.linkedin.com/in/muhammad-andika-dayu-anglita-putra-796838142/",
  },
];

const Contact = () => (
  <footer
    id="contact"
    className="bg-[var(--bg-base)]"
    aria-label="Contact"
  >
    <div className="max-w-7xl mx-auto border-x border-[var(--border)]">
      {/* Section Header */}
      <div className="px-6 py-12 sm:px-10 sm:py-14 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mt-3">
            Looking for a backend or full-stack engineer to build reliable APIs, microservices, or internal web platforms? Reach out directly via email or Telegram.
          </p>
        </div>
        <div className="font-mono-code text-xs text-[var(--text-muted)]">
          RESPONSE WINDOW: &lt; 24H · WIB (UTC+7)
        </div>
      </div>

      {/* 2-Column Contact Matrix */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
      >
        {/* Left: Direct Channels */}
        <div className="divide-y divide-[var(--border)]">
          {contactMethods.map((method) => {
            const MethodIcon = method.Icon;
            return (
              <motion.a
                key={method.label}
                href={method.link}
                target={method.link.startsWith("http") ? "_blank" : undefined}
                rel={method.link.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ x: 3 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className="px-6 py-6 sm:px-10 flex items-center justify-between gap-4 hover:bg-[var(--bg-surface)] group transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-[2px] border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                    <MethodIcon size={18} />
                  </div>
                  <div>
                    <div className="font-mono-code text-[11px] tracking-[0.06em] uppercase text-[var(--text-muted)]">
                      {method.label}
                    </div>
                    <div className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                      {method.value}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">{method.desc}</div>
                  </div>
                </div>
                <span className="font-mono-code text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors">
                  ↗
                </span>
              </motion.a>
            );
          })}

          <div className="px-6 py-6 sm:px-10 flex items-center gap-4 bg-[var(--bg-card)]">
            <div className="w-10 h-10 rounded-[2px] border border-[var(--border)] bg-[var(--bg-base)] flex items-center justify-center text-[var(--accent)]">
              <MapPinIcon size={18} />
            </div>
            <div>
              <div className="font-mono-code text-[11px] tracking-[0.06em] uppercase text-[var(--text-muted)]">
                Location
              </div>
              <div className="text-base font-semibold text-[var(--text-primary)]">
                Malang, Indonesia
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Open to remote work worldwide
              </div>
            </div>
          </div>
        </div>

        {/* Right: Code & Professional Profiles */}
        <div className="divide-y divide-[var(--border)]">
          {socialLinks.map((item) => (
            <motion.a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="px-6 py-6 sm:px-10 flex items-center justify-between gap-4 hover:bg-[var(--bg-surface)] group transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-[2px] border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors">
                  {item.icon}
                </div>
                <div>
                  <div className="font-mono-code text-[11px] tracking-[0.06em] uppercase text-[var(--text-muted)]">
                    {item.label}
                  </div>
                  <div className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {item.handle}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">{item.desc}</div>
                </div>
              </div>
              <span className="font-mono-code text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors">
                ↗
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Bottom Spec Footer */}
      <div className="px-6 py-6 sm:px-10 border-t border-[var(--border)] bg-[var(--bg-surface)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-code text-[11px] text-[var(--text-muted)]">
        <span>© {new Date().getFullYear()} Muhammad Andika Dayu Anglita Putra</span>
        <span>ANDIKA DAYU // SPEC-2026</span>
      </div>
    </div>
  </footer>
);

export default Contact;
