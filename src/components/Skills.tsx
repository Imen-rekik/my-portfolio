import { Brain, ChartLine, Code2, Languages, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { sectionCopy, skills } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const skillIcons: Record<string, LucideIcon> = {
  code: Code2,
  chart: ChartLine,
  brain: Brain,
  sparkles: Sparkles,
  tools: Wrench,
  languages: Languages,
};

const Skills = () => (
  <section id="skills" className="relative overflow-hidden py-20">
    <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.skills} />

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => {
          const Icon = skillIcons[category.icon];
          return (
            <article
              key={category.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-gradient-to-br from-primary/20 to-purple-500/10 text-primary transition group-hover:scale-105">
                    <Icon aria-hidden="true" size={23} />
                  </span>
                  <h3 className="text-lg font-semibold transition group-hover:text-primary">{category.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-secondary/70 px-3 py-1.5 text-sm text-foreground transition hover:border-primary/50 hover:bg-primary/10"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
