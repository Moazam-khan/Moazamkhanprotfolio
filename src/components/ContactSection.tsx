import Image from "next/image";
import { profile } from "@/data/profile";
import { whatsappHref } from "@/lib/contact";
import { Arrow, WhatsApp } from "./Icon";

export function ContactSection() {
  return (
    <section id="contact" className="contact-section container section-space">
      <div className="section-label">
        <span>
          <i />
          07 / The next chapter
        </span>
        <span>Let’s make it useful</span>
      </div>
      <div className="contact-content" data-reveal>
        <Image
          className="contact-avatar"
          src="/images/moazam-avatar.png"
          alt="Moazam Khan"
          width={120}
          height={131}
        />
        <p className="eyebrow">
          <span className="status-dot" /> Open to projects & conversations
        </p>
        <h2>
          Good software starts
          <br />
          with <em>a conversation.</em>
        </h2>
        <div className="contact-actions">
          <a
            className="button button-light"
            href={whatsappHref("en")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsApp /> Chat on WhatsApp
          </a>
          <a
            className="button"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact me on LinkedIn <Arrow />
          </a>
        </div>
        <a className="text-link contact-email" href={`mailto:${profile.email}`}>
          {profile.email} <Arrow />
        </a>
        <p>
          SaaS products, ERPNext, AI automation, or a custom mobile application.
          <br />
          Tell me what you’re working on.
        </p>
      </div>
    </section>
  );
}
