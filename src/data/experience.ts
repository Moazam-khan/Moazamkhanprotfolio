export type Experience = {
  company: string;
  location: string;
  role: string;
  type: string;
  /** Shown on the page. Omitted for work without confirmed dates. */
  period?: string;
  website?: string;
  description: string;
  technologies: string[];
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    company: "BI Technology (B-IT)",
    location: "Riyadh, Saudi Arabia",
    role: "Full Stack Engineer",
    type: "Full-time",
    website: "www.b-it.co",
    description:
      "Implemented ZATCA Phase 2 (Fatoora) e-invoicing end to end for three companies: CSID onboarding, UBL 2.1 XML, invoice signing, QR codes, and the clearance and reporting APIs. Compliance is built into sales and accounting workflows, so invoices are compliant the moment they are issued. Built a RAG-powered AI legal assistant with OpenAI for Qadwan (qadwan.com), B-IT’s SaaS platform for law firms, with case and document analysis across 500+ legal PDFs. Develop full stack enterprise and SaaS applications from database design to production release, integrate third-party APIs, and deliver bilingual Arabic and English interfaces with full RTL support.",
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "REST APIs",
      "ZATCA Phase 2",
      "UBL 2.1",
      "OpenAI",
      "RAG",
      "Arabic/RTL",
      "Technical SEO",
      "Core Web Vitals",
    ],
    highlights: [
      "ZATCA Phase 2 for three companies",
      "AI legal assistant",
      "Enterprise & SaaS applications",
      "API integrations",
    ],
    period: "Dec 2025 – Present",
  },
  {
    company: "ERPNext customization & AI integration",
    location: "",
    role: "ERPNext Developer & AI Integration",
    type: "Project work",
    description:
      "Customized ERPNext for business requirements and deployed it to servers. For GrivotERP (work.grivot.sa), an Arabic-first ERPNext system for a Saudi company, built the upgrade-safe custom Frappe app grivoterp in Python, customized the HR module to the client's processes, set up ZATCA e-invoicing, and deployed through a GitHub Actions CI/CD pipeline to a production VPS. Integrated Ollama and OpenAI to create invoices from natural-language commands.",
    technologies: [
      "ERPNext",
      "Frappe (Python)",
      "GitHub Actions",
      "ZATCA",
      "Ollama",
      "OpenAI",
      "Server deployment",
      "Invoice automation",
    ],
    highlights: [
      "GrivotERP custom HRM",
      "ERP customization",
      "Command-based invoice creation",
      "AI integration",
      "Server deployment",
    ],
  },
  {
    company: "Feelgari Sculptures",
    location: "Riyadh, Saudi Arabia",
    role: "Software Engineer",
    type: "Full-time",
    website: "feelgarisculpture.com, feelgari.com",
    description:
      "Built the company website at feelgarisculpture.com with Next.js for a Riyadh studio that designs bespoke sculptures, with artwork galleries, collections by space, and quote enquiries through a contact form and WhatsApp. Provided digital solutions including the logo, social media setup, and UGC ads. Managed domain configuration, hosting, security, and uptime, along with the Google Business Profile.",
    technologies: [
      "Next.js",
      "Website development",
      "Logo & social media",
      "UGC ads",
      "Hosting & DNS",
      "System Security",
      "Uptime Monitoring",
      "Google Business Profile",
    ],
    highlights: [
      "Company Website Build",
      "End-to-End Site Ownership",
      "Infrastructure & Security",
      "Uptime Monitoring",
      "Digital Presence",
    ],
    period: "Nov 2025",
  },
  {
    company: "Selsla Technology",
    location: "Riyadh, Saudi Arabia",
    role: "Full Stack Developer",
    type: "Full-time",
    website: "www.selsla.net",
    description:
      "Developed and maintained a school portal serving administrators, teachers, and parents; integrated third-party APIs and contributed to UI/UX improvements that increased platform usability. Also built reusable UI components and a secure admin dashboard for legal service platforms (Lawyer Login Portal at rawdhat.com/login and Legal Services Platform at alaqeel.hadnat.site), implementing custom API endpoints and Multer-based file uploads. Collaborated within a small engineering team to deliver features under tight schedules.",
    technologies: [
      "Next.js",
      "Express",
      "MongoDB",
      "MySQL",
      "Prisma",
      "Sequelize",
      "Multer",
      "REST APIs",
    ],
    highlights: [
      "School Portal",
      "Admin Dashboard",
      "API Development",
      "File Uploads",
      "UI/UX Improvements",
    ],
    period: "Jan 2024 – May 2025",
  },
  {
    company: "Freelance — Full Stack Developer",
    location: "Clients in KSA, UAE, UK & Thailand",
    role: "Full Stack Developer",
    type: "Freelance",
    description:
      "Designed and built bilingual ERP and accounting features for Valeurx (hisabvaleurx.com), a Saudi accounting SaaS, including ZATCA Phase 2 workflows and AI-assisted features. Built and deployed responsive web applications for small businesses and individual clients using React and modern JavaScript frameworks. Designed and integrated REST APIs supporting dynamic content, authentication, and scalable client functionality. Managed hosting, domain configuration, and on-page SEO for production deployments. Delivered projects include: HAG (hag.ae), SAF Automation LLC (safautmationllc.com), Gems and Minerals Paradise — in progress (gemsandmineralsparadise-frontend-one.vercel.app), Own It Digital (ownitdigital.co.uk), Whippy Brothers (whippybrothers.uk), UJ Easy Life (ujeasylife.com), and the Moazam Khan Portfolio.",
    technologies: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Vercel",
      "On-Page SEO",
    ],
    highlights: [
      "Responsive Web Apps",
      "REST API Integrations",
      "Hosting & Domain Setup",
      "On-Page SEO",
    ],
  },
  {
    company: "Adhali Law",
    location: "Saudi Arabia",
    role: "Full Stack Developer",
    type: "Project work",
    website: "adhalilaw.com/site/",
    description:
      "Provided website hosting and migrated the company’s website, company data, and business email services to GoDaddy. Also developed a custom lawyer management system to support the firm’s operations.",
    technologies: [
      "GoDaddy",
      "Website hosting",
      "Website migration",
      "Data migration",
      "Email migration",
      "Custom software development",
    ],
    highlights: [
      "Website hosting",
      "Company-wide migration",
      "Website and data transfer",
      "Business email migration",
      "Lawyer management system",
    ],
  },
  {
    company: "Gems and Minerals Paradise",
    location: "Thailand",
    role: "Full-Stack Web Developer",
    type: "Freelance",
    website: "gemsandmineralsparadise-frontend-one.vercel.app",
    description:
      "Developing (in progress) a full-featured multi-currency online marketplace at gemsandmineralsparadise-frontend-one.vercel.app for gems, minerals, crystals, and related products. Built with modern full-stack technologies, including vendor dashboards, inventory management, a comprehensive admin panel, integrated AI support powered by GPT-4, and secure payment gateways via Stripe and PayPal.",
    technologies: [
      "Next.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Supabase",
      "Cloudflare R2, Images & Stream",
      "Resend",
      "Vercel",
      "Contabo VPS",
      "Stripe",
      "PayPal",
      "GPT-4 (AI integration)",
      "n8n",
    ],
    highlights: [
      "Multi-Currency Support",
      "Vendor Dashboards",
      "Inventory Management",
      "Admin Panel",
      "AI GPT-4 Integration",
      "Stripe + PayPal Payments",
    ],
  },
  {
    company: "HAG",
    location: "UAE",
    role: "Full-Stack Web Developer",
    type: "Freelance",
    website: "hag.ae",
    description:
      "Designed and delivered a responsive corporate website at hag.ae, focused on clean UI, fast load times, and SEO-friendly structure to support the client's brand presence and lead generation.",
    technologies: ["Next.js", "Tailwind CSS", "Vercel", "On-Page SEO"],
    highlights: ["Responsive Design", "Performance Optimized", "SEO Friendly"],
  },
  {
    company: "SAF Automation LLC",
    location: "",
    role: "Full-Stack Web Developer",
    type: "Freelance",
    website: "safautmationllc.com",
    description:
      "Built a business website for SAF Automation LLC (safautmationllc.com) showcasing automation services, with structured content sections, contact integration, and deployment on a managed hosting setup.",
    technologies: ["Next.js", "Tailwind CSS", "REST APIs", "Vercel"],
    highlights: [
      "Service Showcase",
      "Contact Integration",
      "Production Deployment",
    ],
  },
  {
    company: "Own It Digital",
    location: "United Kingdom",
    role: "Full-Stack Web Developer",
    type: "Freelance",
    website: "ownitdigital.co.uk",
    description:
      "Delivered a marketing-focused web platform for Own It Digital (ownitdigital.co.uk), with responsive layouts, optimized Core Web Vitals, and on-page SEO to support the agency's client acquisition.",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Vercel",
      "On-Page SEO",
      "Core Web Vitals",
    ],
    highlights: ["Marketing Site", "Core Web Vitals", "On-Page SEO"],
  },
  {
    company: "Whippy Brothers",
    location: "",
    role: "Full-Stack Web Developer",
    type: "Freelance",
    website: "whippybrothers.uk",
    description:
      "Designed, developed, and deployed whippybrothers.uk for a UK ice cream catering business, with menu and event service pages, booking inquiries, flavour-based color themes, responsive layouts, and interface animations.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    highlights: ["Brand Website", "Smooth Animations", "Vercel Deployment"],
  },
  {
    company: "UJ Easy Life",
    location: "Dubai, UAE",
    role: "Full-Stack Web Developer",
    type: "Freelance",
    website: "ujeasylife.com",
    description:
      "Created and deployed a full-stack web platform for UJ Easy Life (ujeasylife.com), a Dubai-based cleaning service provider offering general cleaning, AC cleaning, and painting services. Designed a responsive and user-friendly interface using Next.js and Tailwind CSS, implemented booking functionality, integrated MongoDB for efficient data management, and automated email notifications using Resend.",
    technologies: ["Next.js", "Tailwind CSS", "MongoDB", "Resend", "Vercel"],
    highlights: ["Booking System", "Responsive Design", "Email Notifications"],
  },
  {
    company: "Wrapify Solutions",
    location: "Saudi Arabia & MENA",
    role: "Chief Partnership Officer",
    type: "Part-time",
    period: "Dec 2025 – Mar 2026",
    description:
      "Led strategic partnerships and white-label collaborations with agencies, tech firms, and enterprise clients across Saudi Arabia and MENA.",
    technologies: ["Strategic partnerships", "White-label collaborations"],
    highlights: ["Strategic partnerships", "White-label collaborations"],
  },
  {
    company: "Federal Board of Revenue (FBR), Regional Tax Office",
    location: "Abbottabad, Pakistan",
    role: "Frontend Developer & Networking Intern",
    type: "Internship",
    description:
      "Supported networking infrastructure operations and contributed to internal frontend development at a federal government office. Built responsive UIs with HTML, CSS, JavaScript, and React, and gained hands-on experience with networking, version control, and team collaboration. Recognized in a formal certificate for punctuality, professionalism, and consistent technical contribution.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Networking", "Git"],
    highlights: [
      "Responsive UI",
      "Networking Operations",
      "Version Control",
      "Formal Recognition",
    ],
    period: "Jan 2022 – Apr 2022",
  },
];
