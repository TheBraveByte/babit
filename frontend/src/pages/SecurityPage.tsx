import { IconActivity, IconCheck, IconLock, IconShieldCheck } from "@/lib/icons";
import { Link } from "@/lib/router";
import { Footer } from "./landing/Footer";
import { Nav } from "./landing/Nav";
import { CardGrid, FlushCard, Section, SectionHeader } from "./landing/Section";

const CONTROLS = [
  {
    Icon: IconLock,
    title: "Key custody",
    body: "Notary signing keys are generated server-side and never exposed to the browser. API keys are hashed with SHA-256 before storage. JWTs are issued in httpOnly cookies, not localStorage.",
  },
  {
    Icon: IconActivity,
    title: "Audit logs",
    body: "Every event is append-only. Each carries a content hash, a notary signature, and a Merkle inclusion proof. The ledger cannot be edited without breaking the chain.",
  },
  {
    Icon: IconShieldCheck,
    title: "Tamper evidence",
    body: "Each event has an Ed25519 signature, and each session a Merkle root, kept in the babit database. A changed event no longer matches and fails the check.",
  },
];

const STATUS = [
  { label: "Ed25519 signatures", state: "Available" },
  { label: "Merkle root for each session", state: "Available" },
  { label: "Receipt download", state: "Available" },
  { label: "httpOnly cookie auth", state: "Available" },
  { label: "Anchoring in a public log", state: "Not built" },
  { label: "SSO / SAML", state: "Not built" },
  { label: "Independent security audit", state: "Not done" },
];

export function SecurityPage() {
  return (
    <div
      className="min-h-screen font-sans"
      style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}
    >
      <Nav />
      <main className="pt-20">
        <Section id="security-top" tone="base">
          <SectionHeader
            eyebrow="Security"
            align="center"
            title="What protects a receipt."
            lead="Babit is built on signatures, Merkle roots, and delegation chains. It is an early project. Here is what works today and what is missing."
          />
        </Section>

        <Section id="security-controls" tone="base">
          <CardGrid>
            {CONTROLS.map((c) => (
              <FlushCard key={c.title}>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span style={{ color: "var(--brand-accent)" }}>
                      <c.Icon className="w-5 h-5" />
                    </span>
                    <h3 className="type-h3">{c.title}</h3>
                  </div>
                  <p className="type-body">{c.body}</p>
                </div>
              </FlushCard>
            ))}
          </CardGrid>
        </Section>

        <Section id="security-status" tone="raised">
          <SectionHeader eyebrow="Status" align="center" title="What works and what is missing." />
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="space-y-3">
              {STATUS.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between py-3 px-5"
                  style={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                  }}
                >
                  <span className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    {s.label}
                  </span>
                  <span
                    className="text-xs font-mono px-2.5 py-1"
                    style={{
                      color: s.state === "Available" ? "var(--color-verified)" : "var(--muted)",
                      backgroundColor:
                        s.state === "Available" ? "var(--color-verified-bg)" : "var(--secondary)",
                      borderRadius: "4px",
                    }}
                  >
                    {s.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="security-cta" tone="base">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="type-h2 mb-4">Found a problem?</h3>
            <p className="type-body mb-8">
              The source is public. The contact page says where to report it.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-pill px-5 py-2.5 text-[15px] font-medium transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: "var(--brand-accent)", color: "var(--surface)" }}
            >
              <IconCheck className="w-4 h-4" />
              Contact
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
