import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-border/70 bg-secondary/40 py-10" role="contentinfo">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
    <div className="container relative z-10 mx-auto flex flex-col items-center gap-5 px-4 text-center">
      <a href="#home" className="text-2xl font-bold">
        <span className="bg-gradient-primary bg-clip-text text-transparent">{profile.name}</span>
      </a>
      <p className="text-sm text-muted-foreground">
        Mathématiques appliquées et modélisation · École Nationale Supérieure d'Ingénieurs de Tunis
      </p>
      <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-border to-transparent" />
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a
        href="#home"
        className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary transition hover:bg-primary/20"
      >
        Retour en haut <ArrowUp size={16} aria-hidden="true" />
      </a>
    </div>
  </footer>
);

export default Footer;
