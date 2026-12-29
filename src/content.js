// All the text of the site lives here. Edit this file to update it.
import monas from "./assets/monas.webp";
import pinon from "./assets/pinon.webp";
import weenjoy from "./assets/weenjoy.webp";
import win from "./assets/win.webp";

export const email = "ricardo.ch.cz@gmail.com";

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ricardochcz/" },
  { label: "GitHub", href: "https://github.com/RicardoChCz" },
  { label: "Blog (in Spanish)", href: "https://blog.ricardochcz.com/" },
];

export const figures = [
  { value: "8 years", label: "in software and data engineering" },
  { value: "5 years", label: "building scalable data platforms in the cloud" },
  { value: "Since 2023", label: "on the data pipelines behind PepsiCo's financial analytics, at Tiger Analytics" },
];

export const jobs = [
  {
    dates: "Aug 2023 – Present",
    company: "Tiger Analytics",
    client: "PepsiCo",
    role: "Data Engineer",
    summary:
      "I design, build and maintain automated data pipelines behind financial analytics dashboards.",
    points: [
      "Extended datasets and data models to meet changing business and regulatory reporting requirements.",
      "Traced upstream data issues to their root cause across source systems, transformations and orchestration.",
      "Designed automated tests and end-to-end validation that reduce manual reconciliation.",
      "Documented data flows, job dependencies and SLAs to speed up incident response and onboarding.",
    ],
    stack: "Python, SQL, Spark, Databricks, Azure Data Factory, ADLS",
  },
  {
    dates: "May 2022 – Aug 2023",
    company: "SoftServe",
    client: "Teck",
    role: "Data Engineer",
    summary:
      "I worked on a cloud platform for creating, deploying and promoting enterprise-compliant solutions in Azure Databricks.",
    points: [
      "Built a sync process that keeps enterprise data catalogs consistent.",
      "Integrated monitoring of CPU usage to keep costs down.",
      "Wrote CI/CD samples and automated tests that made the platform more self-service.",
    ],
    stack: "Python, Spark, SQL, Databricks, Azure Key Vault, Azure Pipelines, pytest",
  },
  {
    dates: "Apr 2021 – May 2022",
    company: "The Coca-Cola Company",
    role: "Data Engineer",
    summary:
      "I built high-capacity ETL pipelines on AWS and Azure for enterprise BI and analytics.",
    stack: "Python, Spark, SQL, Azure Data Factory, Databricks, AWS Glue, Athena",
  },
  {
    dates: "Jun 2019 – May 2021",
    company: "Interalia",
    client: "The Coca-Cola Company",
    role: "Software Engineer",
    summary:
      "Full-stack development, from a JavaScript SDK used across Coca-Cola websites to its AWS backend.",
    points: [
      "Developed and supported the SDK in production on more than 30 websites.",
      "Worked on data analysis and identity management for a database of more than 5 million users.",
      "Cleaned data and integrated it with Power BI for business dashboards.",
    ],
    stack: "TypeScript, Node.js, Python, SQL, Lambda, Athena, Redshift, DynamoDB, CloudFormation",
  },
  {
    dates: "Mar 2018 – Jun 2019",
    company: "Weenjoy",
    role: "Frontend Developer",
    summary: "I developed and supported web and mobile apps for a loyalty startup.",
    stack: "JavaScript, Vue, React, React Native, Node.js, WordPress",
  },
];

export const education = [
  {
    dates: "2016 – 2018",
    title: "M.S. in Mathematics",
    place: "UNAM – UMSNH",
    detail:
      "Algebraic topology, graph theory and algebra, with a semester in CIMAT's Probability and Statistics program.",
  },
  {
    dates: "2011 – 2016",
    title: "B.S. in Physics and Mathematics",
    place: "UMSNH",
    detail: "Focused on pure mathematics. Graduated with honors.",
  },
];

export const research = [
  {
    title: "Stochastic topology in the curve complex",
    detail: "Master's thesis, UNAM – UMSNH, 2019",
  },
  {
    title: "Whitehead torsion",
    detail: "Bachelor's thesis in algebraic topology, UMSNH, 2016 (in Spanish)",
  },
  {
    title: "Construcciones del grupo de Whitehead",
    detail: "Talk at the XLIX National Congress of the Mexican Mathematical Society, 2016",
  },
];

export const outreach =
  "From 2015 to 2018 I also co-organized Degustaciones Matemáticas and the seminar Prospectos en Topología, and coordinated activities at the Morelia Mathematics Fair.";

export const projects = [
  {
    title: "Weenjoy site",
    image: weenjoy,
    detail: "Promotional site in Vue and Nuxt, with server-side rendering and SEO. Team project.",
  },
  {
    title: "WIN platform",
    image: win,
    detail: "Web app for Weenjoy's partners in React and Node.js, connected to its API. Team project.",
  },
  {
    title: "Piñon 360",
    image: pinon,
    detail: "Responsive interface for managing health care information in US hospitals. HTML, CSS and JavaScript.",
    href: "https://demo.ricardochcz.com/pinon360",
  },
  {
    title: "Monas Fun & Food",
    image: monas,
    tall: true,
    detail: "React Native app for iOS and Android to contact the restaurant's branches and book by email.",
  },
];

export const skills = [
  { area: "Data", items: ["Python", "SQL", "Spark", "Databricks", "ETL and ELT", "Data modeling", "Power BI"] },
  { area: "Cloud", items: ["Azure Data Factory", "ADLS", "Azure Pipelines", "AWS Glue", "Athena", "Redshift", "Lambda"] },
  { area: "Software", items: ["TypeScript", "Node.js", "React", "Vue", "pytest", "Jest", "CI/CD", "Git"] },
  { area: "Mathematics", items: ["Algebraic topology", "Graph theory", "Probability and statistics", "LaTeX"] },
];
