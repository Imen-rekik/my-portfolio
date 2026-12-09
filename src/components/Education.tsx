import { CalendarDays, GraduationCap } from "lucide-react";
import { education, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const Education = () => (
  <section id="education" className="relative overflow-hidden bg-secondary/20 py-20">
    <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.education} />

      <div className="mx-auto max-w-4xl space-y-5">
        {education.map((item) => (
          <article
            key={item.institution}
            className="group rounded-xl border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-card md:p-7"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-gradient-to-br from-primary/20 to-purple-500/10 text-primary transition group-hover:scale-105">
                <GraduationCap aria-hidden="true" size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold transition group-hover:text-primary">{item.institution}</h3>
                <p className="mt-1 text-muted-foreground">{item.program}</p>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border bg-secondary/70 px-3 py-1.5 text-sm text-muted-foreground">
                <CalendarDays aria-hidden="true" size={15} />
                {item.period}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
