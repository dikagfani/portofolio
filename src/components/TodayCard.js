"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import CardTitle from "./CardTitle";

const timeZone = "Asia/Jakarta";

export default function TodayCard({ title, location }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 60000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return (
  <div className="h-full rounded-3xl border border-foreground/15 p-6">
    <CardTitle icon={CalendarDays} text={title} />
    <p className="mt-6 text-sm text-muted">
      {now ? now.toLocaleDateString("id-ID", { weekday: "long", timeZone }) : "..."}
      </p>
      <p className="text-2xl font-bold">
        {now ? now.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone }) : "..."}
      </p>
      <p className="mt-2 text-sm text-muted">{location}</p>
  </div>
  );
}