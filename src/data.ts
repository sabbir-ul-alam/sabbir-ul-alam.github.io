import { Experience, Project, Education, Certification, Article } from "./types";

export const USER_PROFILE = {
  name: "Sabbir-Ul-Alam Sabbir",
  title: "Senior Software Quality Assurance Engineer / Senior Software Engineer (QA)",
  corePitch: "A QA enthusiast who loves to code. Adapts rapidly to new technical ecosystems, designing robust automation pipelines and high-fidelity testing frameworks for everything from mobile apps to country-scale enterprise engines."
};

export const WORK_EXPERIENCE: Experience[] = [
  {
    id: "cheq",
    company: "CHEQ Lifestyle Technology Inc",
    role: "Senior Software Quality Assurance Engineer",
    period: "2024 - Present",
    bullets: [
      "Defined testing scope by reviewing requirements, designs, and specifications.",
      "Executed comprehensive end-to-end test automation architectures utilizing Cypress."
    ]
  },
  {
    id: "tigerit-senior",
    company: "TigerIt Bangladesh Ltd.",
    role: "Senior Software Engineer (QA)",
    period: "2022 - Present",
    bullets: [
      "Led and mentored a team of four QA engineers, orchestrating task workflows and technical growth.",
      "Held full accountability for critical product modules, constructing detailed release plans and test designs.",
      "Developed customized automation frameworks significantly slashing validation times.",
      "Engineered and optimized advanced continuous integration and deployment pipelines (CI/CD)."
    ]
  },
  {
    id: "tigerit-qa",
    company: "TigerIt Bangladesh Ltd.",
    role: "Software Engineer (QA)",
    period: "2019 - 2021",
    bullets: [
      "Conducted systematic functional, regression, performance, and user acceptance (UAT) testing sequences.",
      "Wrote custom Python scripts for testing data synthesis and runtime log filtering.",
      "Partnered closely with engineering teams for root-cause bug resolution and deployment pipeline optimization."
    ]
  }
];

export const TECHNICAL_EXPERTISE = [
  { category: "Languages", skills: ["Python", "JavaScript", "C/C++", "Dart", "Java"] },
  { category: "Test Automation", skills: ["Cypress", "Playwright", "Selenium", "Appium", "SoapUI", "Postman"] },
  { category: "Frameworks & Tools", skills: ["FastAPI", "Flutter", "Jmeter", "Burp Suite"] },
  { category: "Databases", skills: ["PostgreSQL", "Redis", "Kudu", "ElasticSearch", "Minio"] },
  { category: "DevOps / Integration", skills: ["Jenkins", "Git", "Docker", "SonarQube", "Linux", "n8n"] },
  { category: "Data Analysis", skills: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"] }
];

export const PROJECTS: Project[] = [
  {
    id: "commchat-meetings",
    name: "CommChat Meetings",
    description: "Unified high-definition audio/video communication space with unconstrained session lifetimes and screen-sharing utilities."
  },
  {
    id: "commchat-messenger",
    name: "CommChat Messenger",
    description: "Feature-rich platform deploying intuitive threads, instant huddles, and secure enterprise messaging layers."
  },
  {
    id: "nid-application",
    name: "NID Application System",
    description: "Scalable public utility engine enabling Bangladeshi citizens to process registration corrections, identity updates, and remote credential provisioning."
  },
  {
    id: "nid-wallet",
    name: "NID Wallet",
    description: "Secure cross-platform identity management app serving the Bangladesh Election Commission."
  },
  {
    id: "datahub",
    name: "DataHub",
    description: "Large-scale analytics and verification platform managed by the NTMC, integrating cross-agency registries including passports, mobile operator data, and biometric records."
  },
  {
    id: "pyqt-mqtt",
    name: "PYQt_mqtt",
    description: "Desktop console dedicated to high-throughput MQTT event streaming subscriptions."
  },
  {
    id: "jenkins-slackbot",
    name: "Jenkins SlackBot",
    description: "Python-driven automation hub facilitating Slack-triggered Jenkins build triggers and telemetry feedback."
  }
];

export const EDUCATION_CREDENTIALS: Education[] = [
  {
    id: "bsc-mist",
    degree: "BSc in Computer Science and Engineering",
    institution: "Military Institute of Science and Technology (MIST)",
    period: "2015 - 2019"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: "istqb", name: "ISTQB Certified Tester Foundation Level (CTFL)" },
  { id: "deeplearning-ai", name: "DeepLearning.AI Machine Learning Frameworks" }
];

export const PUBLICATIONS: Article[] = [
  {
    id: "wildfly-jenkins",
    title: "Deploy to Wildfly using Jenkins Pipeline in Windows",
    platform: "Medium"
  },
  {
    id: "slack-python-jenkins",
    title: "SLACK ➡ PYTHON ➡ JENKINS",
    platform: "Medium"
  }
];
