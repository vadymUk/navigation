import Image from "next/image";
import { Check, Layers3, Navigation, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavigationCodeForm } from "@/components/NavigationCodeForm";
import { NavigationDownloadInstructions } from "@/components/NavigationDownloadInstructions";
import { InstallationVideo } from "@/components/InstallationVideo";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  navigationDownloadFaq,
  navigationDownloadPackages,
  type NavigationDownloadPackageId,
} from "@/data/navigation-downloads";

const packageIcons: Record<NavigationDownloadPackageId, LucideIcon> = {
  "igo-navigation": Navigation,
  "sygic-truck": Truck,
  "full-group": Layers3,
};

export function NavigationDownloads() {
  return (
    <section id="downloads" className="section-padding bg-surface">
      <Container>
        <ScrollReveal>
          <SectionHeading
            title="Завантаження навігації"
            subtitle="Оберіть потрібний пакет навігаційних програм. Оплатіть його на рахунок 47-1020-4144-0000-6102-0246-6241 (PKO Bank, Польща, валюта PLN; рахунок у EURO: 38-1020-4144-0000-6002-0246-6258) або за номером телефону +48576222842. У призначенні платежу обов’язково вкажіть свій номер телефону Viber або WhatsApp (наприклад, +380XXXXXXXXX - Viber; +380XXXXXXXXX - WhatsApp). Після зарахування оплати власник сайту надішле код доступу до вибраного пакета на вказаний номер телефону. Введіть код доступу та завантажте готовий комплект для свого планшета. Далі дотримуйтеся інструкції зі встановлення пакета нижче та перегляньте відеоінструкцію на сайті або у TikTok @tirnavigation."
          />
        </ScrollReveal>

        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {navigationDownloadPackages.map((downloadPackage, index) => {
            const PackageIcon = packageIcons[downloadPackage.id];

            return (
              <ScrollReveal
                key={downloadPackage.id}
                delay={index * 100}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
                  <div className="relative aspect-[16/7] shrink-0 overflow-hidden bg-surface">
                    <Image
                      src={downloadPackage.image}
                      alt={downloadPackage.imageAlt}
                      fill
                      sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) calc(50vw - 2rem), 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/45 via-transparent to-background/25" />
                    <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-background/70 text-accent shadow-lg backdrop-blur-md">
                      <PackageIcon size={22} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-bold leading-tight text-foreground sm:text-2xl">
                      {downloadPackage.name}
                    </h3>
                    <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted">
                      {downloadPackage.description}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                        До пакета входить
                      </p>

                      <details className="group/list mt-2 rounded-xl border border-border/70 bg-surface px-3.5 py-3">
                        <summary className="cursor-pointer list-none text-sm font-medium text-foreground marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                          <span className="flex items-center justify-between gap-3">
                            Показати перелік програм
                            <span className="flex items-center gap-2 text-xs font-medium text-muted">
                              {downloadPackage.includedApps.length}
                              <span className="text-accent transition-transform group-open/list:rotate-180">
                                ↓
                              </span>
                            </span>
                          </span>
                        </summary>
                        <ul className="mt-3 space-y-2 border-t border-border pt-3">
                          {downloadPackage.includedApps.map((app) => (
                            <li
                              key={app}
                              className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                            >
                              <Check
                                size={16}
                                className="mt-0.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                              {app}
                            </li>
                          ))}
                        </ul>
                      </details>
                    </div>

                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-border/70 pt-4">
                      <span className="text-xs font-medium uppercase tracking-wide text-muted">
                        Ціна
                      </span>
                      <p className="text-right text-2xl font-extrabold leading-none text-accent sm:text-3xl">
                        {downloadPackage.price}{" "}
                        <span className="text-base font-bold">PLN</span>
                      </p>
                    </div>

                    <NavigationCodeForm packageId={downloadPackage.id} />
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <section
          aria-labelledby="navigation-download-faq-title"
          className="mt-12 sm:mt-16"
        >
          <ScrollReveal>
            <h3
              id="navigation-download-faq-title"
              className="mb-6 text-[1.375rem] font-bold leading-tight tracking-tight text-foreground sm:text-3xl"
            >
              Поширені запитання про завантаження
            </h3>
          </ScrollReveal>

          <div className="grid gap-3 md:grid-cols-2">
            {navigationDownloadFaq.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-border/70 bg-surface-elevated px-4 py-3"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    {item.question}
                  </h4>
                  <span
                    className="shrink-0 text-accent transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  >
                    ↓
                  </span>
                </summary>
                <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </Container>

      <NavigationDownloadInstructions />
      <InstallationVideo />
    </section>
  );
}
