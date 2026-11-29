import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { installationSteps } from "@/data/navigation-downloads";

export function NavigationDownloadInstructions() {
  return (
    <Container className="mt-12 sm:mt-16">
      <ScrollReveal>
        <h3 className="mb-6 text-[1.375rem] font-bold leading-tight tracking-tight text-foreground sm:mb-8 sm:text-3xl lg:text-4xl">
          Як завантажити та встановити навігацію
        </h3>
      </ScrollReveal>

      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {installationSteps.map((step, index) => (
          <li key={step.title} className="h-full">
            <ScrollReveal delay={index * 70} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface-elevated p-5 transition-colors duration-300 hover:border-accent/35 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-lg font-bold text-accent-foreground shadow-lg shadow-accent/15">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                      Етап {index + 1}
                    </p>
                    <h4 className="font-bold text-foreground">{step.title}</h4>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

                {step.image && (
                  <div className="relative mt-4 aspect-video overflow-hidden rounded-xl border border-border bg-surface">
                    <Image
                      src={step.image}
                      alt={step.imageAlt ?? step.title}
                      fill
                      sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc(50vw - 3rem), 30vw"
                      className="object-cover"
                    />
                  </div>
                )}

                {step.links && step.links.length > 0 && (
                  <div className="mt-4 border-t border-border pt-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Додаткові матеріали
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {step.links.map((link) => (
                        <li key={`${link.label}-${link.href}`}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                          >
                            {link.label}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </Container>
  );
}
