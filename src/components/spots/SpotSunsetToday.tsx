import { T } from "@/components/T";

/** Our own sunset clock. Hidden when the red-sunset widget already shows the time. */
export default function SpotSunsetToday({ sunset }: { sunset: string }) {
  return (
    <p className="mt-3 text-sm text-[var(--sand-muted)]">
      <T k="sunsetToday" />{" "}
      <time
        dateTime={sunset}
        className="font-medium tabular-nums text-[var(--sand)]"
      >
        {sunset}
      </time>
    </p>
  );
}
