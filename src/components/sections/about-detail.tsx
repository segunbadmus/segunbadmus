import { Brain, Building2, Code, Compass, Sparkles, Target } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { hobbies } from "@/data/hobbies";
import { skillCategories } from "@/data/skills";

const focusAreas = [
  {
    title: "Applied AI Products",
    description:
      "Turning models, prompts, and product ideas into useful workflows people can actually use.",
    Icon: Brain,
  },
  {
    title: "Reliable ML Systems",
    description:
      "Building practical data and model pipelines with clear evaluation, monitoring, and iteration loops.",
    Icon: Target,
  },
  {
    title: "Developer Experience",
    description:
      "Creating tools, interfaces, and documentation that make complex technical work easier to understand.",
    Icon: Code,
  },
] as const;

/** Renders the AboutDetail component.
 * @remarks No parameters.
 * @returns The JSX element for the rendered about detail section.
 */
export function AboutDetail() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4 py-24">
        <div className="mb-20">
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-primary/10">
              <Image
                src="/headshot/segun-digital-photo.png"
                alt="Segun Badmus"
                fill
                sizes="192px"
                priority
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="mb-4 text-balance text-4xl font-bold md:text-5xl">Segun Badmus</h1>
              <p className="mb-4 text-xl text-muted-foreground">
                Data Scientist & AI Engineer
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="bg-primary/10">
                  <Brain className="mr-2 h-3 w-3" aria-hidden="true" /> AI/ML Engineer
                </Badge>
                <Badge variant="outline" className="bg-primary/10">
                  <Building2 className="mr-2 h-3 w-3" aria-hidden="true" /> Systems Thinker
                </Badge>
                <Badge variant="outline" className="bg-primary/10">
                  <Code className="mr-2 h-3 w-3" aria-hidden="true" /> Full-Stack Developer
                </Badge>
                <Badge variant="outline" className="bg-primary/10">
                  <Sparkles className="mr-2 h-3 w-3" aria-hidden="true" /> Generative AI Builder
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <section className="mb-20" aria-labelledby="summary-heading">
          <Card className="border-primary/10 bg-card/50 p-8 backdrop-blur-xl">
            <h2
              id="summary-heading"
              className="mb-4 flex items-center gap-2 text-balance text-2xl font-semibold"
            >
              <Building2 className="h-6 w-6 text-primary" aria-hidden="true" />
              Professional Summary
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                AI Engineer and Machine Learning Engineer focused on deep learning, generative AI,
                and LLM applications. I like building thoughtful systems that turn technical ideas
                into useful, dependable experiences.
              </p>
              <p>
                My work blends product thinking, data science, software engineering, and clear
                communication. I care about practical outcomes: better decisions, cleaner workflows,
                faster iteration, and interfaces that make advanced AI feel approachable.
              </p>
            </div>
          </Card>
        </section>

        <section className="mb-20" aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="mb-8 flex items-center gap-2 text-balance text-3xl font-bold"
          >
            <Code className="h-8 w-8 text-primary" aria-hidden="true" />
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {skillCategories.map((category) => (
              <Card
                key={category.name}
                className="border-primary/10 bg-card/50 p-6 backdrop-blur-xl"
              >
                <div className="mb-4 flex items-center gap-3">
                  <category.Icon className={`h-6 w-6 ${category.color}`} aria-hidden="true" />
                  <h3 className="text-balance text-xl font-semibold">{category.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className={category.color}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-20" aria-labelledby="focus-heading">
          <h2
            id="focus-heading"
            className="mb-8 flex items-center gap-2 text-balance text-3xl font-bold"
          >
            <Target className="h-8 w-8 text-primary" aria-hidden="true" />
            Current Focus
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {focusAreas.map(({ title, description, Icon }) => (
              <Card key={title} className="border-primary/10 bg-card/50 p-6 backdrop-blur-xl">
                <Icon className="mb-4 h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="text-balance text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="interests-heading">
          <Card className="border-primary/10 bg-card/50 p-8 backdrop-blur-xl">
            <h2
              id="interests-heading"
              className="mb-6 flex items-center gap-2 text-balance text-2xl font-semibold"
            >
              <Compass className="h-6 w-6 text-primary" aria-hidden="true" />
              Hobbies & Interests
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {hobbies.map((hobby) => (
                <div key={hobby.name} className="space-y-2">
                  <Badge variant="outline" className="bg-primary/5 px-3 py-2 text-base">
                    {hobby.emoji} {hobby.name}
                  </Badge>
                  <p className="pl-2 text-sm text-muted-foreground">{hobby.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
