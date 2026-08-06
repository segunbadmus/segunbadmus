import type { Metadata } from "next";
import {
  BriefcaseBusiness,
  ExternalLink,
  Mail,
  MapPin,
  SquareCode,
  type LucideIcon,
} from "lucide-react";
import { sharedOpenGraphImage } from "@/lib/metadata";
import { PROFILE } from "@/lib/profile";

const contactLinks: {
  title: string;
  label: string;
  href: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "GitHub",
    label: "@Badmus306",
    href: "https://github.com/Badmus306",
    Icon: SquareCode,
  },
  {
    title: "LinkedIn",
    label: "Segun Badmus",
    href: PROFILE.socialUrls.linkedin,
    Icon: BriefcaseBusiness,
  },
  {
    title: "Email",
    label: "badmus.segun@ymail.com",
    href: "mailto:badmus.segun@ymail.com",
    Icon: Mail,
  },
];

/** Metadata for the contact page. */
export const metadata: Metadata = {
  title: "Contact",
  description: "Connect with Segun Badmus through social platforms and email.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "/contact",
    title: `Contact | ${PROFILE.name}`,
    description: "Connect with Segun Badmus through social platforms and email.",
    images: [sharedOpenGraphImage],
  },
};

/**
 * Contact page component displaying social contact cards.
 * @returns The rendered contact page with social contact links.
 */
export default function ContactPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-10 text-center sm:px-6 lg:px-8">
          <h1 className="sr-only">Contact Me</h1>
          <p className="text-balance text-xl leading-relaxed text-foreground md:text-2xl">
            I&apos;m always interested in new opportunities and collaborations. Feel free to
            connect with me on social platforms below.
          </p>
        </div>
      </section>

      <section
        className="border-b border-border py-10 md:py-12"
        aria-labelledby="connect-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="connect-heading" className="text-center text-3xl font-semibold">
            Connect with me
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {contactLinks.map(({ title, label, href, Icon }) => (
              <a
                key={title}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex min-h-56 flex-col items-center justify-center rounded-lg border border-border bg-card p-8 text-center text-card-foreground transition-colors hover:border-foreground/50 hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Icon
                  className="mb-6 h-12 w-12 text-foreground transition-transform group-hover:scale-105"
                  aria-hidden="true"
                  strokeWidth={1.8}
                />
                <h3 className="text-2xl font-semibold">{title}</h3>
                <span className="mt-6 inline-flex items-center gap-2 text-base font-medium text-muted-foreground">
                  {label}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted py-9">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 text-center text-xl font-medium sm:px-6 lg:px-8">
          <MapPin className="h-5 w-5 text-foreground" aria-hidden="true" />
          <p>Based in Ontario, Open for Collaboration</p>
        </div>
      </section>
    </main>
  );
}
