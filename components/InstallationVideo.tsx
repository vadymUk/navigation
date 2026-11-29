import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { VideoPlaceholder } from "@/components/ui/VideoPlaceholder";
import { installationVideoConfig } from "@/data/navigation-downloads";

const youtubeVideoIdPattern = /^[A-Za-z0-9_-]{11}$/;

export function InstallationVideo() {
  const { youtubeVideoId } = installationVideoConfig;
  const hasValidVideoId = youtubeVideoIdPattern.test(youtubeVideoId);

  return (
    <Container className="mt-8 sm:mt-10">
      <ScrollReveal>
        <div className="mx-auto max-w-3xl">
          <h3 className="mb-4 text-center text-lg font-bold text-foreground sm:text-xl">
            Відеоінструкція з встановлення навігації
          </h3>

          {hasValidVideoId ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/20">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}`}
                title="Відеоінструкція з встановлення навігації"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          ) : (
            <VideoPlaceholder message="Відеоінструкція незабаром буде доступна" />
          )}
        </div>
      </ScrollReveal>
    </Container>
  );
}
