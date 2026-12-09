import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const Contact = () => (
  <section id="contact" className="relative overflow-hidden py-20">
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.contact} />

      <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-7 text-center shadow-card md:p-10">
        <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground">
          Pour échanger au sujet de mes projets ou de mon parcours, vous pouvez me retrouver sur GitHub et LinkedIn.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-purple-600 px-5 py-3 font-medium text-primary-foreground transition hover:scale-[1.03] hover:shadow-glow"
          >
            <Github size={18} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-primary/50 px-5 py-3 font-medium text-primary transition hover:bg-primary/10"
          >
            <Linkedin size={18} aria-hidden="true" />
            LinkedIn
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
