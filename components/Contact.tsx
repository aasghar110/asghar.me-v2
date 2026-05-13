"use client";

import { useState, type FormEvent } from "react";
import { MailIcon, LinkedInIcon, GitHubIcon, WhatsAppIcon } from "@/lib/icons";

type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

interface Channel {
  ico: IconComponent;
  label: string;
  val: string;
  href: string;
}

const channels: Channel[] = [
  {
    ico: MailIcon,
    label: "Email",
    val: "aasghar5445@gmail.com",
    href: "mailto:aasghar5445@gmail.com",
  },
  {
    ico: LinkedInIcon,
    label: "LinkedIn",
    val: "/in/asghar110",
    href: "https://linkedin.com/in/asghar110",
  },
  {
    ico: GitHubIcon,
    label: "GitHub",
    val: "/aasghar110",
    href: "https://github.com/aasghar110",
  },
  {
    ico: WhatsAppIcon,
    label: "WhatsApp",
    val: "+92 345 6173681",
    href: "https://wa.me/923456173681",
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <section id="contact" className="contact">
      <div
        className="section-label reveal"
        style={{ justifyContent: "center", display: "inline-flex" }}
      >
        Contact · 006
      </div>
      <h2 className="reveal delay-1">
        Got a project?
        <em>Let&apos;s talk.</em>
      </h2>
      <p className="contact-sub reveal delay-2">
        Open to senior engineering roles and freelance contracts. Response within
        24 hours, usually faster.
      </p>
      <form className="contact-form reveal delay-3" onSubmit={submit}>
        <div className="field-row">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Your name" required />
            <span className="underline" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@company.com"
              required
            />
            <span className="underline" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="msg">Project Brief</label>
          <textarea
            id="msg"
            rows={4}
            placeholder="A few lines about what you're building..."
            required
          />
          <span className="underline" />
        </div>
        <button
          type="submit"
          className={`send-btn ${sent ? "is-sent" : ""}`}
        >
          <span>{sent ? "Message Sent" : "Send Message"}</span>
          <span className="arrow">{sent ? "\u2713" : "\u2192"}</span>
        </button>
      </form>
      <div className="contact-channels reveal delay-4">
        {channels.map((c) => {
          const Icon = c.ico;
          return (
            <a
              key={c.label}
              href={c.href}
              className="channel"
              target="_blank"
              rel="noreferrer"
            >
              <span className="ico">
                <Icon />
              </span>
              <span className="label">{c.label}</span>
              <span className="val">{c.val}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
