import { Footer } from "./landing/Footer";
import { Nav } from "./landing/Nav";
import { Section, SectionHeader } from "./landing/Section";

const ROUTES = [
  {
    label: "Report a bug or ask a question",
    text: "Open an issue on GitHub",
    href: "https://github.com/TheBraveByte/babit/issues",
  },
  {
    label: "Write to the developer",
    text: "thebravebyte.pages.dev",
    href: "https://thebravebyte.pages.dev/about#contact",
  },
];

export function ContactPage() {
  return (
    <div
      className="min-h-screen font-sans"
      style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}
    >
      <Nav />
      <main className="pt-20">
        <Section id="contact" tone="base">
          <SectionHeader
            eyebrow="Contact"
            align="center"
            title="Get in touch."
            lead="babit is a personal project, built by one developer."
          />

          <ul className="mt-12 max-w-md mx-auto space-y-3">
            {ROUTES.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-5 transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                  }}
                >
                  <span className="block text-sm" style={{ color: "var(--muted)" }}>
                    {r.label}
                  </span>
                  <span className="block mt-1 font-medium" style={{ color: "var(--fg)" }}>
                    {r.text} ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
