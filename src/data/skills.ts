import {
  Brain,
  ChartColumn,
  Cloud,
  Code,
  Database,
  type LucideIcon,
  Terminal,
} from "lucide-react";

/** Skill category metadata rendered across the about surfaces. */
export interface SkillCategory {
  name: string;
  Icon: LucideIcon;
  skills: string[];
  color: string;
}

/** Ordered skill categories rendered in the portfolio UI. */
export const skillCategories: SkillCategory[] = [
  {
    name: "AI & Machine Learning",
    Icon: Brain,
    color: "bg-purple-500/10 text-purple-500",
    skills: [
      "Neural Networks",
      "Reinforcement Learning",
      "Deep Learning",
      "Generative AI",
      "Neuro-symbolic AI",
      "Causal Inference",
      "LLM Fine-Tuning",
    ],
  },
  {
    name: "MLOps & Delivery",
    Icon: Cloud,
    color: "bg-blue-500/10 text-blue-500",
    skills: [
      "Model Serving",
      "Experiment Tracking",
      "Vector DBs",
      "GPU Acceleration",
      "CI/CD",
      "Observability",
      "Git",
    ],
  },
  {
    name: "Programming",
    Icon: Code,
    color: "bg-green-500/10 text-green-500",
    skills: [
      "Python",
      "Java",
      "TypeScript",
      "TensorFlow",
      "PyTorch",
      "LangChain",
      "Hugging Face Transformers",
      "Scikit-Learn",
      "CUDA",
      "Pandas",
      "NumPy",
    ],
  },
  {
    name: "Data Science",
    Icon: Terminal,
    color: "bg-orange-500/10 text-orange-500",
    skills: [
      "Feature Engineering",
      "Dimensionality Reduction",
      "Clustering",
      "Statistical Modeling",
      "Databricks",
      "Plotly Dash",
    ],
  },
  {
    name: "Data Visualization",
    Icon: ChartColumn,
    color: "bg-cyan-500/10 text-cyan-500",
    skills: [
      "Power BI",
      "Tableau",
      "Looker Studio",
      "Dashboard Design",
      "Data Storytelling",
      "Matplotlib",
      "Seaborn",
      "Plotly",
    ],
  },
  {
    name: "Data Engineering",
    Icon: Database,
    color: "bg-teal-500/10 text-teal-500",
    skills: [
      "ETL Pipelines",
      "SQL",
      "Data Warehousing",
      "Data Modeling",
      "Apache Spark",
      "Airflow",
      "dbt",
      "Data Quality",
    ],
  },
];
