import type { Metadata } from "next";
import { BookOpenText, FileText, Lightbulb, PenLine, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { sharedOpenGraphImage } from "@/lib/metadata";
import { PROFILE } from "@/lib/profile";

/** Metadata for the publication page. */
export const metadata: Metadata = {
  title: "Publication",
  description: "Publication updates, research notes, and writing by Segun Badmus.",
  alternates: {
    canonical: "/publication",
  },
  openGraph: {
    type: "website",
    url: "/publication",
    title: `Publication - ${PROFILE.name}`,
    description: "Publication updates, research notes, and writing by Segun Badmus.",
    images: [sharedOpenGraphImage],
  },
};

const publicationThemes = [
  {
    title: "Applied AI",
    description: "Practical notes on machine learning systems, evaluation, and production use.",
    Icon: Lightbulb,
  },
  {
    title: "Technical Writing",
    description: "Clear explanations of engineering patterns, experiments, and lessons learned.",
    Icon: PenLine,
  },
  {
    title: "Research Notes",
    description: "Concise updates from active reading, prototypes, and ongoing exploration.",
    Icon: FileText,
  },
] as const;

/**
 * Renders the publication placeholder page.
 *
 * @returns Publication page element.
 */
export default function PublicationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
      <section className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-4 bg-primary/10">
            <Sparkles className="mr-2 h-3 w-3 text-primary" aria-hidden="true" />
            Publication
          </Badge>
          <h1 className="text-balance text-4xl font-bold md:text-6xl">Publication</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Publications will be updated here soon. This space is reserved for research notes,
            articles, and long-form technical writing as they become ready to share.
          </p>
        </div>

        <Card className="mx-auto mt-14 max-w-4xl overflow-hidden border-primary/10 bg-card/50 p-8 backdrop-blur-xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BookOpenText className="h-8 w-8" aria-hidden="true" />
            </div>
            <div className="space-y-3 text-left">
              <h2 className="text-balance text-2xl font-semibold">Writing In Progress</h2>
              <p className="text-muted-foreground">
                The publication list is being curated with care. Future entries will include
                readable summaries, source links where available, and the context needed to
                understand each piece quickly.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {publicationThemes.map(({ title, description, Icon }) => (
              <div key={title} className="rounded-lg border border-border/70 bg-background/60 p-5">
                <Icon className="mb-4 h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="text-balance font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
