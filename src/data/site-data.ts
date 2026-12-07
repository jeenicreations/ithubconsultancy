export interface GlassCardItem {
  id: string;
  badge: string;
  category: string;
  title: string;
  description: string;
  labels: [string, string];
  ctaLabel: string;
  ctaHref: string;
  actionType?: "link" | "enquiry";
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  href: string;
  iconName:
    | "GraduationCap"
    | "Briefcase"
    | "Code2"
    | "Building2"
    | "Compass"
    | "Mic";
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
  verified: boolean;
}

export interface TrainingCourse {
  id: string;
  category: "IT Training" | "Cloud & Data" | "Non-IT & Corporate";
  title: string;
  description: string;
  skills: string[];
  durationNote: string;
  mode: string;
}

export interface JobRoleTrack {
  id: string;
  title: string;
  companyName: string;
  category: "IT" | "Non-IT";
  location: string;
  workMode: "Bangalore Onsite" | "Hybrid" | "Remote";
  salary: string;
  experience: string;
  experienceBand: "Fresher" | "0-2 Years" | "2-5 Years";
  eligibility: string;
  description: string;
  isVerifiedDirectOpening: boolean;
}

export const COMPANY_INFO = {
  fullName: "IT HUB CONSULTANCY BANGALORE",
  shortName: "IT HUB CONSULTANCY",
  phone: "8639225419",
  phoneHref: "tel:+918639225419",
  whatsappNumber: "+918639225419",
  whatsappRawUrl: "https://wa.me/918639225419",
  whatsappPrefillMessage:
    "Hello IT Hub Consultancy Bangalore, I would like to know more about your IT training, placement assistance and job opportunities.",
  email: "ithubconsultancy@gmail.com",
  emailHref: "mailto:ithubconsultancy@gmail.com",
  location: "Bangalore, Karnataka, India.",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Bengaluru,Karnataka,India&output=embed",
  mapsLinkUrl: "https://maps.google.com/?q=Bengaluru,Karnataka,India",
  copyright:
    "© 2025 IT Hub Consultancy Bangalore. All Rights Reserved.",
} as const;

export const WHATSAPP_URL = `${COMPANY_INFO.whatsappRawUrl}?text=${encodeURIComponent(
  COMPANY_INFO.whatsappPrefillMessage
)}`;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Training", href: "/training" },
  { label: "Placements", href: "/placements" },
  { label: "Jobs", href: "/jobs" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export const GLASS_CARDS: GlassCardItem[] = [
  {
    id: "it-training",
    badge: "CARD 01",
    category: "IT TRAINING",
    title: "IT Training Programs",
    description:
      "Industry-oriented training programs designed to develop practical skills and prepare candidates for professional careers.",
    labels: ["SKILL DEVELOPMENT", "EXPERT TRAINERS"],
    ctaLabel: "EXPLORE TRAINING",
    ctaHref: "/training",
    actionType: "link",
    image: "/images/card-training.jpg",
    imageAlt: "Professional IT training classroom at IT Hub Consultancy Bangalore",
  },
  {
    id: "placement-assistance",
    badge: "CARD 02",
    category: "PLACEMENT ASSISTANCE",
    title: "Placement Support",
    description:
      "Dedicated placement assistance to help freshers and experienced candidates connect with employment opportunities.",
    labels: ["CAREER SUPPORT", "JOB OPPORTUNITIES"],
    ctaLabel: "EXPLORE PLACEMENTS",
    ctaHref: "/placements",
    actionType: "link",
    image: "/images/card-placements.jpg",
    imageAlt: "Corporate recruitment and placement support environment",
  },
  {
    id: "it-jobs",
    badge: "CARD 03",
    category: "IT JOBS",
    title: "IT Job Opportunities",
    description:
      "Explore opportunities across software development, IT support, technology and other IT domains.",
    labels: ["SOFTWARE CAREERS", "TECH OPPORTUNITIES"],
    ctaLabel: "VIEW IT JOBS",
    ctaHref: "/jobs?category=IT",
    actionType: "link",
    image: "/images/card-it-jobs.jpg",
    imageAlt: "Modern software development office for IT careers",
  },
  {
    id: "non-it-jobs",
    badge: "CARD 04",
    category: "NON-IT JOBS",
    title: "Non-IT Job Opportunities",
    description:
      "Discover opportunities in administration, customer support, operations, sales and other Non-IT sectors.",
    labels: ["MULTIPLE INDUSTRIES", "CAREER OPTIONS"],
    ctaLabel: "VIEW NON-IT JOBS",
    ctaHref: "/jobs?category=Non-IT",
    actionType: "link",
    image: "/images/card-non-it-jobs.jpg",
    imageAlt: "Professional corporate office for Non-IT business careers",
  },
  {
    id: "career-guidance",
    badge: "CARD 05",
    category: "CAREER GUIDANCE",
    title: "Career Growth & Guidance",
    description:
      "Get professional career guidance, mentoring and support to prepare for your next career opportunity.",
    labels: ["CAREER STRATEGY", "PROFESSIONAL GUIDANCE"],
    ctaLabel: "EXPLORE MORE",
    ctaHref: "/placements#career-guidance",
    actionType: "link",
    image: "/images/card-career-guidance.jpg",
    imageAlt: "Professional career counselling and mentoring session",
  },
  {
    id: "interview-preparation",
    badge: "CARD 06",
    category: "INTERVIEW PREPARATION",
    title: "Interview Preparation",
    description:
      "Prepare for professional interviews with practical guidance and career-focused support.",
    labels: ["INTERVIEW SKILLS", "CAREER PREPARATION"],
    ctaLabel: "GET STARTED",
    ctaHref: "#quick-enquiry",
    actionType: "enquiry",
    image: "/images/card-interview-prep.jpg",
    imageAlt: "Corporate interview preparation session",
  },
];

export const ABOUT_HIGHLIGHTS = [
  "Expert Trainers with real-time industry experience.",
  "Placement Assistance.",
  "Jobs in Top MNCs, Startups and Companies.",
  "Support for Freshers and Experienced Candidates.",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "IT TRAINING PROGRAMS",
    description:
      "Practical and job-oriented training in popular IT and Non-IT courses.",
    href: "/training",
    iconName: "GraduationCap",
  },
  {
    number: "02",
    title: "PLACEMENT ASSISTANCE",
    description: "End-to-end placement support for candidates.",
    href: "/placements",
    iconName: "Briefcase",
  },
  {
    number: "03",
    title: "IT JOB OPPORTUNITIES",
    description: "Access to technology and software career opportunities.",
    href: "/jobs?category=IT",
    iconName: "Code2",
  },
  {
    number: "04",
    title: "NON-IT JOB OPPORTUNITIES",
    description: "Explore opportunities across multiple business industries.",
    href: "/jobs?category=Non-IT",
    iconName: "Building2",
  },
  {
    number: "05",
    title: "CAREER GUIDANCE",
    description: "Professional mentoring and career support.",
    href: "/placements#career-guidance",
    iconName: "Compass",
  },
  {
    number: "06",
    title: "INTERVIEW PREPARATION",
    description: "Build confidence and prepare for interviews.",
    href: "/placements#interview-support",
    iconName: "Mic",
  },
];

export const COMPANY_STATS: StatItem[] = [
  {
    id: "candidates-trained",
    value: 5000,
    suffix: "+",
    label: "Candidates Trained",
    note: "Pending official audit verification",
    verified: false,
  },
  {
    id: "jobs-placed",
    value: 2500,
    suffix: "+",
    label: "Jobs Placed",
    note: "Pending official audit verification",
    verified: false,
  },
  {
    id: "hiring-partners",
    value: 300,
    suffix: "+",
    label: "Hiring Partners",
    note: "Pending official audit verification",
    verified: false,
  },
  {
    id: "placement-assistance",
    value: 100,
    suffix: "%",
    label: "Placement Assistance",
    note: "Dedicated job-search & interview support",
    verified: true,
  },
];

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    id: "full-stack-dev",
    category: "IT Training",
    title: "Full Stack Software Development",
    description:
      "Hands-on application engineering covering frontend interfaces, backend APIs, database architecture, and deployment fundamentals.",
    skills: [
      "HTML5 & CSS3",
      "JavaScript / TypeScript",
      "React & Next.js",
      "Node.js & REST APIs",
      "SQL & Git Workflow",
    ],
    durationNote: "Batch duration confirmed during counselling",
    mode: "Classroom (Bangalore) & Live Online",
  },
  {
    id: "java-python-backend",
    category: "IT Training",
    title: "Core Java / Python & Enterprise Backend",
    description:
      "Structured programming track focused on object-oriented design, data structures, relational databases, and enterprise backend services.",
    skills: [
      "Java / Python Core",
      "Spring Boot / FastAPI",
      "OOP & Problem Solving",
      "Database Queries",
      "Unit Testing",
    ],
    durationNote: "Batch duration confirmed during counselling",
    mode: "Classroom (Bangalore) & Live Online",
  },
  {
    id: "software-testing-qa",
    category: "IT Training",
    title: "Software Testing & QA Automation",
    description:
      "Practical quality assurance training covering manual test case design, defect tracking, API validation, and automated browser testing.",
    skills: [
      "Manual Testing & SDLC",
      "Selenium / Playwright",
      "API Testing (Postman)",
      "Bug Reporting",
      "Regression Suites",
    ],
    durationNote: "Batch duration confirmed during counselling",
    mode: "Classroom (Bangalore) & Live Online",
  },
  {
    id: "cloud-devops-support",
    category: "Cloud & Data",
    title: "Cloud Infrastructure, Linux & IT Support",
    description:
      "Operational readiness training for system administration, cloud platforms, networking essentials, and L1/L2 technical support.",
    skills: [
      "Linux Administration",
      "Networking & Troubleshooting",
      "Cloud Fundamentals",
      "CI/CD Concepts",
      "ITSM Ticketing",
    ],
    durationNote: "Batch duration confirmed during counselling",
    mode: "Classroom (Bangalore) & Live Online",
  },
  {
    id: "data-analytics-sql",
    category: "Cloud & Data",
    title: "Data Analytics & Business Reporting",
    description:
      "Practical analytics track focused on cleaning datasets, writing SQL queries, building KPI dashboards, and presenting business insights.",
    skills: [
      "Advanced Excel",
      "SQL Querying",
      "Power BI / Dashboards",
      "Python for Data",
      "KPI Storytelling",
    ],
    durationNote: "Batch duration confirmed during counselling",
    mode: "Classroom (Bangalore) & Live Online",
  },
  {
    id: "corporate-non-it",
    category: "Non-IT & Corporate",
    title: "Corporate Operations, CRM & Interview Readiness",
    description:
      "Job-readiness training tailored for Non-IT corporate roles in administration, customer relations, operations, and inside sales.",
    skills: [
      "Business Communication",
      "CRM & Office Tools",
      "Client Handling",
      "Operations Coordination",
      "Mock Interviews",
    ],
    durationNote: "Batch duration confirmed during counselling",
    mode: "Classroom (Bangalore) & Live Online",
  },
];

/**
 * Note on Jobs Transparency:
 * Rather than publishing invented job vacancies or fabricated employer names,
 * these structured role tracks represent active hiring domains supported by our
 * Bangalore placement desk. Verified employer names & live slot details are
 * shared directly upon candidate enquiry/shortlisting.
 */
export const JOB_ROLE_TRACKS: JobRoleTrack[] = [
  {
    id: "track-software-dev",
    title: "Software Developer (Full Stack / Frontend / Backend)",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "IT",
    location: "Bangalore, Karnataka",
    workMode: "Bangalore Onsite",
    salary: "Competitive — Based on Profile & Interview",
    experience: "Freshers & 0–2 Years",
    experienceBand: "0-2 Years",
    eligibility: "B.E / B.Tech / BCA / MCA / B.Sc (CS/IT) or Equivalent Skills",
    description:
      "Placement assistance track for software engineering openings across Bangalore technology companies and product startups. Connect with our placement desk for current verified openings.",
    isVerifiedDirectOpening: false,
  },
  {
    id: "track-qa-testing",
    title: "QA Engineer / Software Test Analyst",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "IT",
    location: "Bangalore, Karnataka",
    workMode: "Hybrid",
    salary: "Competitive — Based on Profile & Interview",
    experience: "Fresher",
    experienceBand: "Fresher",
    eligibility: "Graduates with Manual & Automation Testing Foundation",
    description:
      "End-to-end placement support for manual QA, regression testing, and automation engineer tracks. Contact our Bangalore office to verify active interview drives.",
    isVerifiedDirectOpening: false,
  },
  {
    id: "track-it-support",
    title: "IT Support & System Operations Engineer",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "IT",
    location: "Bangalore, Karnataka",
    workMode: "Bangalore Onsite",
    salary: "Competitive — Based on Profile & Interview",
    experience: "0–2 Years",
    experienceBand: "0-2 Years",
    eligibility: "Diploma / Any Graduate with Networking & Troubleshooting Skills",
    description:
      "Technical support, desktop/infrastructure engineering, and service desk opportunities in corporate IT environments across Bangalore.",
    isVerifiedDirectOpening: false,
  },
  {
    id: "track-data-analyst",
    title: "Junior Data & MIS Reporting Analyst",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "IT",
    location: "Bangalore, Karnataka",
    workMode: "Remote",
    salary: "Competitive — Based on Profile & Interview",
    experience: "2–5 Years",
    experienceBand: "2-5 Years",
    eligibility: "Any Graduate with SQL, Excel, and BI Reporting Proficiency",
    description:
      "Analytics and MIS reporting career track connecting trained professionals with data-driven corporate teams. Register to check live verified mandates.",
    isVerifiedDirectOpening: false,
  },
  {
    id: "track-admin-ops",
    title: "Business Operations & Administration Executive",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "Non-IT",
    location: "Bangalore, Karnataka",
    workMode: "Bangalore Onsite",
    salary: "Competitive — Based on Profile & Interview",
    experience: "Fresher",
    experienceBand: "Fresher",
    eligibility: "Any Graduate with Strong Communication & MS Office Skills",
    description:
      "Non-IT corporate operations, office administration, and coordination opportunities in established businesses and growing startups.",
    isVerifiedDirectOpening: false,
  },
  {
    id: "track-customer-support",
    title: "Customer Support & Client Relations Associate",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "Non-IT",
    location: "Bangalore, Karnataka",
    workMode: "Hybrid",
    salary: "Competitive — Based on Profile & Interview",
    experience: "0–2 Years",
    experienceBand: "0-2 Years",
    eligibility: "12th Pass / Any Graduate with Clear Verbal & Written Communication",
    description:
      "Voice, chat, and client onboarding support roles across service sectors. Speak with our Bangalore counsellors for verified hiring drives.",
    isVerifiedDirectOpening: false,
  },
  {
    id: "track-sales-bd",
    title: "Inside Sales & Business Development Executive",
    companyName: "Hiring Partner — Shared on Shortlist",
    category: "Non-IT",
    location: "Bangalore, Karnataka",
    workMode: "Bangalore Onsite",
    salary: "Competitive — Based on Profile & Interview",
    experience: "2–5 Years",
    experienceBand: "2-5 Years",
    eligibility: "Any Graduate with Client Pitching & CRM Coordination Experience",
    description:
      "Growth and B2B/B2C inside sales opportunities across technology services, education, and commercial enterprises.",
    isVerifiedDirectOpening: false,
  },
];

export const ENQUIRY_SERVICES = [
  "IT Training Programs",
  "Placement Assistance",
  "IT Job Opportunities",
  "Non-IT Job Opportunities",
  "Career Guidance",
  "Interview Preparation",
] as const;
