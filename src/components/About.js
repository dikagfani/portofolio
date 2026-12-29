import Image from "next/image";
import { Download, GraduationCap } from "lucide-react";
import Reveal from "@/components/Reveal";
import { content } from "@/data/content";

const card = "h-full rounded-3xl border-2 border-foreground p-6";

export default function About() {
  const { about } = content;

  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-24">
      <Reveal>
        <h2 className="mb-10 text-5xl font-bold uppercase md:text-7xl">{about.title}</h2>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <div className={card}>
            <h3 className="text-2xl font-bold">{about.greeting}</h3>
            <p className="mt-4 text-muted">{about.bio}</p>
            <a href="/cv.pdf" download className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background">
              <Download className="size-4" /> {about.resume}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative h-full min-h-80 overflow-hidden rounded-3xl border-2 border-foreground">
            <Image src="/foto.png" alt={about.photoAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
          </div>
        </Reveal>

        <Reveal>
          <div className={card}>
            <GraduationCap />
            <p className="mt-6 text-sm text-muted">{about.education.campus}</p>
            <h3 className="text-xl font-bold">{about.education.major}</h3>
            <p className="mt-2 text-sm">{about.education.status}</p>
          </div>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.15}>
          <div className={card}>
            <h3 className="text-xl font-bold uppercase">Tech Stack</h3>
            {about.skills.map((group) => (
              <div key={group.category} className="mt-4">
                <p className="text-xs font-bold uppercase text-muted">{group.category}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-lg border border-foreground/20 px-3 py-1 text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}