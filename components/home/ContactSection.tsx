"use client";

import { useState } from "react";
import { homeContent } from "@/lib/content/home";
import { siteConfig } from "@/lib/content/site";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

export function ContactSection() {
  const { contact } = homeContent;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("first-name") ?? "");
    const lastName = String(data.get("last-name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(
      `Contact from ${firstName} ${lastName}`.trim(),
    );
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
    );

    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <Section id="contact" variant="accent">
      <div className="grid gap-16 lg:grid-cols-2">
        <ScrollReveal>
          <div className="rule-accent" />
          <h2 className="mt-6 text-h2 text-accent-dark">{contact.title}</h2>
          <p className="mt-4 text-body-lg text-foreground/80">{contact.subtitle}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="border border-rule p-8 sm:p-10">
            <h3 className="text-h4 text-accent-dark">{contact.formTitle}</h3>

            {submitted ? (
              <p className="mt-8 border-l border-accent py-2 pl-4 text-body text-foreground">
                {contact.successMessage}
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="first-name" className="text-caption text-foreground/50">
                      First Name
                    </label>
                    <input
                      id="first-name"
                      name="first-name"
                      type="text"
                      placeholder="First Name"
                      className="input-line mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="text-caption text-foreground/50">
                      Last Name
                    </label>
                    <input
                      id="last-name"
                      name="last-name"
                      type="text"
                      placeholder="Last Name"
                      className="input-line mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="text-caption text-foreground/50">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    className="input-line mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="text-caption text-foreground/50">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Phone"
                    className="input-line mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-caption text-foreground/50">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Type your message here..."
                    className="input-line mt-1 resize-y"
                  />
                </div>

                <Button type="submit">Submit</Button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
