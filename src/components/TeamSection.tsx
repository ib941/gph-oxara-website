"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, GraduationCap, Briefcase, Award, Languages, ArrowUpRight, Compass } from "lucide-react";
import type { Dictionary } from "@/dictionaries/en";
import FadeUp from "./FadeUp";

type Member = Dictionary["team"]["members"][number];

export default function TeamSection({ team }: { team: Dictionary["team"] }) {
  const [selected, setSelected] = useState<Member | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  // Fallback light-dismiss for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        {team.members.map((member, idx) => (
          <FadeUp key={member.id} delay={idx * 0.07}>
            <article className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8E4] bg-white p-7 shadow-xs transition-all hover:border-[#1DB954] hover:shadow-md">
              <div>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[#0F2E2B] ring-2 ring-[#1DB954]/40">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1DB954]">
                      {member.entity}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#0A2220]">
                      {member.name}
                    </h2>
                    <p className="mt-0.5 text-sm font-semibold text-[#0F2E2B]">
                      {member.role}
                    </p>
                    <p className="mt-2 inline-block border-s-2 border-[#1DB954] ps-2.5 text-xs font-medium text-[#3A4A3F]">
                      {member.shortHighlight}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#3A4A3F]">
                  {member.shortBio}
                </p>
              </div>

              {member.fullProfile && (
                <div className="mt-6 border-t border-[#E2E8E4] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelected(member)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0A2220] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1DB954] hover:text-[#0A2220]"
                  >
                    <span>{team.viewProfile}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          </FadeUp>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setSelected(null)}
        aria-labelledby={selected ? `profile-title-${selected.id}` : undefined}
        className="m-auto max-h-[88vh] w-[min(92vw,48rem)] rounded-xl border border-[#E2E8E4] bg-white p-0 text-[#0A2220] shadow-2xl open:flex open:flex-col"
      >
        {selected && selected.fullProfile && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0A2220] px-6 py-6 text-white sm:px-8">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[#0F2E2B] ring-2 ring-[#1DB954]">
                  <Image
                    src={selected.image}
                    alt={selected.name}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
                    {selected.entity}
                  </p>
                  <h1
                    id={`profile-title-${selected.id}`}
                    className="mt-1 text-xl font-bold text-white sm:text-2xl"
                  >
                    {selected.name}
                  </h1>
                  <p className="text-sm text-white/80">{selected.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={team.closeProfile}
                className="rounded-md border border-white/20 p-2 text-white/80 transition-colors hover:border-[#1DB954] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6 space-y-7 sm:px-8">
              {selected.fullProfile.boardFocus && selected.fullProfile.boardFocus.length > 0 && (
                <section>
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{team.modalSections.boardFocus}</span>
                  </h2>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {selected.fullProfile.boardFocus.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[#E2E8E4] bg-[#F6F8F7] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#0A2220]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  {team.modalSections.summary}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3A4A3F]">
                  {selected.fullProfile.summary}
                </p>
              </section>

              <section>
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{team.modalSections.achievements}</span>
                </h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selected.fullProfile.achievements.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#E2E8E4] bg-[#F6F8F7] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#0A2220]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>{team.modalSections.experience}</span>
                </h2>
                <div className="mt-3 space-y-4">
                  {selected.fullProfile.experience.map((exp) => (
                    <div
                      key={`${exp.org}-${exp.title}`}
                      className="border-s-2 border-[#1DB954] ps-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0A2220]">
                          {exp.org}
                        </h3>
                        <span className="text-xs font-medium text-[#3A4A3F]">
                          {exp.meta}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#0F2E2B]">
                        {exp.title}
                      </p>
                      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#3A4A3F]">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="text-[#1DB954]" aria-hidden="true">
                              •
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>{team.modalSections.education}</span>
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#3A4A3F]">
                  {selected.fullProfile.education.map((edu) => (
                    <li key={edu} className="flex gap-2">
                      <span className="text-[#1DB954]" aria-hidden="true">
                        •
                      </span>
                      <span>{edu}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {selected.fullProfile.languages.length > 0 && (
                <section>
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                    <Languages className="h-4 w-4" aria-hidden="true" />
                    <span>{team.modalSections.languages}</span>
                  </h2>
                  <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-[#3A4A3F]">
                    {selected.fullProfile.languages.map((langItem) => (
                      <li key={langItem}>{langItem}</li>
                    ))}
                  </ul>
                </section>
              )}

              {selected.fullProfile.boardFocus && selected.fullProfile.boardFocus.length > 0 && (
                <section>
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{team.modalSections.boardFocus}</span>
                  </h2>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {selected.fullProfile.boardFocus.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[#E2E8E4] bg-[#F6F8F7] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#0A2220]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#1DB954]">
                  {team.modalSections.expertise}
                </h2>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {selected.fullProfile.expertise.map((area) => (
                    <div
                      key={area}
                      className="rounded border border-[#E2E8E4] px-3 py-2 text-xs font-semibold text-[#0A2220]"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
