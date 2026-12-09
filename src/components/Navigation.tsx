import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigationItems, profile } from "@/data/portfolio";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 24);
      const current = [...navigationItems]
        .reverse()
        .find(({ id }) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= 140;
        });

      if (current) setActiveSection(current.id);
    };

    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    return () => window.removeEventListener("scroll", updateNavigation);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <nav
      aria-label="Navigation principale"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-border/70 bg-background/95 shadow-glow backdrop-blur-md"
          : "border-transparent bg-background/30 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a
          href="#home"
          onClick={closeMenu}
          aria-label={`Accueil — ${profile.name}`}
          className="rounded-md border border-primary/30 bg-gradient-to-br from-primary/20 to-purple-500/10 px-3 py-1.5 text-xl font-bold text-primary transition hover:border-primary/70 hover:shadow-glow"
        >
          IR
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`rounded-md px-2.5 py-2 text-sm transition-colors ${
                activeSection === item.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition hover:border-primary/60 hover:text-primary lg:hidden"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          aria-controls="navigation-mobile"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="navigation-mobile" className="border-t border-border bg-background/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="container mx-auto grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                aria-current={activeSection === item.id ? "location" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  activeSection === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
