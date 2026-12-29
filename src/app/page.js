import Badge from "@/components/Badge";
import Reveal from "@/components/Reveal";
import ThemeToggle from "@/components/ThemeToggle";
import { content } from "@/data/content";

const sections = ["About", "Projects", "Contact"];

export default function Home() {
  const {hero} = content;

  return (
    <main>
      <ThemeToggle />

      <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {hero.roles.map((role) => (
              <Badge key={role} text={role} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <h1 className="text-6xl font-bold tracking-tighter md:text-9xl">{hero.name}</h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="max-w-md text-muted">{hero.tagline}</p>
        </Reveal>
      </section>

      {sections.map((title) => (
        <section key={title} id={title.toLowerCase()} className="flex min-h-screen items-center justify-center px-4">

          <Reveal>
            <h2 className="text-5xl font-bold uppercase">{title}</h2>
          </Reveal>
        </section>
      ))}
    </main>
  )
}