export default function CardTitle({icon: Icon, text}) {
  return (
    <h3 className="flex items-center gap-2 font-bold uppercase text-foreground">
      <Icon className="size-5" /> {text}
    </h3>
  )
}