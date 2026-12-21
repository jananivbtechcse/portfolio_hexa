export type SkillGroup = {
  label: string
  comment: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: "languages",
    comment: "// core languages",
    items: ["C#", "Java", "Python"],
  },
  {
    label: "frontend",
    comment: "// user-facing interfaces",
    items: ["React.js", "HTML5", "CSS3"],
  },
  {
    label: "backend",
    comment: "// APIs & services",
    items: [".NET Core", "Flask", "REST APIs"],
  },
  {
    label: "database",
    comment: "// state & persistence",
    items: ["SQL Server", "Firebase"],
  },
  {
    label: "ai_ml",
    comment: "// intelligence & NLP",
    items: ["Machine Learning", "NLP", "Deep Learning", "mBART", "NLLB"],
  },
  {
    label: "tools",
    comment: "// workflow & docs",
    items: ["Git", "GitHub", "VS Code", "Swagger"],
  },
  {
    label: "soft_skills",
    comment: "// collaboration",
    items: ["Team Leadership", "Agile", "Communication"],
  },
]
