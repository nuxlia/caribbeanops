# CaribbeanOPS — Complete Website Pack & Cursor Instructions (ASD-STE100)

## 1. File Structure
Extract the `public/` folder into the root directory of your Next.js project.

```text
public/
└── images/
    ├── brand/
    │   ├── caribbeanops-icon.png         (1:1 transparent icon / favicon)
    │   ├── caribbeanops-logo.png         (3:1 horizontal transparent logotype)
    │   └── caribbeanops-logo-navy-bg.png (1:1 original logo on navy background)
    ├── hero/
    │   ├── 01-ops-audit.png
    │   ├── 02-invoice-ocr.png
    │   ├── 03-ai-concierge.png
    │   ├── 04-custom-dashboard.png
    │   ├── 05-ai-security.png
    │   └── 06-curacao-training.png
    ├── demos/
    │   ├── demo-invoice-extractor.png
    │   ├── demo-ai-concierge.png
    │   └── demo-knowledge-vault.png
    └── cta/
        └── cta-wave-bg.png
```

## 2. Install Dependencies
Run this command in the Cursor terminal:

```bash
npm install gsap lenis lucide-react
```

Optional (if you later replace the 6 hero images with a video-to-WebP canvas sequence):

```bash
mkdir -p public/frames && ffmpeg -i hero-all.mp4 -vf "fps=24,scale=1920:-1" -q:v 80 public/frames/frame_%04d.webp
```

## 3. Cursor Prompt (ASD-STE100)
Copy and paste the entire block below into Cursor Composer / Agent:

```text
TASK:
Build the complete website for CaribbeanOPS (Operational Performance Systems).
Use Next.js (App Router), TypeScript, Tailwind CSS, GSAP (ScrollTrigger), Lenis smooth scroll, and lucide-react.

BRAND IDENTITY:
- Company name: CaribbeanOPS
- Tagline: Operational Performance Systems
- Location: Curaçao
- Domain: caribbeanops.com
- Background color: #0A192F
- Surface color: #112240
- Primary accent color: #00D2D3
- Primary text color: #FFFFFF
- Secondary text color: #94A3B8

ASSETS:
Use the exact file paths below. Do not rename files.
- Favicon and mobile icon: /images/brand/caribbeanops-icon.png
- Header and footer logotype: /images/brand/caribbeanops-logo.png
- Hero frame 1: /images/hero/01-ops-audit.png
- Hero frame 2: /images/hero/02-invoice-ocr.png
- Hero frame 3: /images/hero/03-ai-concierge.png
- Hero frame 4: /images/hero/04-custom-dashboard.png
- Hero frame 5: /images/hero/05-ai-security.png
- Hero frame 6: /images/hero/06-curacao-training.png
- Demo card 1: /images/demos/demo-invoice-extractor.png
- Demo card 2: /images/demos/demo-ai-concierge.png
- Demo card 3: /images/demos/demo-knowledge-vault.png
- Contact banner background: /images/cta/cta-wave-bg.png

ARCHITECTURE:
Create these files:
1. app/layout.tsx
2. app/globals.css
3. app/page.tsx
4. components/Navbar.tsx
5. components/HeroScrollShowcase.tsx
6. components/ServicesBento.tsx
7. components/InteractiveDemos.tsx
8. components/ProcessSteps.tsx
9. components/ContactCta.tsx
10. components/Footer.tsx

COMPONENT INSTRUCTIONS:

1. app/layout.tsx:
- Set the page title to "CaribbeanOPS | Operational Performance Systems".
- Set the favicon to /images/brand/caribbeanops-icon.png.
- Apply the Inter font with next/font/google.
- Set background color #0A192F and text color #FFFFFF on the body element.
- Wrap the page with a Lenis smooth scroll provider.

2. components/Navbar.tsx:
- Render a fixed top bar with height 72px.
- Use background rgba(10, 25, 47, 0.8) and backdrop-blur-md.
- Show /images/brand/caribbeanops-logo.png on the left side.
- On mobile screens, show /images/brand/caribbeanops-icon.png instead of the full logotype.
- Show navigation links: "Solutions", "Live Demos", "Process", "Security".
- Show a primary button on the right: "Book On-Site Audit".

3. components/HeroScrollShowcase.tsx:
- Create a 600vh scroll container with a pinned 100vh viewport (position: sticky; top: 0).
- Use GSAP ScrollTrigger with scrub: 1 and snap: [0, 0.2, 0.4, 0.6, 0.8, 1].
- Display these 6 slides in sequence:
  Slide 01: /images/hero/01-ops-audit.png | Title: "01 / Operations Audit" | Text: "We visit your office in Curaçao, map manual bottlenecks, and quantify exact hours saved before we write code."
  Slide 02: /images/hero/02-invoice-ocr.png | Title: "02 / Document Automation" | Text: "Supplier invoices, packing lists, and customs paperwork are extracted and structured automatically."
  Slide 03: /images/hero/03-ai-concierge.png | Title: "03 / 24/7 AI Concierge" | Text: "Multilingual WhatsApp and web booking assistants fluent in English, Dutch, Papiamentu, and Spanish."
  Slide 04: /images/hero/04-custom-dashboard.png | Title: "04 / Custom Internal Tools" | Text: "Lightweight dashboards and portals built around your exact daily workflow."
  Slide 05: /images/hero/05-ai-security.png | Title: "05 / Zero-Leak AI Security" | Text: "Privacy-first architecture that redacts sensitive client records and protects company data."
  Slide 06: /images/hero/06-curacao-training.png | Title: "06 / On-Site AI Workshops" | Text: "Hands-on training for executives and teams right at your office."
- Cross-fade opacity between images. Scale each active image from 1.08 to 1.0 during scroll.
- Add a vertical progress indicator on the right edge (01 to 06). Highlight the active step in #00D2D3.
- Render one glassmorphism text card at the bottom left: bg-[#0A192F]/75 backdrop-blur-md border border-[#00D2D3]/30 rounded-2xl p-6.
- Make the code modular so the image layers can later be replaced by a WebP canvas sequence in /public/frames/.

4. components/ServicesBento.tsx:
- Create a 3-column responsive bento grid on #0A192F background.
- Card 1: "Workflow Audits & Automation" (Icon: Workflow).
- Card 2: "Custom Internal Tools" (Icon: LayoutDashboard).
- Card 3: "AI Workshops & Security" (Icon: ShieldCheck).
- Animate cards upward on scroll with GSAP ScrollTrigger stagger.

5. components/InteractiveDemos.tsx:
- Display 3 clickable project cards using /images/demos/demo-invoice-extractor.png, /images/demos/demo-ai-concierge.png, and /images/demos/demo-knowledge-vault.png.
- Card 1: "Invoice & Customs Extractor" — Button: "Open Live Demo".
- Card 2: "Multilingual AI Concierge" — Button: "Open Live Demo".
- Card 3: "Private Knowledge Vault" — Button: "Open Live Demo".
- When the user clicks a button, open a clean modal with a working interactive simulation of that tool.
- In Demo 3 modal, include a "Privacy Shield" toggle that hides and shows redacted client names and ID numbers.

6. components/ProcessSteps.tsx:
- Show 3 numbered steps horizontally on desktop and vertically on mobile:
  Step 01: "On-Site Visit" — We meet your team in Curaçao and audit real daily tasks.
  Step 02: "Build & Secure" — We deliver automated workflows and custom tools with data privacy controls.
  Step 03: "Train & Support" — We train your staff and monitor system performance.

7. components/ContactCta.tsx:
- Full-width banner using /images/cta/cta-wave-bg.png as background image with object-cover.
- Left-aligned headline: "Ready to eliminate manual work?"
- Short text: "Book a 30-minute consultation at your office in Curaçao."
- Include a contact form with fields: "Name", "Company", "Email", "Message".
- Submit button text: "Request Consultation".
- Show a confirmation message after form submission.

8. components/Footer.tsx:
- Show /images/brand/caribbeanops-logo.png on the left.
- Show copyright text: "© 2026 CaribbeanOPS — Operational Performance Systems. Curaçao."
- Show links: "Privacy Policy", "Security Standards", "Contact".

QUALITY RULES:
- Ensure all components are responsive on mobile, tablet, and desktop.
- Use semantic HTML tags and descriptive alt attributes on all images.
- Keep animations smooth at 60fps. Use GPU-accelerated properties (transform, opacity).
- Do not use placeholder Lorem Ipsum text.
- Verify that TypeScript compiles with zero errors.
```
