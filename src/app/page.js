import Badge from "@/components/Badge";
import ThemeToggle from "@/components/ThemeToggle";

const roles = ["Sistem Informasi", "Web Developer", "UI/UX"];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <ThemeToggle />
      <div className="flex flex-wrap justify-center gap-3">
        {roles.map((role) => (
          <Badge key={role} text={role} />
        ))}
      </div>
      <h1 className="text-6xl font-bold tracking-tighter md:text-9xl">Halo, ini Portofolio</h1>
      <p className="max-w-md text-muted">Mahasiswa Sistem Informasi</p>
    </main>
  )
}