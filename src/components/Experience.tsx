import { BriefcaseBusiness, CalendarDays } from "lucide-react";
import { experience, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import PhotoViewer from "@/components/PhotoViewer";

const Experience = () => (
  <section id="experience" className="relative overflow-hidden py-20">
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.experience} />

      <div className="relative mx-auto max-w-4xl space-y-6 before:absolute before:bottom-4 before:left-6 before:top-4 before:hidden before:w-px before:bg-gradient-to-b before:from-primary before:to-purple-500/20 md:before:block">
        {experience.map((item) => (
          <article
            key={item.organization}
            className="group relative overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/50 hover:shadow-glow md:ml-14"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 transition group-hover:opacity-100" />
            <span aria-hidden="true" className="absolute -left-[2.4rem] top-8 hidden h-4 w-4 rounded-full border-4 border-background bg-primary shadow-glow md:block" />
            <div className="relative z-10 p-6 md:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <BriefcaseBusiness aria-hidden="true" size={22} />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-primary">{item.organization}</h3>
                    <p className="mt-1 text-foreground">{item.role}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-sm text-primary">
                  <CalendarDays aria-hidden="true" size={15} />
                  {item.period}
                </span>
              </div>
              <p className="mt-5 leading-relaxed text-muted-foreground">{item.description}</p>
              <h4 className="mt-5 font-semibold text-foreground">Missions et réalisations</h4>
              <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                {item.missions.map((mission) => (
                  <li key={mission}>{mission}</li>
                ))}
              </ul>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Environnement technique : </span>
                {item.technicalEnvironment}
              </p>
              <h4 className="mt-5 font-semibold text-foreground">Attestation de stage</h4>
              <PhotoViewer
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="mt-2"
                imageClassName="aspect-video w-full rounded-lg border border-border object-contain"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
