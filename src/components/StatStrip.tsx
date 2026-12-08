import type { Dictionary } from "@/dictionaries/en";
import FadeUp from "./FadeUp";

export default function StatStrip({ stats }: { stats: Dictionary["home"]["stats"] }) {
  return (
    <section className="border-y border-white/10 bg-[#0F2E2B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <FadeUp
              key={stat.value}
              delay={idx * 0.06}
              className="border-s-2 border-[#1DB954] ps-5"
            >
              <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-white/75">
                {stat.label}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
