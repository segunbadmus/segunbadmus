import { type Profile, ProfileSchema } from "@/lib/schemas/profile";

/** Canonical profile content used across metadata and UI copy. */
export const PROFILE: Profile = ProfileSchema.parse({
  name: "Segun Badmus",
  heroTagline:
    "Data Scientist | AI Engineer | Researcher | Machine Learning",
  shortTitle: "Data Scientist & AI Engineer",
  summary:
    " Data Scientist and AI Engineer, researcher with experience in AI systems, applied machine learning, and MLOps.",
  aboutLead:
    "Data Scientist and AI Engineer focused on AI/ML, GenAI systems, and applied research.",
  aboutBody:
    "Data Scientist and AI Engineer, specializing in AI/ML, GenAI, and applied research with experience building scalable AI systems and MLOps workflows.",
  websiteSummary:
    "Personal portfolio of Segun Badmus, Senior Data Scientist and AI Engineer, current UC Berkeley MIDS student and researcher with experience in applied AI and MLOps.",
  socialUrls: {
    github: "https://github.com/segunbadmus",
    linkedin: "https://www.linkedin.com/in/segun-badmus",
    medium: "https://medium.com/@segunbadmus",
    orcid: "https://orcid.org/0009-0004-1978-3356",
    coursera: "https://www.coursera.org/learner/segun-badmus",
  },
  keywords: [
    "Neuro-symbolic AI",
    "Deep Learning",
    "Reinforcement Learning",
    "Machine Learning",
    "AI Engineer",
    "Researcher",
    "UC Berkeley MIDS",
    "MLOps",
    "Data Science",
    "Python",
    "R",
    "TypeScript",
    "FastAPI",
    "Next.js",
    "React",
    "Neural Networks",
    "TensorFlow",
    "PyTorch",
    "LangChain",
    "CI/CD",
    "GitHub Actions",
    "Vector Databases",
    "Statistical Modeling",
    "Clustering Algorithms",
    "PCA",
    "Feature Engineering",
    "Databricks",
    "Generative AI",
    "Large Language Models",
    "Innovation",
    "Node.js",
    "Full-Stack Development",
  ],
});
