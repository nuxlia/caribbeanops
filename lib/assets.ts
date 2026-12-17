/**
 * The delivered files do not match the names in the brief.
 * These paths point at the artwork that actually belongs in each role.
 * logotype — 3:1 transparent wordmark, filed under demos/
 * icon — 1:1 transparent mark, filed as the CTA image
 * wave — photographic background, filed as the horizontal logo
 * vault — redacted-record render, filed as the brand icon
 * invoice demo — document-to-fields render, filed as the knowledge vault
 */
const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function asset(path: string) {
  return `${prefix}${path}`;
}

export const assets = {
  logotype: asset("/images/demos/demo-invoice-extractor.png"),
  icon: asset("/images/cta/cta-wave-bg.png"),
  logoOnNavy: asset("/images/brand/caribbeanops-logo-navy-bg.jpg"),
  wave: asset("/images/brand/caribbeanops-logo.jpg"),
  cta: asset("/images/cta/cta-wave-bg.png"),
  heroes: {
    audit: asset("/images/hero/01-ops-audit.jpg"),
    invoice: asset("/images/hero/02-invoice-ocr.jpg"),
    concierge: asset("/images/hero/03-ai-concierge.jpg"),
    dashboard: asset("/images/hero/04-custom-dashboard.jpg"),
    security: asset("/images/hero/05-ai-security.jpg"),
    training: asset("/images/hero/06-curacao-training.jpg"),
  },
  demos: {
    invoice: asset("/images/demos/demo-knowledge-vault.jpg"),
    concierge: asset("/images/demos/demo-ai-concierge.jpg"),
    vault: asset("/images/brand/caribbeanops-icon.jpg"),
  },
} as const;
