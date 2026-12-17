// Chatbot Knowledge Base for Mohammad Shiyabuddeen
// Single source of truth for the conversational portfolio assistant.
// Strictly aligned with his verified background, latest resume, and official knowledge base.

import { PERSONAL_INFO, FEATURED_PROJECT } from "./portfolioData.js";

// --- Action Buttons Helpers ---
const contactActions = () => [
  { label: "Email Shiyab", href: `mailto:${PERSONAL_INFO.email}` },
  { label: "LinkedIn", href: PERSONAL_INFO.socials.linkedin },
  { label: "GitHub", href: PERSONAL_INFO.socials.github },
  { label: "Download Résumé", href: PERSONAL_INFO.resumeUrl },
];

const projectActions = () => [
  { label: "GitHub Repositories", href: PERSONAL_INFO.socials.github },
  { label: "Featured Health Demo", href: FEATURED_PROJECT.liveDemo },
  { label: "Get in Touch", href: `mailto:${PERSONAL_INFO.email}` },
];

const resumeActions = () => [
  { label: "Download Résumé (PDF)", href: PERSONAL_INFO.resumeUrl },
  { label: "LinkedIn Profile", href: PERSONAL_INFO.socials.linkedin },
];

export const SUGGESTED_QUESTIONS = [
  "Tell me about yourself",
  "Tell me about Stellapps internship",
  "Tell me about the AI Health project",
  "What are your technical skills?",
  "Any hackathon wins?",
  "Why should we hire you?",
];

// --- Formatted Responses ---

const formatUniversalSummary = () =>
  `Mohammad Shiyabuddeen (Shiyab) is a Full Stack Developer & Trainee working in data engineering and QA based in Bengaluru (Bangalore), Karnataka.\n\n` +
  `**Current Role:**\n` +
  `• **Trainee working in data engineering and QA** at Stellapps Technologies (Bengaluru) working on PostgreSQL, SQL optimization, Linux, Pentaho PDI ETL workflows, and cron automation.\n\n` +
  `**Key Projects:**\n` +
  `• **Automated Health Management System**: AI Doctor with Gemini API, Vapi voice synthesis, AssemblyAI, and WebRTC video telemedicine.\n` +
  `• **NextGen-Hire**: Technical interview platform with collaborative code editor & WebRTC video.\n` +
  `• **LiveConnect**: Real-time messaging platform with Socket.IO, JWT, and Cloudinary.\n\n` +
  `**Achievements & Experience:**\n` +
  `• 2x National 1st Prize Winner at SRINATHON 2.0 against ~300 teams.\n` +
  `• 1st Place in UI/UX Design at YENSPECTRUM 2024.\n` +
  `• MERN internship at SuprMentr (25% responsiveness boost) and freelance web platform delivery at Evolbiz (UAE).\n\n` +
  `**Looking for:** Full Stack Developer, Data Engineering, and Backend/AI roles (Bengaluru office or remote).`;

const formatStellappsExperience = () =>
  `💼 **Trainee (QA / Software Testing) — Stellapps Technologies Private Limited**\n` +
  `📍 Bengaluru, India · Oct 2026 – Present\n\n` +
  `**Core Responsibilities & Impact:**\n` +
  jobs[0].bullets[0] +
  "\n" +
  `• Engineered PostgreSQL schemas, constraints, indexing, and SQL queries with JOINs, CTEs, CASE, Upserts, and bulk \\copy ingestion.\n` +
  `• Configured Apache Hop with OpenJDK 21 on Ubuntu Linux using Cron scheduling, shell scripts, and email alerts.\n` +
  `• Evaluated Dockerized Apache Hop (Hop Web, Hop Server, Hop Run) for portable data workflows.\n` +
  `• Built Python test automation using **Selenium, Robot Framework, ADB, and openpyxl**, plus Postman API & data reconciliation scripts.`;

const formatAllExperience = () =>
  `💼 **Professional Experience & Internships:**\n\n` +
  `1. **Stellapps Technologies Private Limited — Trainee working in data engineering and QA**\n` +
  `   • Oct 2026 – Present | Bengaluru, India\n` +
  `   • Production PostgreSQL on Linux, relational constraints, indexing, and SQL multi-table JOINs/aggregations.\n` +
  `   • High-volume CSV batch ingestion with PostgreSQL \\copy and consistency validation.\n` +
  `   • Automated ETL pipelines using Pentaho Data Integration (PDI) and scheduled Linux cron jobs.\n\n` +
  `2. **SuprMentr Technologies Pvt Ltd — Full Stack Web Development Intern (MERN)**\n` +
  `   • Jan 2026 – Apr 2026 | Remote\n` +
  `   • Built full-stack real estate platform (Aurum Estates) using React, Tailwind CSS, Node.js, Express, and MongoDB.\n` +
  `   • Developed property listings, search/filtering, JWT authentication, and responsive dashboards.\n` +
  `   • Optimized React components and state handling, achieving a 25% improvement in responsiveness.\n\n` +
  `3. **Evolbiz Technologies — Freelance Web Developer**\n` +
  `   • Jul 2026 | UAE · Remote\n` +
  `   • Redesigned company website with modern responsive UI and improved on-page SEO.\n` +
  `   • Developed backend functionality and collaborated directly with international stakeholders on requirements and revisions.`;

const formatTellMeAboutYourself = () =>
  `Mohammad Shiyabuddeen (Shiyab) is a Computer Science Engineering graduate with experience in full-stack web development, AI-integrated applications, and entry-level data engineering.\n\n` +
  `Currently, he works as a **Trainee working in data engineering and QA at Stellapps Technologies** in Bengaluru, where he manages PostgreSQL databases, authors optimized SQL queries, and builds automated ETL pipelines using Pentaho and Linux cron jobs.\n\n` +
  `Previously, he completed a MERN internship at SuprMentr Technologies—achieving a 25% boost in application responsiveness—and delivered production web platforms for Evolbiz (UAE). He specializes in solving practical engineering problems and shipping reliable software.`;

const formatWhyHire = () =>
  `⭐ **Why Hire Mohammad Shiyabuddeen:**\n\n` +
  `• **Full-Stack & Backend Versatility**: Hands-on experience across JavaScript, React.js, Next.js, Node.js, Express, and MongoDB, combined with production PostgreSQL and SQL optimization.\n` +
  `• **Data Engineering & Automation**: Practical experience building automated ETL workflows with Pentaho Data Integration (PDI), batch data migration with PostgreSQL \\copy, and Linux cron jobs.\n` +
  `• **AI & Real-Time Depth**: Shipped working systems integrating the Google Gemini API, Vapi AI voice synthesis, AssemblyAI speech-to-text, and WebRTC video streaming.\n` +
  `• **Proven Track Record**: 25% measured responsiveness improvement at SuprMentr, double 1st Prize hackathon winner (SRINATHON 2.0 against ~300 teams), and 1st Prize in UI/UX at YENSPECTRUM.\n` +
  `• **Work Ethic & Ownership**: Learns rapidly, takes strong ownership of tasks, and focuses on delivering clean, maintainable software.`;

const formatHardestProject = () =>
  `🏥 **Most Challenging Project — Automated Health Management System**\n\n` +
  `The primary challenge was orchestrating an end-to-end multi-service AI voice consultation pipeline in real time:\n` +
  `• Real-time speech-to-text conversion with high medical vocabulary accuracy using AssemblyAI.\n` +
  `• Clinical reasoning and precaution synthesis powered by the Google Gemini API.\n` +
  `• Conversational voice synthesis streamed back with minimal latency via Vapi AI.\n` +
  `• Simultaneous integration of peer-to-peer WebRTC telemedicine video calls, automated PDF medical reports, credit-based booking, and role-based access for patients, doctors, and admins.\n\n` +
  `Presented as a startup solution at the K-Tech Startup Incubation Centre in Mangalore with positive investor validation.`;

const formatAutomationExample = () =>
  `⚙️ **Example of Automation Experience:**\n\n` +
  `At **Stellapps Technologies**, Mohammad automated PostgreSQL data transfers between databases using Pentaho Data Integration (PDI) workflows.\n\n` +
  `He also configured Linux shell scripts and cron jobs to automate scheduled database routines, backups, and operational data pipelines. This eliminated repetitive manual execution, validated schema consistency, and ensured reliable, scheduled processing.`;

const formatFeaturedHealth = () =>
  `🏥 **Automated Health Management System / Healix** (Featured Capstone)\n\n` +
  `An intelligent healthcare ecosystem combining AI-driven consultations, voice synthesis, automated prescriptions, and telemedicine.\n\n` +
  `**Core Features:**\n` +
  `• **Real-Time AI Doctor**: Voice & text consultation powered by Google Gemini API, Vapi AI (voice synthesis), and AssemblyAI (speech-to-text).\n` +
  `• **Automated PDF Reports**: Generates downloadable clinical PDF summaries.\n` +
  `• **Medicine Reminders**: Scheduled alarms and medication tracking.\n` +
  `• **WebRTC Video Consultations**: Encrypted peer-to-peer consultations with verified doctors.\n` +
  `• **Role-Based Workflows**: Tailored portals for Patients, Doctors, and Admin verification approval.\n\n` +
  `**Stack**: Next.js, React, Node.js, Express, MongoDB, Clerk, Gemini API, Vapi AI, AssemblyAI, WebRTC.\n` +
  `⭐ Presented at the K-Tech Startup Incubation Centre, Mangalore with positive investor validation.`;

const formatNextGenHire = () =>
  `💻 **NextGen-Hire — Technical Interview Platform**\n\n` +
  `A recruitment and interview platform connecting companies, interviewers, and candidates for live technical assessments.\n\n` +
  `**Key Features:**\n` +
  `• Collaborative real-time online code editor.\n` +
  `• Real-time WebRTC video interviews with screen sharing and recording.\n` +
  `• Recruiter and interviewer dashboards with standardized evaluation scorecards.\n` +
  `• Secure JWT authentication, bcrypt password hashing, and role-based access control.\n\n` +
  `**Stack**: React, React Router, Node.js, Express, MongoDB, Mongoose, WebRTC, Socket.IO, JWT.`;

const formatLiveConnect = () =>
  `💬 **LiveConnect — Real-Time Chat Application**\n\n` +
  `A responsive real-time messaging application with persistent history and live presence tracking.\n\n` +
  `**Key Features:**\n` +
  `• Bidirectional messaging powered by Socket.IO.\n` +
  `• Online/offline user presence tracking.\n` +
  `• Media and image sharing integrated with Cloudinary.\n` +
  `• Secure JWT authentication and client/server error handling.\n\n` +
  `**Stack**: React (Vite), Tailwind CSS, DaisyUI, Zustand, Socket.IO, Node.js, Express, MongoDB, Cloudinary.`;

const formatSkills = () =>
  `🛠️ **Mohammad Shiyabuddeen's Technical Stack:**\n\n` +
  `• **Languages**: JavaScript (ES6+), TypeScript, Python, SQL, C, C++, HTML5, CSS3\n` +
  `• **Frontend**: React.js, Next.js 14, Tailwind CSS, Redux Toolkit, Zustand, DaisyUI, Bootstrap\n` +
  `• **Backend & APIs**: Node.js, Express.js, FastAPI, SQLAlchemy, RESTful APIs, JWT Authentication, Socket.IO, WebRTC\n` +
  `• **AI Integration**: Google Gemini API, LangGraph, Groq LLM, Vapi AI (Voice Synthesis), AssemblyAI (Speech-to-Text)\n` +
  `• **Databases & Data Engineering**: PostgreSQL, MongoDB, MySQL, Mongoose, Drizzle ORM, Apache Hop (2.19.0), Pentaho (PDI), Linux, Shell Commands, Cron Jobs, CSV Bulk \\copy, ETL Pipelines\n` +
  `• **QA, Tools & DevOps**: Docker, Python Selenium, Robot Framework, ADB, openpyxl, Git, GitHub, Postman, Vercel, Render, Cloudinary, Figma, Microsoft Excel\n` +
  `• **Creative**: Canva, Adobe Premiere Pro, Videography, Video Editing, UI/UX Design`;

const formatHackathons = () =>
  `🏆 **Hackathon Leadership & Achievements:**\n\n` +
  `1. **SRINATHON 2.0 — Double First Prize Winner (National Level)**\n` +
  `   • National 24-hour hackathon competing against ~300 engineering teams.\n` +
  `   • Co-led Team ZOCO to 1st place in two separate themes: AI Mental Wellness Assistant and Real-Time Hospital Queue Management.\n\n` +
  `2. **K-Tech Startup Incubation Centre Presentation**\n` +
  `   • Pitched AI Healthcare startup solution at Karnataka K-Tech, receiving positive investor validation and commendation.\n\n` +
  `3. **YENSPECTRUM 2024 — 1st Prize in UI/UX Design**\n` +
  `   • Recognized for creative user flows, interactive prototyping, and design systems.\n\n` +
  `4. **Unfold 2024 — Selected Participant**\n` +
  `   • Selected to compete at Asia's premier Web3 Hackathon.\n\n` +
  `5. **21st ISTE Karnataka State Convention 2025**\n` +
  `   • Secured 2nd Place in the State-Level Startup Pitch competition.`;

const formatEducation = () =>
  `🎓 **Education & Academic Background:**\n\n` +
  `• **Bachelor of Engineering (B.E.) in Computer Science & Engineering**\n` +
  `  Yenepoya Institute of Technology (affiliated with VTU)\n` +
  `  Nov 2022 – Jul 2026\n\n` +
  `• **Pre-University Course (PCMC)**\n` +
  `  St. Philomena Pre-University College\n` +
  `  Mar 2020 – Apr 2022`;

const formatCertifications = () => facts("certifications").text;

const formatCareerGoals = () =>
  `🎯 **Target Roles & Location Preferences:**\n\n` +
  `Mohammad is targeting software engineering and data roles:\n` +
  `• Full Stack Developer (React / Node / Next.js)\n` +
  `• Trainee working in data engineering and QA / Junior Data Engineer (PostgreSQL / ETL / SQL)\n` +
  `• Backend Developer (Node.js / Express / SQL)\n` +
  `• AI / Web Applications Developer\n\n` +
  `📍 **Location**: Based in Bengaluru (Bangalore), Karnataka. Open to full-time Bengaluru office roles, hybrid, and remote opportunities.\n` +
  `💰 **Salary Target**: Expected around ₹4 LPA (negotiable).\n` +
  `⏳ **Availability**: Currently an intern at Stellapps Technologies; open to discuss joining dates aligned with release/notice terms.`;

const formatContact = () =>
  `📫 **Get in Touch with Mohammad Shiyabuddeen:**\n\n` +
  `• **LinkedIn**: [LinkedIn Profile — Mohammad Shiyabuddeen](https://www.linkedin.com/in/mohammad-shiyabuddeen-4b183724b/)\n` +
  `• **GitHub**: [GitHub Profile — @mohdshiyab](https://github.com/mohdshiyab)\n` +
  `• **Email**: [${PERSONAL_INFO.email}](mailto:${PERSONAL_INFO.email})\n` +
  `• **Location**: Bengaluru (Bangalore), Karnataka, India\n` +
  `• **Current Role**: Trainee working in data engineering and QA at Stellapps Technologies\n` +
  `• **Status**: ${PERSONAL_INFO.status} (Open to Bengaluru Office & Remote)\n` +
  `• **Portfolio**: [shiyab.vercel.app](https://shiyab.vercel.app)`;

// --- Comprehensive Topics List ---

const TOPICS = [
  // 0. Dedicated LinkedIn Topic
  {
    id: "linkedin",
    keywords: [
      "linkedin",
      "linked in",
      "linkedin link",
      "linkedin profile",
      "linkedin url",
      "connect on linkedin",
      "his linkedin",
      "give his linkedin",
    ],
    response: () =>
      `You can connect with Mohammad Shiyabuddeen on LinkedIn here:\n\n` +
      `🔗 [LinkedIn Profile — Mohammad Shiyabuddeen](https://www.linkedin.com/in/mohammad-shiyabuddeen-4b183724b/)\n\n` +
      `Feel free to reach out to him there for professional networking, software engineering opportunities, or project discussions!`,
    actions: () => [
      { label: "LinkedIn Profile", href: PERSONAL_INFO.socials.linkedin },
      { label: "Email Shiyab", href: `mailto:${PERSONAL_INFO.email}` },
    ],
  },

  // 0. Dedicated GitHub Topic
  {
    id: "github",
    keywords: [
      "github",
      "git hub",
      "github link",
      "github profile",
      "github url",
      "his github",
      "give me his git hub",
      "git repo",
      "code repository",
      "code repos",
    ],
    response: () =>
      `You can find all of Mohammad Shiyabuddeen's code repositories and projects on his GitHub:\n\n` +
      `🔗 [GitHub Profile — @mohdshiyab](https://github.com/mohdshiyab)\n\n` +
      `**Verified Repositories:**\n` +
      `• **Automated Health Management System**: [AutomatedHealthCare](https://github.com/mohdshiyab/AutomatedHealthCare)\n` +
      `• **NextGen-Hire**: [next-gen-hire](https://github.com/mohdshiyab/next-gen-hire)\n` +
      `• **LiveConnect**: [real-time-communication](https://github.com/mohdshiyab/real-time-communication)\n` +
      `• **Service-Hub**: [Service-Hub](https://github.com/mohdshiyab/Service-Hub)`,
    actions: () => [
      { label: "GitHub Profile", href: PERSONAL_INFO.socials.github },
      {
        label: "Healthcare GitHub",
        href: "https://github.com/mohdshiyab/AutomatedHealthCare",
      },
    ],
  },

  // 0. Dedicated Identity Comparison Topic
  {
    id: "who-are-you-and-who-is-shiyab",
    keywords: [
      "who are you and who is shiyab",
      "who are u and who is shiyab",
      "who is shiyab and who are you",
      "who is who",
      "difference between you and shiyab",
    ],
    response: () =>
      `• **Who I am:** I am Mohammad Shiyabuddeen's official portfolio AI assistant, designed to help visitors explore his skills, experience, and projects.\n\n` +
      `• **Who Shiyab is:** Mohammad Shiyabuddeen (Shiyab) is a Full-Stack Developer & Trainee working in data engineering and QA at Stellapps Technologies in Bengaluru. He builds modern web apps (React, Next.js, Node.js), scalable PostgreSQL data pipelines, and AI-powered systems.`,
    actions: contactActions,
  },

  // 0. Visitor Identity Topic ("who am i")
  {
    id: "who-am-i",
    keywords: ["who am i", "who am i?", "guess who i am", "do you know me"],
    response: () =>
      `You're a visitor exploring Mohammad Shiyabuddeen's portfolio! 👋\n\n` +
      `Whether you're a recruiter, engineering leader, potential collaborator, or fellow developer, I'm here to give you instant answers about Shiyab's technical experience, live project demos, and achievements.\n\n` +
      `What would you like to explore first?`,
    actions: contactActions,
  },

  // 0. How are you / Status check
  {
    id: "how-are-you",
    keywords: [
      "are you good",
      "are u good",
      "how are you",
      "how r u",
      "how are things",
      "how is it going",
      "hows it going",
      "wassup",
      "wazzup",
      "sup",
      "what's up",
      "whats up",
      "you good",
    ],
    response: () =>
      `I'm doing great, thanks for checking in! 😊\n\n` +
      `I'm ready to walk you through Shiyab's projects (like Healix or NextGen-Hire), his PostgreSQL data engineering role at Stellapps, or his hackathon victories. What can I help you with today?`,
    actions: contactActions,
  },

  // 0. Casual Slang / Constructive Recovery
  {
    id: "slang-constructive",
    keywords: [
      "fuck",
      "shit",
      "damn",
      "wtf",
      "crap",
      "hell",
      "bitch",
      "asshole",
    ],
    response: () =>
      `Let's keep things constructive! 🤝\n\n` +
      `I'm here to help you evaluate Shiyab's technical skills, professional experience at Stellapps, live projects, or get his direct contact details. Feel free to ask any question about his work!`,
    actions: contactActions,
  },

  // 1. Identity & Overview
  {
    id: "about",
    keywords: [
      "who is shiyab",
      "who is mohammad",
      "about shiyab",
      "tell me about shiyab",
      "introduce shiyab",
      "biography",
      "bio",
      "background",
      "profile",
      "shihab",
      "overview",
    ],
    response: () => formatTellMeAboutYourself(),
    actions: resumeActions,
  },

  // 2. "Tell me about yourself" (Interview Bank)
  {
    id: "tell-me-about-yourself",
    keywords: [
      "tell me about yourself",
      "introduce yourself",
      "brief introduction",
      "walk me through your resume",
      "who is mohammad",
    ],
    response: () => formatTellMeAboutYourself(),
    actions: resumeActions,
  },

  // 3. "Why should we hire you?"
  {
    id: "why-hire",
    keywords: [
      "why hire",
      "why should we hire you",
      "why should we hire",
      "stand out",
      "strengths",
      "what makes you unique",
      "value",
      "best candidate",
      "hire for software development",
    ],
    response: () => formatWhyHire(),
    actions: resumeActions,
  },

  // 4. Stellapps Technologies (Current Role)
  {
    id: "stellapps",
    keywords: [
      "stellapps",
      "current role",
      "current job",
      "data engineering intern",
      "data engineer",
      "data engineering",
      "postgresql",
      "pentaho",
      "pdi",
      "etl",
      "cron",
      "sql",
      "copy",
    ],
    response: () => formatStellappsExperience(),
    actions: resumeActions,
  },

  // 5. SuprMentr Internship
  {
    id: "suprmentr",
    keywords: [
      "suprmentr",
      "mern intern",
      "real estate platform",
      "aurum estates",
      "25%",
      "responsiveness",
      "performance improvement",
    ],
    response: () =>
      `🏢 **SuprMentr Technologies — Full Stack Web Development Intern (MERN)**\n` +
      `📍 Remote · Jan 2026 – Apr 2026\n\n` +
      `• Built full-stack features for a property platform (Aurum Estates) using React, Tailwind CSS, Node.js, Express, and MongoDB.\n` +
      `• Developed search/filtering, location mapping, JWT authentication, and interactive dashboards.\n` +
      `• Optimized React components and state handling, achieving a **25% improvement in application responsiveness**.\n` +
      `• Collaborated across engineering teams using Git and Agile workflows.`,
    actions: resumeActions,
  },

  // 6. Evolbiz Technologies
  {
    id: "evolbiz",
    keywords: [
      "evolbiz",
      "freelance",
      "freelancing",
      "client project",
      "uae",
      "seo",
    ],
    response: () =>
      `🌐 **Evolbiz Technologies — Freelance Web Developer**\n` +
      `📍 UAE · Remote · Jul 2026\n\n` +
      `• Redesigned and enhanced company website with modern responsive UI.\n` +
      `• Implemented on-page SEO architectures (metadata, semantic structure, page speed) to boost search visibility.\n` +
      `• Maintained backend functionality and collaborated directly with international stakeholders on requirements and deliverables.`,
    actions: resumeActions,
  },

  // 7. General Experience
  {
    id: "experience",
    keywords: [
      "experience",
      "work experience",
      "internship",
      "internships",
      "job history",
      "companies",
    ],
    response: () => formatAllExperience(),
    actions: resumeActions,
  },

  // 8. Hardest Project
  {
    id: "hardest-project",
    keywords: [
      "hardest project",
      "most challenging project",
      "toughest project",
      "complex project",
      "challenging problem",
      "most difficult",
    ],
    response: () => formatHardestProject(),
    actions: projectActions,
  },

  // 9. Example of Automation
  {
    id: "automation-example",
    keywords: [
      "automation example",
      "example of automation",
      "automation experience",
      "automated workflow",
      "cron job",
      "pipeline automation",
      "how did you automate",
    ],
    response: () => formatAutomationExample(),
  },

  // 10. Customer Support / Communication
  {
    id: "customer-support",
    keywords: [
      "customer support",
      "communication skills",
      "client communication",
      "handling issues",
      "customer problem",
      "stakeholder",
    ],
    response: () =>
      `💬 **Customer & Technical Support Philosophy:**\n\n` +
      `• Listen calmly and acknowledge the client's or user's issue immediately.\n` +
      `• Ask focused diagnostic questions to isolate the root cause.\n` +
      `• Explain clear next steps and provide a realistic timeline for resolution.\n` +
      `• Proactively communicate progress and confirm full resolution before closing.\n` +
      `• Maintain a respectful, supportive, and professional tone throughout.`,
  },

  // 11. AI Health Management System / Healix
  {
    id: "ai-health",
    keywords: [
      "health",
      "doctor",
      "medical",
      "hospital",
      "telemedicine",
      "healix",
      "automated health",
      "vapi",
      "assemblyai",
      "gemini api",
      "ai doctor",
      "medicine reminder",
    ],
    response: () => formatFeaturedHealth(),
    actions: () => [
      { label: "Live Healthcare Demo", href: FEATURED_PROJECT.liveDemo },
      { label: "Healthcare GitHub", href: FEATURED_PROJECT.github },
    ],
  },

  // 12. NextGen-Hire
  {
    id: "nextgen-hire",
    keywords: [
      "nextgen",
      "nextgen-hire",
      "interview platform",
      "technical interview",
      "code editor",
      "collaborative editor",
      "interviewer",
    ],
    response: () => formatNextGenHire(),
    actions: () => [
      {
        label: "NextGen-Hire GitHub",
        href: "https://github.com/mohdshiyab/next-gen-hire",
      },
    ],
  },

  // 13. LiveConnect / ChatPulse
  {
    id: "liveconnect",
    keywords: [
      "liveconnect",
      "chatpulse",
      "chat app",
      "real time chat",
      "messaging app",
      "cloudinary chat",
      "socket.io chat",
    ],
    response: () => formatLiveConnect(),
    actions: () => [
      {
        label: "LiveConnect GitHub",
        href: "https://github.com/mohdshiyab/real-time-communication",
      },
    ],
  },

  // 14. Service-Hub
  {
    id: "service-hub",
    keywords: [
      "service hub",
      "servicehub",
      "home service",
      "handyman",
      "maps",
      "local services",
    ],
    response: () =>
      `🛠️ **Service-Hub (On-Demand Home Services Platform)**\n\n` +
      `A full-stack MERN marketplace connecting homeowners with verified local service professionals.\n\n` +
      `• Two-sided roles: Customers and Service Providers with JWT authentication.\n` +
      `• Location mapping with Google Maps / Leaflet for live service tracking.\n` +
      `• Integrated WebRTC video calling for remote diagnostic consultations.\n\n` +
      `**Stack**: React, Node.js, Express.js, MongoDB, Tailwind CSS, Google Maps API, WebRTC.`,
    actions: () => [
      {
        label: "Service-Hub GitHub",
        href: "https://github.com/mohdshiyab/Service-Hub",
      },
    ],
  },

  // 14.5 AI-First HCP CRM
  {
    id: "hcp-crm",
    keywords: [
      "hcp",
      "crm",
      "hcp crm",
      "langgraph",
      "groq",
      "fastapi",
      "sqlalchemy",
      "pharma",
    ],
    response: () =>
      `🧠 **AI-First HCP CRM — Log Interaction Module**\n\n` +
      `An AI-powered Healthcare Professional (HCP) CRM module enabling pharmaceutical field reps to log interactions via structured form or conversational AI.\n\n` +
      `• Extracts structured fields from natural language, summarizes calls, manages history, and suggests follow-ups.\n\n` +
      `**Stack**: React, Redux Toolkit, FastAPI, LangGraph, Groq LLM, SQLAlchemy.`,
    actions: () => [
      {
        label: "HCP CRM GitHub",
        href: "https://github.com/mohdshiyab/hcp-crm",
      },
    ],
  },

  // 15. All Projects Overview
  {
    id: "projects",
    keywords: [
      "projects",
      "portfolio projects",
      "what did you build",
      "what have you built",
      "applications",
      "github projects",
      "shipped apps",
      "work samples",
    ],
    response: () =>
      `Here are the primary applications Mohammad has engineered:\n\n` +
      `• **Automated Health Management System**: AI Doctor, Gemini API, Vapi voice, WebRTC telemedicine\n` +
      `• **AI-First HCP CRM**: Conversational AI logging with React, FastAPI, LangGraph & Groq LLM\n` +
      `• **NextGen-Hire**: Collaborative technical interview platform with code editor & WebRTC video\n` +
      `• **LiveConnect**: Real-time chat & media platform with Socket.IO & Cloudinary\n` +
      `• **Real Estate Portal (Aurum Estates)**: Full-stack property platform built during MERN internship\n` +
      `• **Service-Hub**: On-demand home services with location mapping & WebRTC\n` +
      `• **Binance Futures Trading Bot**: Python CLI automated order bot on USDT-M testnet\n\n` +
      `All repositories and live demos are available on his GitHub!`,
    actions: projectActions,
  },

  // 16. Technical Skills (Comprehensive)
  {
    id: "skills",
    keywords: [
      "skill",
      "skills",
      "tech stack",
      "technologies",
      "what tech",
      "stack",
      "frameworks",
      "languages",
      "tools",
    ],
    response: () => formatSkills(),
  },

  // 17. Databases & Data Engineering
  {
    id: "databases",
    keywords: [
      "database",
      "databases",
      "mongodb",
      "mongoose",
      "sql",
      "mysql",
      "postgresql",
      "postgres",
      "drizzle",
      "queries",
      "aggregation",
      "schema",
      "etl",
      "pentaho",
      "apache hop",
      "copy",
    ],
    response: () =>
      `🗄️ **Databases & Data Engineering:**\n\n` +
      `• **PostgreSQL & SQL**: Hands-on data engineering at Stellapps Technologies—managing production relational schemas, constraints, indexing, multi-table JOINs, and batch ingestion with \\copy utilities.\n` +
      `• **ETL & Data Pipelines**: Automated workflows using Pentaho Data Integration (PDI), Linux shell scripts, and cron jobs for database sync and backups.\n` +
      `• **MongoDB**: Primary NoSQL database with Mongoose schema modeling, aggregation pipelines, and indexing.\n` +
      `• **Relational Modeling**: MySQL and Drizzle ORM experience for clean data normalization.`,
  },

  // 18. Frontend Development
  {
    id: "frontend",
    keywords: [
      "frontend",
      "front end",
      "react",
      "next.js",
      "nextjs",
      "tailwind",
      "css",
      "html",
      "redux",
      "zustand",
      "ui development",
    ],
    response: () =>
      `💻 **Frontend Architecture:**\n\n` +
      `• **Frameworks**: React.js, Next.js 14, modern JavaScript (ES6+), TypeScript.\n` +
      `• **Styling**: Tailwind CSS, DaisyUI, Bootstrap, mobile-first responsive layouts.\n` +
      `• **State Management**: Redux Toolkit, Zustand, Context API.\n` +
      `• **Real-Time UI**: Live WebSocket event updates, WebRTC video streaming renderers.`,
  },

  // 19. Backend Development & REST APIs
  {
    id: "backend",
    keywords: [
      "backend",
      "back end",
      "node",
      "nodejs",
      "node.js",
      "express",
      "express.js",
      "rest api",
      "apis",
      "restful",
      "server",
      "authentication",
      "jwt",
      "auth",
    ],
    response: () =>
      `⚙️ **Backend Engineering & APIs:**\n\n` +
      `• **Frameworks**: Node.js & Express.js for clean RESTful APIs and microservices.\n` +
      `• **Security & Auth**: Secure JWT tokens, bcrypt password hashing, role-based access control (RBAC), and Clerk OAuth.\n` +
      `• **Real-Time Communication**: Socket.IO for persistent bidirectional messaging; WebRTC for encrypted peer-to-peer video.\n` +
      `• **Reliability**: Request validation, error-handling middleware, and structured logging.`,
  },

  // 20. Excel Skills
  {
    id: "excel",
    keywords: [
      "excel",
      "spreadsheet",
      "vlookup",
      "xlookup",
      "pivot table",
      "pivottable",
    ],
    response: () =>
      `📊 **Microsoft Excel Capabilities:**\n\n` +
      `• Advanced lookup functions: XLOOKUP, VLOOKUP, INDEX, MATCH.\n` +
      `• Logic & math: SUM, AVERAGE, COUNT, COUNTA, IF, AND, OR, CONCAT, TRIM, LEN.\n` +
      `• Data management: Sorting, filtering, conditional formatting, and basic PivotTables.`,
  },

  // 21. AI & Voice Engineering
  {
    id: "ai-voice",
    keywords: [
      "ai",
      "voice ai",
      "artificial intelligence",
      "gemini",
      "gemini api",
      "llm",
      "vapi",
      "assemblyai",
      "speech to text",
      "voice synthesis",
    ],
    response: () =>
      `🤖 **AI & Voice Integration:**\n\n` +
      `Shiyab actively integrates modern AI into practical web systems:\n` +
      `• **Google Gemini API**: Clinical reasoning engines, consultation summaries, and prompt engineering.\n` +
      `• **Vapi AI**: Natural voice synthesis allowing voice dialogue with AI agents.\n` +
      `• **AssemblyAI**: Real-time speech-to-text processing with high terminology accuracy.`,
  },

  // 22. Hackathons & Honors
  {
    id: "hackathons",
    keywords: [
      "hackathon",
      "hackathons",
      "srinathon",
      "yenspectrum",
      "first prize",
      "1st place",
      "awards",
      "achievements",
      "competitions",
      "trophy",
      "k-tech",
    ],
    response: () => formatHackathons(),
  },

  // 23. Education & Qualifications
  {
    id: "education",
    keywords: [
      "education",
      "qualification",
      "qualifications",
      "qualified",
      "college",
      "university",
      "degree",
      "yenepoya",
      "institute of technology",
      "cs engineering",
      "computer science degree",
      "graduation",
      "academic",
      "studies",
      "background",
    ],
    response: () => formatEducation(),
  },

  // 24. Certifications
  {
    id: "certifications",
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "azure",
      "ibm",
      "iit bombay",
    ],
    response: () => formatCertifications(),
  },

  // 25. Career Goals, Salary & Location
  {
    id: "career-goals",
    keywords: [
      "roles",
      "targeting",
      "career goal",
      "job",
      "seeking",
      "position",
      "hire",
      "opportunity",
      "bangalore",
      "bengaluru",
      "salary",
      "ctc",
      "expected salary",
      "availability",
      "notice period",
    ],
    response: () => formatCareerGoals(),
    actions: contactActions,
  },

  // 26. Honest Scope / Boundaries
  {
    id: "honesty-check",
    keywords: [
      "spring boot",
      "flutter",
      "react native",
      "reinforcement learning",
      "langchain",
      "rag",
    ],
    response: () =>
      `Mohammad believes in 100% transparency about his technical scope:\n\n` +
      `• His core production engineering spans **JavaScript/TypeScript** (React, Next.js, Node.js, Express), **Python** (FastAPI, Selenium, Robot Framework), and **PostgreSQL / ETL** (Apache Hop, Pentaho PDI).\n` +
      `• For AI workflows, he has built with Gemini API, Vapi AI, AssemblyAI, **LangGraph**, and **Groq LLM** (` +
      "`hcp-crm`" +
      `), while avoiding overclaiming custom vector RAG pipelines or Spring Boot / Flutter mobile frameworks.`,
  },

  // 27. Resume & Download
  {
    id: "resume",
    keywords: ["resume", "cv", "download resume", "pdf", "curriculum vitae"],
    response: () =>
      `📄 **Mohammad Shiyabuddeen's Official Résumé:**\n\nYou can view or download his up-to-date resume (including his latest Stellapps Data Engineering experience) directly below:`,
    actions: resumeActions,
  },

  // 28. Contact & Socials
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "phone",
      "reach",
      "get in touch",
      "message",
      "talk to him",
      "how to reach",
      "how to contact",
    ],
    response: () => formatContact(),
    actions: contactActions,
  },

  // 29. Greetings & Pleasantries
  {
    id: "greeting",
    keywords: [
      "hi",
      "hello",
      "hey",
      "yo",
      "sup",
      "wassup",
      "whats up",
      "what's up",
      "wazzup",
      "howdy",
      "hola",
      "namaste",
      "hey there",
      "hi there",
      "good morning",
      "good evening",
      "good afternoon",
      "greetings",
    ],
    response: () =>
      `Hello! 👋 I'm Mohammad Shiyabuddeen's portfolio assistant.\n\n` +
      `I can help you explore his skills, Stellapps data engineering role, AI healthcare capstone, hackathon victories, or job availability. How can I help you today?`,
  },
  {
    id: "thanks",
    keywords: [
      "thank",
      "thanks",
      "thx",
      "awesome",
      "great",
      "cool",
      "nice",
      "appreciate",
      "perfect",
      "ok",
      "okay",
    ],
    response: () =>
      `You're very welcome! Feel free to ask anything else or connect with Shiyab directly through the links below.`,
    actions: contactActions,
  },
  {
    id: "identity",
    keywords: [
      "who are you",
      "what are you",
      "your name",
      "are you ai",
      "who made you",
      "what can you do",
      "help me",
    ],
    response: () =>
      `I am Mohammad Shiyabuddeen's (Shiyab) official portfolio AI assistant! 🤖\n\n` +
      `I have complete knowledge of his professional experience at Stellapps, his full-stack projects, tech stack, hackathon victories, and contact details. Feel free to ask me anything!`,
    actions: contactActions,
  },
];

// --- Smart Universal Fallback ---
const getUniversalAnswer = (query) => {
  return {
    text:
      `I'm here to help you learn all about **Mohammad Shiyabuddeen (Shiyab)**!\n\n` +
      `Here are some things you can ask me about:\n` +
      `• **Current Role:** Trainee working in data engineering and QA at Stellapps Technologies (PostgreSQL, Linux, ETL)\n` +
      `• **Featured Project:** Automated Health Management System with WebRTC & AI triage\n` +
      `• **Other Projects:** NextGen-Hire, LiveConnect, Service-Hub\n` +
      `• **Technical Stack:** React, Next.js, Node.js, Python, PostgreSQL, REST APIs\n` +
      `• **Hackathons:** Double First Prize at SRINATHON 2.0 (~300 competing teams)\n` +
      `• **Contact:** Email, LinkedIn, or download his résumé\n\n` +
      `What would you like to explore?`,
    actions: contactActions(),
  };
};

// Word boundary override for short words to prevent substring collisions
const WORD_BOUNDARY_OVERRIDE = new Set([
  "java",
  "go",
  "git",
  "aws",
  "sql",
  "css",
  "ui",
  "ux",
  "dsa",
  "api",
  "app",
  "bio",
]);

function scoreTopic(input, topic) {
  let score = 0;
  for (const kw of topic.keywords) {
    const trimmed = kw.trim();
    const isShortSingleWord = !trimmed.includes(" ") && trimmed.length <= 4;

    if (isShortSingleWord || WORD_BOUNDARY_OVERRIDE.has(trimmed)) {
      const pattern = new RegExp(`\\b${trimmed}\\b`, "i");
      if (pattern.test(input)) score += 3;
    } else if (input.includes(trimmed)) {
      score += trimmed.split(" ").length * 2;
    }
  }
  return score;
}

/**
 * Returns the best answer for any user inquiry with guaranteed formatting and accuracy.
 * @param {string} userInput
 * @returns {{ text: string, actions: Array<{label: string, href: string}> }}
 */
import {
  CERTIFICATIONS_DATA as creds,
  HACKATHONS_DATA as wins,
  EXPERIENCE_DATA as jobs,
  EDUCATION_DATA as edu,
  PROJECTS_LIST as builds,
  skillNames,
  modes,
} from "./publicData.js";
const facts = (query) => {
  const me = PERSONAL_INFO;
  const q = query.toLowerCase();
  const result = (text, actions = []) => ({ text, actions });
  const archive = { label: "All credentials (19)", href: "#certifications" };
  if (/certific|credential|credly|badge/.test(q)) {
    const scope = creds.filter(
      (c) =>
        q.includes(c.issuer.toLowerCase()) ||
        (c.issuer.startsWith("Indian") && q.includes("iit")) ||
        q.includes(c.year),
    );
    const list = scope.length ? scope : creds;
    return result(
      "**" +
        list.length +
        " credentials**\n\n" +
        list
          .map((c) => "• " + c.title + " — " + c.issuer + ", " + c.date)
          .join("\n"),
      [archive],
    );
  }
  if (/internal|private|secret|password|api key|client names/.test(q))
    return result(
      "I can share Shiyab’s public experience and skills. I don’t have any private system details.",
    );
  if (
    /stellapps|current (job|role|experience|position)|experience|career history|suprmentr|evolbiz/.test(
      q,
    )
  ) {
    const chosen = jobs.filter((j) =>
      q.includes(j.company.split(" ")[0].toLowerCase()),
    );
    return result(
      (chosen.length ? chosen : jobs)
        .map(
          (j) =>
            "**" +
            j.company +
            "**\n" +
            j.role +
            " · " +
            j.location +
            " · " +
            j.duration +
            "\n" +
            j.bullets.map((b) => "• " + b).join("\n"),
        )
        .join("\n\n"),
      [{ label: "Experience", href: "#experience" }],
    );
  }
  if (
    /strongest projects|all projects|his projects|what projects|best projects|top projects|show projects|list projects/.test(
      q,
    )
  )
    return result(
      [FEATURED_PROJECT, ...builds]
        .map((p) => "**" + p.title + "** — " + (p.subtitle || p.tagline))
        .join("\n\n"),
      [{ label: "View projects", href: "#projects" }],
    );
  if (/hackathon|srinathon|prizes|awards|achievements/.test(q))
    return result(
      "Team ZOCO took **two first prizes** at SRINATHON 2.0, a 24-hour national hackathon with about 300 competing teams.\n" +
        wins.flagshipEvent.wins
          .map((w) => "• " + w.theme + " — " + w.sponsor)
          .join("\n") +
        "\n\n" +
        wins.otherHonors.map((h) => h.event + " · " + h.title).join("\n"),
      [{ label: "Achievements", href: "#hackathons" }],
    );
  if (
    /what technolog|what skills|technical skills|his skills|tech stack|all skills/.test(
      q,
    )
  )
    return result(skillNames.join(" · "), [
      { label: "Engineering", href: "#skills" },
    ]);
  if (/contact|whatsapp|phone|reach him|email|availab/.test(q))
    return result(
      me.email +
        " · " +
        me.phone +
        "\n" +
        me.location +
        "\n" +
        me.status +
        " · " +
        me.availability.join(", ") +
        "\n" +
        me.preferences.join(" · "),
      [
        { label: "Email", href: "mailto:" + me.email },
        { label: "WhatsApp", href: modes.wa },
      ],
    );
  if (/résumé|resume|\bcv\b/.test(q))
    return result("Download Shiyab’s résumé here.", [
      { label: "Download résumé", href: me.resumeUrl },
    ]);
  if (/education|studied|college degree/.test(q))
    return result(
      edu
        .map(
          (e) =>
            e.degree +
            " · " +
            e.institution +
            " · " +
            e.duration +
            " · " +
            e.status,
        )
        .join("\n\n"),
    );
};

export function getAnswer(userInput) {
  const hit = facts(userInput || "");
  if (hit) return hit;
  if (!userInput || !userInput.trim()) {
    return getUniversalAnswer("");
  }

  const normalized =
    " " +
    userInput
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim() +
    " ";

  let best = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    const s = scoreTopic(normalized, topic);
    if (s > bestScore) {
      bestScore = s;
      best = topic;
    }
  }

  if (best && bestScore >= 2) {
    return {
      text:
        typeof best.response === "function" ? best.response() : best.response,
      actions: best.actions ? best.actions() : [],
    };
  }

  return getUniversalAnswer(userInput);
}
