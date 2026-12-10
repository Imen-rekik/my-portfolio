import { Sparkles } from "lucide-react";
import { profile, sectionCopy } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import PhotoViewer from "@/components/PhotoViewer";

const About = () => (
  <section id="about" className="relative overflow-hidden bg-secondary/20 py-20">
    <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
    <div className="container relative z-10 mx-auto px-4">
      <SectionHeading {...sectionCopy.about} />

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden="true" className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-primary/30 to-purple-500/30 blur-xl" />
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-3 shadow-card">
            <PhotoViewer
              src="/images/profile/imen-rekik.webp.png"
              alt="Portrait d'Imen Rekik"
              width="640"
              height="760"
              imageClassName="aspect-[4/5] w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Sparkles size={16} aria-hidden="true" />
            Élève ingénieure à l'École Nationale Supérieure d'Ingénieurs de Tunis
          </div>
          <h3 className="text-2xl font-semibold md:text-3xl">{profile.specialty}</h3>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {profile.introduction}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {profile.interests.map((interest) => (
              <div
                key={interest}
                className="flex items-center gap-3 rounded-xl border border-border bg-card/80 p-4 transition hover:border-primary/50 hover:shadow-card"
              >
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-purple-500" />
                <span className="text-sm text-foreground">{interest}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
