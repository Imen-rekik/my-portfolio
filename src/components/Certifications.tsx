import { Award } from "lucide-react";
import { certifications, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import PhotoViewer from "@/components/PhotoViewer";

const Certifications = () => (
  <section id="certifications" className="relative overflow-hidden py-20">
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.certifications} />

      {certifications.length > 0 ? (
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => (
            <article
              key={`${certification.provider ?? "organisme"}-${certification.name}`}
              className="rounded-xl border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-card"
            >
              {certification.image && (
                <PhotoViewer
                  src={certification.image}
                  alt={`Visuel de la certification ${certification.name}`}
                  loading="lazy"
                  className="mb-5"
                  imageClassName="aspect-video w-full rounded-lg border border-border object-contain"
                />
              )}
              <Award aria-hidden="true" className="mb-4 text-primary" size={26} />
              <h3 className="font-semibold">{certification.name}</h3>
              {certification.provider && <p className="mt-2 text-sm text-muted-foreground">{certification.provider}</p>}
              {certification.date && <p className="mt-1 text-sm text-muted-foreground">{certification.date}</p>}
              {certification.description && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{certification.description}</p>
              )}
              {certification.topics && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {certification.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
              {certification.url && (
                <a className="mt-3 inline-block text-sm text-primary underline" href={certification.url}>
                  Vérifier la certification
                </a>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="mx-auto flex max-w-2xl items-center gap-4 rounded-xl border border-primary/25 bg-card p-6 text-muted-foreground">
          <Award className="shrink-0 text-primary" aria-hidden="true" size={26} />
          <p>Cette rubrique sera complétée lorsque les certifications à afficher auront été confirmées.</p>
        </div>
      )}
    </div>
  </section>
);

export default Certifications;
