import { BookOpen, Check, Clock, Moon, Radio, ScrollText } from "lucide-react";
import type { ProjectVisualKind } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const QR_SIZE = 11;

/** Deterministic QR-style pattern: three finder squares plus scattered modules. */
function isQrCellOn(row: number, col: number) {
  const corners: readonly (readonly [number, number])[] = [
    [0, 0],
    [0, QR_SIZE - 3],
    [QR_SIZE - 3, 0],
  ];
  for (const [r0, c0] of corners) {
    const r = row - r0;
    const c = col - c0;
    if (r >= 0 && r <= 2 && c >= 0 && c <= 2) return true;
  }
  return (row * 7 + col * 13 + row * col) % 3 === 0;
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[11.5rem] rounded-[2rem] border border-border bg-background p-2 shadow-card sm:w-[13rem]">
      <div className="absolute left-1/2 top-3.5 h-1.5 w-12 -translate-x-1/2 rounded-full bg-muted" />
      <div className="flex aspect-[9/17] flex-col overflow-hidden rounded-[1.5rem] bg-card px-4 pb-4 pt-8">
        {children}
      </div>
    </div>
  );
}

function AttendanceScreen() {
  const cells = Array.from({ length: QR_SIZE * QR_SIZE }, (_, i) =>
    isQrCellOn(Math.floor(i / QR_SIZE), i % QR_SIZE),
  );
  return (
    <PhoneFrame>
      <p className="eyebrow text-[0.55rem] text-muted-foreground">Session check-in</p>
      <p className="mt-1 font-display text-sm font-medium">Scan to attend</p>
      <div className="relative mt-4 rounded-xl bg-foreground p-2.5">
        <div className="grid grid-cols-11 gap-[2px]">
          {cells.map((on, i) => (
            <span
              key={i}
              className={cn("aspect-square rounded-[1px]", on ? "bg-background" : "bg-transparent")}
            />
          ))}
        </div>
        <span className="absolute inset-x-2 top-1/2 h-0.5 rounded-full bg-primary shadow-glow" />
      </div>
      <ul className="mt-auto space-y-1.5">
        {[0, 1].map((n) => (
          <li key={n} className="flex items-center gap-2 rounded-lg bg-muted px-2.5 py-2">
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
            <span
              className={cn("h-1.5 rounded-full bg-muted-foreground/40", n === 0 ? "w-16" : "w-10")}
            />
          </li>
        ))}
      </ul>
    </PhoneFrame>
  );
}

function IslamiScreen() {
  const tiles = [
    { Icon: BookOpen, label: "Quran" },
    { Icon: ScrollText, label: "Hadith" },
    { Icon: Clock, label: "Prayer" },
    { Icon: Radio, label: "Radio" },
  ] as const;
  return (
    <PhoneFrame>
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-medium">Islami</p>
        <Moon className="size-4 text-primary" />
      </div>
      <div className="mx-auto mt-5 grid size-24 place-items-center rounded-full border-2 border-primary/30 border-t-primary">
        <div className="text-center">
          <p className="font-display text-2xl font-medium leading-none">33</p>
          <p className="eyebrow mt-1 text-[0.5rem] text-muted-foreground">Tasbeeh</p>
        </div>
      </div>
      <ul className="mt-auto grid grid-cols-2 gap-1.5">
        {tiles.map(({ Icon, label }) => (
          <li key={label} className="flex items-center gap-1.5 rounded-lg bg-muted px-2 py-2">
            <Icon className="size-3.5 shrink-0 text-primary" />
            <span className="truncate text-[0.65rem] text-foreground">{label}</span>
          </li>
        ))}
      </ul>
    </PhoneFrame>
  );
}

/** Stylised illustration of a project's main screen (not a real screenshot). */
export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-full min-h-[22rem] place-items-center overflow-hidden rounded-2xl border border-border bg-surface p-8"
    >
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary opacity-20 blur-3xl" />
      <div className="relative transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg]">
        {kind === "attendance" ? <AttendanceScreen /> : <IslamiScreen />}
      </div>
    </div>
  );
}
