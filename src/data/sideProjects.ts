export type SideProject = {
  name: string
  icon: "health" | "translate" | "geo"
  role: string
  description: string
  tech: string[]
  github: string
  live?: string
}

export const sideProjects: SideProject[] = [
  {
    name: "ClaimCare",
    icon: "health",
    role: "Developer",
    description:
      "Healthcare management web application designed to streamline insurance claim processing, patient record handling, and claim-status tracking — with user authentication, role-based access control, and optimized SQL Server queries.",
    tech: ["React.js", "C# .NET Core", "SQL Server", "RBAC"],
    github: "https://github.com/jananivbtechcse",
  },
  {
    name: "Neural Translator",
    icon: "translate",
    role: "Intern (Infosys Springboard)",
    description:
      "Neural translation application focused on multilingual text translation and language detection using transformer-based deep learning models (mBART and NLLB) paired with an interactive web interface.",
    tech: ["Python", "NLP", "Deep Learning", "mBART", "NLLB"],
    github: "https://github.com/jananivbtechcse",
    live: "https://neuraltranslator.netlify.app/",
  },
  {
    name: "EntreLocate",
    icon: "geo",
    role: "Developer (Team Lead)",
    description:
      "Geospatial machine-learning web app recommending optimal business locations by clustering business density, ratings, and neighborhood demographic data via Flask REST APIs and Firebase.",
    tech: ["React.js", "Flask API", "ML Clustering", "Firebase"],
    github: "https://github.com/jananivbtechcse",
    live: "https://entrelocate-ai-spot.vercel.app/",
  },
]
