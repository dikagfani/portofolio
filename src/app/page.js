import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import About from "@/components/About";

const sections = ["Projects", "Contact"];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        {sections.map((title) => (
          <section key={title} id={title.toLowerCase()} className="flex min-h-screen items-center justify-center">
            <Reveal>
              <h2 className="text-5xl font-bold uppercase">{title}</h2>
            </Reveal>
          </section>
        ))}
      </main>
    </>
  );
}