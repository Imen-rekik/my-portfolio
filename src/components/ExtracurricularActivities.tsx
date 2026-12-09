import { CalendarDays, Code2, Handshake, Users } from "lucide-react";
import { activities, activityGallery, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import PhotoViewer from "@/components/PhotoViewer";

const activityIcons = [Users, Handshake, Code2, Users];

const ExtracurricularActivities = () => (
  <section id="extracurricular" className="relative overflow-hidden bg-secondary/20 py-20">
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.extracurricular} />

      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {activities.map((activity, index) => {
          const Icon = activityIcons[index % activityIcons.length];
          return (
            <article
              key={activity.name}
              className="group overflow-hidden rounded-xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-card"
            >
              {activity.image && (
                <PhotoViewer
                  src={activity.image}
                  alt={activity.imageAlt ?? `Photo de l'engagement ${activity.name}`}
                  loading="lazy"
                  className="w-full"
                  imageClassName="aspect-video w-full object-cover"
                />
              )}
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-gradient-to-br from-primary/20 to-purple-500/10 text-primary transition group-hover:scale-105">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold transition group-hover:text-primary">{activity.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{activity.role}</p>
                    {activity.detail && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{activity.detail}</p>
                    )}
                    {activity.skills && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {activity.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs text-primary"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    )}
                    {activity.period && (
                      <p className="mt-3 inline-flex items-center gap-2 text-xs text-primary">
                        <CalendarDays aria-hidden="true" size={14} />
                        {activity.period}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-16 max-w-6xl">
        <div className="mb-7 text-center">
          <h3 className="text-2xl font-semibold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Galerie d'activités</span>
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">Quelques moments de mes activités et de mon parcours.</p>
        </div>
        <div className="grid auto-rows-[150px] grid-cols-2 gap-4 md:auto-rows-[190px] md:grid-cols-4">
          {activityGallery.map((photo, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/50 hover:shadow-card ${
                index === 0 ? "row-span-2" : index === 3 ? "md:col-span-2" : ""
              }`}
            >
              <PhotoViewer
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full"
                imageClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExtracurricularActivities;
