import type { Locale } from "@/lib/locales";
import { Arrow } from "./Icon";

const content = {
  en: {
    label: "Client systems",
    title: "Business software,",
    emphasis: "shaped around the way teams work.",
    description:
      "Selected SaaS and ERP work where product design, business logic, compliance, and automation need to work together.",
    projects: [
      {
        name: "Valeurx",
        type: "Cloud ERP & accounting",
        description:
          "Customized product design and business logic for a bilingual Saudi ERP, including ZATCA Phase 2 e-invoicing workflows and AI-assisted experiences for different client needs.",
        tags: ["SaaS", "ERP", "ZATCA", "AI"],
        href: "https://hisabvaleurx.com/en",
        cta: "Visit Valeurx",
      },
      {
        name: "BITEX ERP",
        type: "ERP platform",
        description:
          "Custom interface and workflow logic for an ERP product, with ZATCA integration and AI chatbot capabilities tailored for companies and their clients.",
        tags: ["ERP", "Custom logic", "ZATCA", "AI chatbot"],
        href: "https://bitex-erp.com/en",
        cta: "Visit BITEX ERP",
      },
      {
        name: "Qadwan",
        type: "Business SaaS",
        description:
          "A SaaS experience for a company, designed to make its digital service easier to understand, use, and grow.",
        tags: ["SaaS", "Product design", "Web platform"],
        href: "https://qadwan.com/",
        cta: "Visit Qadwan",
      },
    ],
  },
  ar: {
    label: "أنظمة العملاء",
    title: "برمجيات أعمال،",
    emphasis: "مصممة لتناسب طريقة عمل الفرق.",
    description:
      "نماذج مختارة من أعمال SaaS وERP حيث يعمل تصميم المنتج والمنطق التجاري والامتثال والأتمتة معًا.",
    projects: [
      {
        name: "Valeurx",
        type: "نظام ERP ومحاسبة سحابي",
        description:
          "تخصيص تصميم المنتج والمنطق التجاري لنظام ERP سعودي ثنائي اللغة، مع تدفقات الفوترة الإلكترونية المتوافقة مع المرحلة الثانية من ZATCA وتجارب مدعومة بالذكاء الاصطناعي لاحتياجات عملاء مختلفة.",
        tags: ["SaaS", "ERP", "ZATCA", "ذكاء اصطناعي"],
        href: "https://hisabvaleurx.com/en",
        cta: "زيارة Valeurx",
      },
      {
        name: "BITEX ERP",
        type: "منصة ERP",
        description:
          "تخصيص الواجهات ومنطق سير العمل لمنصة ERP، مع تكامل ZATCA وإمكانات روبوت محادثة بالذكاء الاصطناعي للشركات وعملائها.",
        tags: ["ERP", "منطق مخصص", "ZATCA", "روبوت محادثة"],
        href: "https://bitex-erp.com/en",
        cta: "زيارة BITEX ERP",
      },
      {
        name: "Qadwan",
        type: "منصة SaaS للأعمال",
        description:
          "تجربة SaaS لشركة، صُممت لتجعل خدمتها الرقمية أوضح وأسهل استخدامًا وقابلة للنمو.",
        tags: ["SaaS", "تصميم المنتج", "منصة ويب"],
        href: "https://qadwan.com/",
        cta: "زيارة Qadwan",
      },
    ],
  },
} satisfies Record<Locale, {
  label: string;
  title: string;
  emphasis: string;
  description: string;
  projects: {
    name: string;
    type: string;
    description: string;
    tags: string[];
    href: string;
    cta: string;
  }[];
}>;

export function ClientSystems({ locale = "en" }: { locale?: Locale }) {
  const copy = content[locale];

  return (
    <section
      id="client-systems"
      className="container section-space client-systems"
      aria-labelledby="client-systems-title"
    >
      <div className="section-label">
        <span><i /> {copy.label}</span>
        <span>{locale === "ar" ? "نماذج مختارة من أعمال العملاء" : "Selected client work"}</span>
      </div>
      <div className="client-systems-intro" data-reveal>
        <h2 id="client-systems-title">
          {copy.title}
          <br />
          <em>{copy.emphasis}</em>
        </h2>
        <p>{copy.description}</p>
      </div>
      <div className="client-systems-grid">
        {copy.projects.map((project, index) => (
          <article key={project.name} data-reveal>
            <div className="client-system-topline">
              <span className="eyebrow accent">0{index + 1}</span>
              <span className="eyebrow muted">{project.type}</span>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul aria-label={`${project.name} capabilities`}>
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
              {project.cta} <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
