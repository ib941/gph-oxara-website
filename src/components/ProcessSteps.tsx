import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import FadeUp from "./FadeUp";

export default function ProcessSteps({
  steps,
  dark = true,
}: {
  steps: Dictionary["home"]["process"]["steps"];
  dark?: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {steps.map((item, idx) => (
        <FadeUp key={item.step} delay={idx * 0.05} className="relative flex flex-col">
          <div
            className={`flex h-full flex-col rounded-lg border p-5 transition-colors ${
              dark
                ? "border-white/10 bg-[#0F2E2B]/80 text-white hover:border-[#1DB954]/60"
                : "border-[#E2E8E4] bg-white text-[#0A2220] hover:border-[#1DB954]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.18em] text-[#22C55E]">
                {item.step}
              </span>
              {idx < steps.length - 1 && (
                <ArrowRight
                  className={`hidden h-4 w-4 lg:block rtl:rotate-180 ${
                    dark ? "text-white/30" : "text-[#3A4A3F]/40"
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
            <h3
              className={`mt-4 text-base font-bold ${
                dark ? "text-white" : "text-[#0A2220]"
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                dark ? "text-white/75" : "text-[#3A4A3F]"
              }`}
            >
              {item.description}
            </p>
          </div>
        </FadeUp>
      ))}
    </div>
  );
}
