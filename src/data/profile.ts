export const profile = {
  name: "Moazam Khan",
  role: "Full Stack Engineer",
  location: "Riyadh, Saudi Arabia",
  shortLocation: "Riyadh, KSA",
  headline:
    "I build web products, connect systems, and turn business ideas into software.",
  description:
    "Full stack engineer in Riyadh building SaaS products, custom software, and mobile applications. Experienced in ERPNext customization, ZATCA e-invoicing, and AI integration with OpenAI and Ollama.",
  linkedin: "https://www.linkedin.com/in/moazamkhan/",
  github: "https://github.com/Moazam-khan",
  /** E.164 format; the WhatsApp link and structured data derive from it. */
  phone: "+966502544790",
  email: "contact@moazamkhan.com",
} as const;

export const capabilities = [
  {
    number: "01",
    name: "Frontend engineering",
    title: "Make the experience feel right.",
    description:
      "Responsive interfaces that make complex products clear. From the first wireframe to the small details people interact with every day.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "Zustand",
      "React Context API",
      "Accessible interfaces",
    ],
  },
  {
    number: "02",
    name: "Backend & integrations",
    title: "Build what makes it work.",
    description:
      "APIs, authentication, data models, payments, and automated workflows. Connecting the interface to the systems behind a business.",
    technologies: [
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "Python",
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "Prisma",
      "Sequelize",
      "Supabase",
    ],
  },
  {
    number: "03",
    name: "Hosting & product delivery",
    title: "Take it into the real world.",
    description:
      "End-to-end delivery for SaaS and business applications: selecting and purchasing VPS hosting, configuring servers, and deploying applications on a VPS. Experience also includes website hosting and migrating company websites, data, and business email to GoDaddy.",
    technologies: [
      "SaaS applications",
      "Booking platforms",
      "Stripe & PayPal",
      "Resend",
      "Vercel",
      "SEO & performance",
      "GoDaddy",
      "Website hosting",
      "VPS selection & provisioning",
      "VPS configuration",
      "VPS deployment",
      "Linux",
      "GitHub Actions CI/CD",
      "Cloudflare",
      "Website, data & email migration",
    ],
  },
  {
    number: "04",
    name: "ERPNext & AI automation",
    title: "Make business systems work smarter.",
    description:
      "ERPNext customization and server deployment through custom Frappe apps that stay safe across upgrades, with Ollama and OpenAI integrations that create invoices from natural-language commands. Practical automation built around the way a business works.",
    technologies: [
      "ERPNext",
      "Frappe custom apps",
      "DocTypes & hooks",
      "Server & client scripts",
      "Jinja print formats",
      "Frappe REST API",
      "Bench",
      "Server deployment",
      "Ollama",
      "OpenAI",
      "Invoice automation",
      "Natural-language commands",
    ],
  },
  {
    number: "05",
    name: "Custom solutions & mobile",
    title: "Build around the way people work.",
    description:
      "Custom software, mobile applications, and interface design shaped around business requirements. Bringing the product idea, user experience, and implementation together.",
    technologies: [
      "Custom software",
      "Mobile applications",
      "React Native (Expo)",
      "Interface design",
      "UI/UX",
      "Business workflows",
    ],
  },
  {
    number: "06",
    name: "AI, RAG & knowledge retrieval",
    title: "Connect answers to the right knowledge.",
    description:
      "Implementing end-to-end retrieval-augmented generation (RAG) in SaaS applications: document ingestion, indexing, retrieval, and query processing. Integrating Ollama and OpenAI to generate answers grounded in retrieved content.",
    technologies: [
      "RAG pipelines",
      "Document ingestion",
      "Document indexing",
      "Knowledge retrieval",
      "Query processing",
      "Case & document analysis",
      "AI chatbots",
      "n8n automation",
      "SaaS AI integration",
      "Ollama",
      "OpenAI",
    ],
  },
  {
    number: "07",
    name: "ZATCA e-invoicing",
    title: "Make every invoice compliant.",
    description:
      "ZATCA Phase 2 (Fatoora) integration from onboarding to reporting, implemented end to end for three companies. Built into sales and accounting workflows for B2B and B2C invoices.",
    technologies: [
      "ZATCA Phase 2 (Fatoora)",
      "CSR/CSID onboarding",
      "UBL 2.1 XML",
      "Invoice signing",
      "QR codes",
      "Clearance & reporting APIs",
      "B2B & B2C invoices",
    ],
  },
] as const;

export const education = [
  {
    institution: "UET Peshawar",
    qualification:
      "Bachelor of Science in Computer Systems Engineering. Washington Accord–compliant programme.",
  },
  { institution: "TWPSAC Abbottabad", qualification: "Pre-Engineering" },
  { institution: "APSACS Risalpur Cantt", qualification: "Matriculation" },
] as const;

/** Published research. Citation details are copied from the publisher's page. */
export const publications = [
  {
    title:
      "A Comprehensive Study of Deep Learning Models for Potato Leaf Blight Disease Classification",
    authors: ["Moazam Khan", "Muhammad Uzair", "Muhammad Faizan", "Essa Khan"],
    journal:
      "International Journal of Advanced Natural Sciences and Engineering Researches",
    journalShort: "IJANSER",
    volume: "9",
    issue: "8",
    pages: "270–278",
    datePublished: "2025-09-06",
    presentedAt: "ICAENS 2025, Konya, Turkey",
    presentedAtAr: "مؤتمر ICAENS 2025، قونية، تركيا",
    url: "https://as-proceeding.com/index.php/ijanser/article/view/2805",
    pdf: "https://as-proceeding.com/index.php/ijanser/article/view/2805/2672",
    summary:
      "Classifies potato leaves as healthy, early blight or late blight. A custom CNN reached 98.04% accuracy; a pre-trained DenseNet169 reached 99.92%.",
    summaryAr:
      "يصنّف أوراق البطاطس إلى سليمة أو مصابة باللفحة المبكرة أو المتأخرة. حقق نموذج CNN مخصص دقة ٩٨٫٠٤٪، وحقق نموذج DenseNet169 المدرّب مسبقًا دقة ٩٩٫٩٢٪.",
    keywords: [
      "Deep learning",
      "CNN",
      "DenseNet169",
      "Plant disease classification",
    ],
  },
] as const;

export const certifications = [
  "CCNA: Introduction to Networks — Cisco Networking Academy",
  "CCNA: Switching, Routing, and Wireless Essentials — Cisco Networking Academy",
  "CCNA: Enterprise Networking, Security, and Automation — Cisco Networking Academy",
  "Responsive Web Design — freeCodeCamp",
  "Back End Development and APIs — freeCodeCamp",
  "Microsoft Excel with AI Masterclass — Skill Course",
] as const;

export const achievements = [
  {
    title: "Let’s Help Welfare Society",
    detail:
      "Executive member and campus ambassador at UET Peshawar. Awarded a certificate of appreciation. Coordinated awareness drives.",
  },
  {
    title: "Blood Donation Awareness Seminar",
    detail: "Certificate of participation from Let’s Help Welfare Society.",
  },
  {
    title: "National Seminar on Drug Addiction Awareness",
    detail: "Shield from the Anti-Narcotics Society at UET Peshawar.",
  },
  {
    title: "Prime Minister’s Laptop Scheme, Phase II",
    detail:
      "Appreciation shield for serving as Assistant to Director during the national distribution programme at UET Peshawar.",
  },
  {
    title: "Green Youth Movement",
    detail:
      "Club member. Received the Prime Minister of Pakistan’s letter of appreciation to members for their work on climate awareness.",
  },
  {
    title: "Sports",
    detail:
      "Certificate of participation from the UET Sports Society Expo. Active player in the Riyadh Cricket League.",
  },
  {
    title: "Languages",
    detail: "English — proficient. Urdu and Pashto — native. Arabic — basic.",
  },
] as const;
