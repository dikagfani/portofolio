export default function Badge({text}) {
  return (
    <span className="rounded-full border-2 border-foreground px-5 py-2 text-sm font-bold uppercase shadow-[3px_3px_0_var(--foreground)]">
      {text}
    </span>
  )
}