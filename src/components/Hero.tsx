import { ArrowDown, ArrowRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";

const GmailIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
    <path d="M4 7v11" fill="none" stroke="#4285F4" strokeLinecap="round" strokeWidth="2" />
    <path d="M20 7v11" fill="none" stroke="#34A853" strokeLinecap="round" strokeWidth="2" />
    <path d="M4 17.5h16" fill="none" stroke="#FBBC04" strokeLinecap="round" strokeWidth="2" />
    <path d="m4 7 8 6 8-6" fill="none" stroke="#EA4335" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

const Hero = () => (
  <header
    id="home"
    className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-24 text-center"
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-background" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
    <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
    <div aria-hidden="true" className="pointer-events-none absolute left-[15%] top-1/4 h-16 w-16 rotate-12 rounded-xl border border-primary/30 bg-primary/5 motion-safe:animate-float" />
    <div aria-hidden="true" className="pointer-events-none absolute bottom-1/4 right-[18%] h-20 w-20 rounded-full border border-purple-400/30 motion-safe:animate-float" />

    <div className="container relative z-10 mx-auto max-w-4xl">
      <p className="mb-5 inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
        École Nationale Supérieure d'Ingénieurs de Tunis <span className="mx-2 text-muted-foreground" aria-hidden="true">·</span>
        Depuis 2025
      </p>
      <h1 className="text-5xl font-bold leading-tight md:text-7xl">
        <span className="bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent motion-safe:animate-gradient">
          {profile.name}
        </span>
      </h1>
      <p className="mt-5 text-xl font-medium text-foreground md:text-2xl">
        {profile.title}
      </p>
      <p className="mt-2 text-lg text-muted-foreground">{profile.specialty}</p>
      <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
        {profile.introduction}
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-purple-600 px-6 py-3 font-medium text-primary-foreground shadow-lg transition hover:scale-[1.03] hover:shadow-glow"
        >
          Découvrir mes projets <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-primary/50 px-6 py-3 font-medium text-primary transition hover:bg-primary/10"
        >
          Me contacter
        </a>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Profil GitHub d'Imen Rekik (nouvel onglet)"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
        >
          <Github aria-hidden="true" />
        </a>
        <a
          href={`mailto:${profile.links.email}`}
          aria-label={`Envoyer un e-mail à ${profile.links.email}`}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 text-sm text-muted-foreground transition hover:border-primary/50 hover:text-primary"
        >
          <GmailIcon />
          <span>{profile.links.email}</span>
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Profil LinkedIn d'Imen Rekik (nouvel onglet)"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
        >
          <Linkedin aria-hidden="true" />
        </a>
      </div>
    </div>

    <a
      href="#about"
      className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-primary"
    >
      Défiler <ArrowDown size={18} aria-hidden="true" />
    </a>
  </header>
);

export default Hero;
