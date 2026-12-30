import Image from "next/image";
import Reveal from "@/components/Reveal";
import TodayCard from "@/components/TodayCard";
import { content } from "@/data/content";
import { Database, Download, GraduationCap, Layers, Zap } from "lucide-react";
import { FaCss3Alt, FaFigma, FaGitAlt, FaGithub, FaHtml5, FaJs, FaPhp, FaReact } from "react-icons/fa6";
import { SiDart, SiFlutter, SiFramer, SiLaravel, SiNextdotjs, SiTailwindcss } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import CardTitle from "@/components/CardTitle";

const icons = {
  JavaScript: FaJs,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  SQL: Database,
  PHP: FaPhp,
  Dart: SiDart,
  React: FaReact,
  "Next.js": SiNextdotjs,
  Laravel: SiLaravel,
  "Tailwind CSS": SiTailwindcss,
  Flutter: SiFlutter,
  "Framer Motion": SiFramer,
  Git: FaGitAlt,
  Github: FaGithub,
  "VS Code": VscVscode,
  Figma: FaFigma,
  "Thunder Client": Zap,
};

const card = "h-full rounded-3xl border border-foreground/15 p-6";

export default function About() {
  const { about } = content;

  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-24">
      <Reveal>
        <h2 className="mb-10 text-5xl font-bold uppercase md:text-7xl">{about.title}</h2>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        <Reveal className="md:row-span-2">
          <div className="relative h-full min-h-96 overflow-hidden rounded-3xl border border-foreground/15">
            <Image src="/foto.png" alt={about.photoAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
          </div>
        </Reveal>

        <Reveal className="md:col-span-2">
          <div className={card}>
            <h3 className="text-2xl font-bold">{about.greeting}</h3>
            <p className="mt-4 text-muted">{about.bio}</p>
            <a href="/cv.pdf" download className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background">
              <Download className="size-4" /> {about.resume}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className={card}>
            <CardTitle icon={GraduationCap} text={about.education.title} />
            <p className="mt-6 text-sm text-muted">{about.education.campus}</p>
            <p className="text-2xl font-bold">{about.education.major}</p>
            <p className="mt-2 text-sm text-muted">{about.education.status}</p>          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <TodayCard {...about.today} />
        </Reveal>

        <Reveal className="md:col-span-3">
          <div className={card}>
            <CardTitle icon={Layers} text="Tech Stack" />
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {about.skills.map((group) => (
                <div key={group.category} className="rounded-2xl bg-foreground/5 p-4">
                  <p className="text-xs font-bold uppercase text-muted">{group.category}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const Icon = icons[item];
                      return (
                        <li key={item} className="flex items-center gap-2 rounded-xl border border-foreground/15 bg-background px-3 py-2 text-sm">
                          {Icon && <Icon className="size-4" />}
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}