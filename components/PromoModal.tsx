"use client";

import Image from "next/image";
import { Gift, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage, type Language } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { promotions, promotionsSettings } from "@/data/promotions";
import type { Promotion } from "@/types";

const STORAGE_PREFIX = "promo-modal-dismissed:";
const HOUR_MS = 60 * 60 * 1000;

const closeLabels: Record<Language, string> = {
  uk: "Закрити",
  ru: "Закрыть",
  pl: "Zamknij",
};

function isActive(promo: Promotion, now: number) {
  if (!promo.enabled) return false;
  if (promo.startsAt && now < new Date(promo.startsAt).getTime()) return false;
  if (promo.endsAt && now > new Date(promo.endsAt).getTime()) return false;
  return true;
}

function readDismissedAt(storageKey: string) {
  try {
    return Number(window.localStorage.getItem(storageKey)) || 0;
  } catch {
    return 0;
  }
}

function writeDismissedAt(storageKey: string) {
  try {
    window.localStorage.setItem(storageKey, String(Date.now()));
  } catch {
    // Сховище недоступне (приватний режим) — вікно просто з'явиться знову.
  }
}

function localize(promo: Promotion, language: Language): Promotion {
  if (language === "uk") return promo;
  return { ...promo, ...promo.translations?.[language] };
}

export function PromoModal() {
  const { language } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activePromos, setActivePromos] = useState<Promotion[]>([]);
  const [open, setOpen] = useState(false);

  const storageKey =
    STORAGE_PREFIX + activePromos.map((promo) => promo.id).join("|");

  useEffect(() => {
    if (!promotionsSettings.enabled) return;

    const timer = window.setTimeout(() => {
      const now = Date.now();
      const active = promotions.filter((promo) => isActive(promo, now));
      if (active.length === 0) return;

      const key = STORAGE_PREFIX + active.map((promo) => promo.id).join("|");
      const reshowAfterMs = promotionsSettings.reshowAfterHours * HOUR_MS;
      if (now - readDismissedAt(key) < reshowAfterMs) return;

      setActivePromos(active);
      setOpen(true);
    }, promotionsSettings.showDelayMs);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = useCallback(() => {
    writeDismissedAt(storageKey);
    setOpen(false);
  }, [storageKey]);

  if (!open || activePromos.length === 0) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="promo-modal-title"
      onClose={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-accent/30 bg-surface-elevated p-0 text-foreground shadow-2xl shadow-black/60 [color-scheme:dark] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label={closeLabels[language]}
        autoFocus
        className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div key={language} className="divide-y divide-border">
        {activePromos.map((promo, index) => (
          <PromoCard
            key={promo.id}
            promo={localize(promo, language)}
            isFirst={index === 0}
            onNavigate={() => dialogRef.current?.close()}
          />
        ))}
      </div>
    </dialog>
  );
}

function PromoCard({
  promo,
  isFirst,
  onNavigate,
}: {
  promo: Promotion;
  isFirst: boolean;
  onNavigate: () => void;
}) {
  const TitleTag = isFirst ? "h2" : "h3";

  return (
    <section className="p-5 sm:p-8">
      {promo.badge && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
          <Gift size={14} aria-hidden="true" />
          {promo.badge}
        </span>
      )}

      <TitleTag
        id={isFirst ? "promo-modal-title" : undefined}
        className="mt-3 pr-10 text-xl font-bold leading-tight sm:text-3xl"
      >
        {promo.title}
      </TitleTag>

      {promo.description && (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {promo.description}
        </p>
      )}

      {promo.images.length > 0 && (
        <div className="mt-5 flex items-center justify-center gap-2 sm:gap-4">
          {promo.images.map((image, index) => {
            const caption = promo.imageCaptions?.[index] ?? image.caption;
            const badge = promo.imageBadges?.[index] ?? image.badge;
            const isRemote = /^https?:\/\//i.test(image.src);

            return (
              <div key={`${image.src}-${index}`} className="contents">
                {index > 0 && (
                  <Plus
                    size={24}
                    className="shrink-0 text-accent"
                    aria-hidden="true"
                  />
                )}
                <figure className="min-w-0 flex-1">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      unoptimized={isRemote}
                      sizes="(max-width: 672px) 40vw, 260px"
                      className="object-contain p-2 sm:p-3"
                    />
                    {badge && (
                      <span className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground sm:text-xs">
                        {badge}
                      </span>
                    )}
                  </div>
                  {caption && (
                    <figcaption className="mt-2 text-center text-xs font-medium text-muted sm:text-sm">
                      {caption}
                    </figcaption>
                  )}
                </figure>
              </div>
            );
          })}
        </div>
      )}

      {promo.conditions && promo.conditions.length > 0 && (
        <ul className="mt-5 space-y-2">
          {promo.conditions.map((condition) => (
            <li
              key={condition}
              className="flex items-start gap-2 text-sm text-foreground"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              {condition}
            </li>
          ))}
        </ul>
      )}

      {promo.ctaText && (
        <Button
          href={promo.ctaHref ?? "#products"}
          size="lg"
          className="mt-6 w-full"
          onClick={onNavigate}
        >
          {promo.ctaText}
        </Button>
      )}
    </section>
  );
}
