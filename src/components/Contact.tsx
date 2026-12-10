import type { FormEvent } from "react";
import { Github, Linkedin, MapPin, Mail } from "lucide-react";
import { profile, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const fieldClassName =
  "w-full rounded-lg border border-border bg-background/70 px-4 py-3 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const Contact = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName"));
    const lastName = String(formData.get("lastName"));
    const senderEmail = String(formData.get("email"));
    const subject = String(formData.get("subject"));
    const message = String(formData.get("message"));
    const body = `Prénom : ${firstName}\nNom : ${lastName}\nEmail : ${senderEmail}\n\nMessage :\n${message}`;

    window.location.href = `mailto:${profile.links.email}?subject=${encodeURIComponent(
      `${subject} — ${firstName} ${lastName}`,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4">
        <SectionHeading {...sectionCopy.contact} />

        <div className="mx-auto max-w-5xl rounded-2xl border border-border bg-card/80 p-6 shadow-card md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" />
              Tunis, Tunisie
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
            >
              <Mail size={16} aria-hidden="true" />
              {profile.links.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
            >
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-first-name" className="mb-2 block text-sm font-medium">
                  Prénom <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  required
                  className={fieldClassName}
                />
              </div>
              <div>
                <label htmlFor="contact-last-name" className="mb-2 block text-sm font-medium">
                  Nom <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  required
                  className={fieldClassName}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="votre@email.com"
                required
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">
                Objet <span aria-hidden="true">*</span>
              </label>
              <select
                id="contact-subject"
                name="subject"
                defaultValue=""
                required
                className={fieldClassName}
              >
                <option value="" disabled>
                  Choisissez un objet
                </option>
                <option value="Stage ou opportunité professionnelle">Stage ou opportunité professionnelle</option>
                <option value="Collaboration technique">Collaboration technique</option>
                <option value="Projet">Projet</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Comment puis-je vous aider ?"
                required
                className={`${fieldClassName} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-primary to-purple-600 px-6 py-3 font-medium text-primary-foreground shadow-lg transition hover:scale-[1.01] hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              Envoyer
            </button>
            <p className="text-center text-xs text-muted-foreground">
              L’envoi ouvrira votre application de messagerie avec le message prérempli.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
