// Central, editable content for the portfolio. Only CV-verified information.
// Dates are kept exactly as written in the CV (mix of Bikram Sambat and Gregorian). Do not convert.

export type CareerEntry = {
  position: string;
  institution: string;
  dates: string | null; // null = "Dates not specified"
  calendar?: "BS" | "AD"; // only when confirmed
  description?: string;
};

export type Resource = {
  title: string;
  category: string;
  description: string;
  date?: string;
  type: string;
  url: string;
};

export type Publication = {
  title: string;
  authors: string[];
  year: number;
  venue: string; // journal or publisher
  doi?: string;
  url?: string;
  summary?: string;
  pdfUrl?: string;
};

export const profile = {
  name: "Sejan Kapri",
  headline: "Educator, Teacher Trainer & Academic Leader",
  eyebrow: "Education · Research · Leadership",
  location: "Kathmandu, Nepal",
  intro:
    "Working across teaching, teacher development, educational research, social sciences, and academic leadership to support meaningful learning and stronger educational practice.",
  intro2:
    "My professional interests include Continuous Assessment System (CAS), ICT in teaching and learning, Social Studies, and institutional development.",
  // Set to a real file URL (e.g. "/sejan-kapri-cv.pdf") once the CV is supplied.
  cvUrl: null as string | null,
  // Set to a real portrait image URL once supplied.
  portraitUrl: null as string | null,
};

export const heroFootnote = ["Teaching", "Training", "Research", "Leadership"];

export const profileSummary = {
  label: "01 — Profile",
  heading: "Education, research, and leadership.",
  intro:
    "Sejan Kapri is an academic professional whose work spans sociology, anthropology, social work, Social Studies (Samajik Adhyayan), teacher development, education research, and institutional leadership. His professional experience includes teaching, training, academic coordination, and school administration across educational institutions in Nepal.",
  themes: [
    "Academic teaching",
    "Teacher development",
    "Educational research",
    "Assessment practices",
    "ICT-integrated pedagogy",
    "School administration",
  ],
};

export const about = {
  heading: "An academic journey shaped by teaching, research, and educational leadership.",
  bio: [
    "Sejan Kapri is an educator and academic professional with experience across teaching, teacher training, academic coordination, school administration, and institutional leadership. His professional work spans sociology, anthropology, social work, Social Studies (Samajik Adhyayan), and educational development.",
    "His professional interests include Continuous Assessment System (CAS), portfolio-based assessment, ICT in teaching and learning, education research, and school leadership.",
    "Through teaching, facilitation, research, and administrative responsibilities, he engages with the practical and academic dimensions of education, with an interest in meaningful learning and institutional development.",
  ],
  details: [
    { label: "Name", value: "Sejan Kapri" },
    { label: "Professional focus", value: "Education, research, and academic leadership" },
    { label: "Location", value: "Kathmandu, Nepal" },
    { label: "Fields", value: "Sociology, Anthropology, Social Work, and Social Studies" },
    {
      label: "Professional interests",
      value: "Teacher development, educational research, ICT pedagogy, assessment, and institutional leadership",
    },
  ],
};

export const professionalFocus = [
  {
    title: "Teaching & Learning",
    description: "Academic teaching and learning practices across Social Studies and the social sciences.",
  },
  {
    title: "Teacher Development",
    description: "Teacher training, Continuous Assessment System (CAS), portfolio practices, and ICT-supported pedagogy.",
  },
  {
    title: "Academic Leadership",
    description: "Academic coordination, school administration, and institutional responsibilities.",
  },
];

export const expertise = [
  { icon: "users", title: "Sociology & Anthropology", description: "Academic engagement with sociology and anthropology and their relevance to society, education, and social understanding." },
  { icon: "heart", title: "Social Work", description: "Teaching and academic engagement in Social Work and its relationship with social development and community life." },
  { icon: "globe", title: "Samajik Adhyayan / Social Studies", description: "Teaching and academic engagement in Social Studies and related educational content." },
  { icon: "clipboard", title: "Continuous Assessment System & Portfolio", description: "Professional training and engagement in CAS practices and portfolio-based assessment." },
  { icon: "monitor", title: "ICT in Teaching & Learning", description: "Teacher training and professional interest in ICT-supported learning and pedagogical practices." },
  { icon: "landmark", title: "Education Research & School Leadership", description: "Professional engagement in education research, school administration, academic coordination, and institutional leadership." },
] as const;

export const career: CareerEntry[] = [
  { position: "Admin Head", institution: "Aarambha Academy, Kathmandu", dates: "2081–Present" },
  { position: "Lecturer", institution: "Canvas College and Orient College", dates: null, description: "Social Work and Samajik Adhyayan." },
  { position: "Academic Coordinator", institution: "Supreme College", dates: "2022–2025" },
  { position: "School Coordinator", institution: "Navajeewan School & College", dates: "2076–2081" },
  { position: "College Coordinator", institution: "Navajeewan Awasiya Madhyamik Vidyalaya", dates: "2079–2081" },
  { position: "Assistant Campus Chief", institution: "Nepal Akshya College", dates: "2078–2080" },
  { position: "Vice Principal", institution: "Greenland Children Academy", dates: "2074" },
  { position: "Principal", institution: "Rinas Vision Boarding School, Rinas, Lamjung", dates: "2072–2073" },
  { position: "Principal", institution: "Motherland English School, Khirepani, Gorkha", dates: "2072" },
  { position: "Principal", institution: "New Horizon English School, Bungkot, Gorkha", dates: "2071" },
  { position: "Department Head, English and Sociology", institution: "The Annapurna English Boarding School, Haramthari, Gorkha", dates: null },
  { position: "English Teacher", institution: "Modern Secondary School, Haramthari, Gorkha", dates: null },
];

export const training = [
  { kind: "Facilitation", title: "Students' Quality Circle", role: "Facilitator", organization: "QUEST-Nepal", description: "Facilitation experience associated with Students' Quality Circle initiatives." },
  { kind: "Teacher Training", title: "Continuous Assessment System & Portfolio", role: "Trainer", description: "Training related to Continuous Assessment System practices and portfolio-based assessment." },
  { kind: "ICT Pedagogy", title: "ICT Learning & Teaching Pedagogy", role: "Trainer", description: "Teacher training related to ICT-supported learning and teaching pedagogy." },
  { kind: "Research", title: "Field of Education", role: "Researcher", description: "Research engagement in the field of education." },
] as { kind: string; title: string; role: string; organization?: string; description: string }[];

export const resourceCategories = [
  "Teacher Training Materials",
  "CAS & Portfolio Resources",
  "ICT in Teaching & Learning",
  "Presentations",
  "Research Papers",
  "Educational Articles",
  "Professional Documents",
];

export const researchInterests = [
  "Education research",
  "Teaching and learning",
  "Continuous Assessment System and portfolio practices",
  "ICT in teaching and learning",
  "School administration and leadership",
  "Social Studies and social sciences education",
];

// Add only real, verified publications here. Empty until verified work exists.
export const publications: Publication[] = [];

// Add only real, verified resources here.
export const resources: Resource[] = [];

export const leadership = [
  { role: "Vice President", organization: "Lions Club of Kathmandu Educators", dates: "2082–2083" },
  { role: "Secretary", organization: "Kapri Sewa Samaj", dates: null },
] as { role: string; organization: string; dates: string | null }[];

export const philosophy =
  "Education brings together knowledge, critical thinking, practical learning, and social understanding. My professional interests connect classroom teaching, teacher development, assessment practices, educational research, and institutional leadership, with an emphasis on meaningful learning and stronger educational practice.";

// To be confirmed by the owner before launch.
export const contact = {
  email: "seejankapri91@gmail.com",
  facebook: "https://facebook.com/seejan.kapri",
  linkedin: null as string | null,
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/research", label: "Training & Research" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact" },
] as const;
