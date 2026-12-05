export type SkillConfidence = 'confident' | 'learning';

export interface SkillItem {
  id: string;
  name: string;
  confidence: SkillConfidence;
  summary: string;
  focusAreas: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'frontend' | 'java' | 'backend' | 'database' | 'tools';
  skills: SkillItem[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  focus: string;
  highlights: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[]; // Verified domain descriptors; edit here to list exact stack items
  githubUrl: string;
}

export interface InternshipEntry {
  id: string;
  company: string;
  role: string;
  status?: string;
  period: string;
  summary: string;
  certificateId: string;
  /** Optional: replace with a path to your real uploaded certificate scan if desired */
  customCertificateImage?: string;
}

export interface LeetCodeData {
  /** EDITABLE: Replace with your exact LeetCode profile URL */
  profileUrl: string;
  username: string;
  /** Manually verified statistics — update directly here */
  verifiedStats: {
    badgeTitle: string;
    problemsSolved: string;
    primaryLanguage: string;
    codingAchievements: string[];
  };
}

export interface ContactLinks {
  heading: string;
  subheading: string;
  githubUrl: string;
  /** EDITABLE PLACEHOLDER: Replace with your actual LinkedIn profile URL */
  linkedinUrl: string;
  linkedinPlaceholderNote: string;
  /** EDITABLE PLACEHOLDER: Replace with your actual email address */
  emailAddress: string;
  emailPlaceholderNote: string;
}

export const PORTFOLIO_OWNER = {
  firstName: 'MADHUSREE',
  fullName: 'Madhusree S',
  initials: 'MS',
  role: 'Java Developer & Web Developer',
  headlineSummary:
    'Computer Science & Engineering undergraduate crafting structured Java backends, algorithmic problem-solving foundations, and responsive modern web interfaces.',
  portraitSrc: `${import.meta.env.BASE_URL}assets/aistudio/madhu_image_portfolio_25d375c7.jpeg`,
  aboutParagraphs: [
    'I am Madhusree S, a B.E. Computer Science and Engineering student at V.S.B. College of Engineering Technical Campus with a deep focus on Core Java, object-oriented architecture, and modern frontend web development.',
    'From practicing data structures and algorithms daily to shipping responsive web applications and virtual simulation platforms, I enjoy turning clear engineering principles into clean, high-impact digital experiences.',
  ],
};

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'vsb-be-cse',
    institution: 'V.S.B. College of Engineering Technical Campus',
    degree: 'B.E. Computer Science and Engineering',
    period: 'Undergraduate Engineering',
    focus: 'Core Java · Data Structures & Algorithms · Database Systems · Web Engineering',
    highlights: [
      'Building a strong foundation in Object-Oriented Programming, algorithmic thinking, and relational database design.',
      'Applying software engineering concepts across academic projects, internships, and daily LeetCode practice.',
    ],
  },
];

/**
 * TECHNICAL SKILLS (Fully Editable)
 * - No fake proficiency percentages.
 * - Clearly distinguishes skills you can confidently use ('confident')
 *   from skills you are actively building ('learning').
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Interfaces, semantic structure & responsive layouts',
    iconKey: 'frontend',
    skills: [
      {
        id: 'html5',
        name: 'HTML5',
        confidence: 'confident',
        summary: 'Semantic document architecture, accessible landmarks, and clean markup structure.',
        focusAreas: ['Semantic Elements', 'Forms & Accessibility', 'SEO Structure'],
      },
      {
        id: 'css3',
        name: 'CSS3',
        confidence: 'confident',
        summary: 'Modern layouts using Flexbox, Grid, custom properties, and fluid transitions.',
        focusAreas: ['Flexbox & Grid', 'Keyframes', 'Responsive Breakpoints'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        confidence: 'confident',
        summary: 'Interactive DOM logic, ES6+ syntax, asynchronous patterns, and client-side state.',
        focusAreas: ['ES6+ Modules', 'DOM Manipulation', 'Async / Fetch'],
      },
      {
        id: 'reactjs',
        name: 'React.js',
        confidence: 'learning',
        summary: 'Component-driven UI development with hooks, props composition, and dynamic views.',
        focusAreas: ['Functional Components', 'Hooks & State', 'Reusable UI'],
      },
      {
        id: 'rwd',
        name: 'Responsive Web Design',
        confidence: 'confident',
        summary: 'Fluid mobile-first layouts engineered to adapt cleanly across desktop and mobile viewports.',
        focusAreas: ['Mobile-First Grid', 'Fluid Typography', 'Cross-Device Testing'],
      },
    ],
  },
  {
    id: 'java',
    title: 'Java Development',
    subtitle: 'Core language foundations & algorithmic problem solving',
    iconKey: 'java',
    skills: [
      {
        id: 'core-java',
        name: 'Core Java',
        confidence: 'confident',
        summary: 'Writing clean, structured Java programs using collections, exception handling, and standard APIs.',
        focusAreas: ['Collections Framework', 'Exception Handling', 'Java Syntax & I/O'],
      },
      {
        id: 'oop',
        name: 'Object-Oriented Programming (OOP)',
        confidence: 'confident',
        summary: 'Designing modular class hierarchies around encapsulation, inheritance, polymorphism, and abstraction.',
        focusAreas: ['Encapsulation', 'Polymorphism', 'Interfaces & Inheritance'],
      },
      {
        id: 'dsa',
        name: 'Data Structures and Algorithms (DSA)',
        confidence: 'learning',
        summary: 'Practicing arrays, strings, linked lists, trees, recursion, and complexity trade-offs on LeetCode.',
        focusAreas: ['Arrays & Hashing', 'Trees & Recursion', 'Time-Space Analysis'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side architecture fundamentals',
    iconKey: 'backend',
    skills: [
      {
        id: 'java-backend',
        name: 'Java Backend Fundamentals',
        confidence: 'learning',
        summary: 'Exploring server-side Java concepts, request handling, and layered application structure.',
        focusAreas: ['Layered Logic', 'Request Lifecycle', 'Server Basics'],
      },
      {
        id: 'rest-api',
        name: 'REST API Fundamentals',
        confidence: 'learning',
        summary: 'Understanding HTTP methods, status codes, JSON payloads, and resource-oriented endpoints.',
        focusAreas: ['HTTP Verbs', 'JSON Payloads', 'Endpoint Structure'],
      },
      {
        id: 'nodejs',
        name: 'Node.js Fundamentals',
        confidence: 'learning',
        summary: 'Building foundational familiarity with server-side JavaScript runtime and package ecosystems.',
        focusAreas: ['Runtime Basics', 'Module System', 'NPM Ecosystem'],
      },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    subtitle: 'Relational modeling & structured queries',
    iconKey: 'database',
    skills: [
      {
        id: 'mysql',
        name: 'MySQL',
        confidence: 'confident',
        summary: 'Creating relational tables, constraints, joins, and structured queries for application data.',
        focusAreas: ['Schema Creation', 'Joins & Filtering', 'Constraints'],
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        confidence: 'learning',
        summary: 'Working with PostgreSQL relational data types, indexing concepts, and SQL standards.',
        focusAreas: ['Relational Modeling', 'Standard SQL', 'Query Writing'],
      },
      {
        id: 'sql',
        name: 'SQL',
        confidence: 'confident',
        summary: 'Writing DDL and DML statements, aggregations, subqueries, and multi-table joins.',
        focusAreas: ['SELECT & Joins', 'Aggregations', 'Normalization'],
      },
      {
        id: 'db-design',
        name: 'Database Design',
        confidence: 'learning',
        summary: 'Structuring ER diagrams, primary/foreign keys, and normalized schemas.',
        focusAreas: ['ER Modeling', 'Normalization', 'Key Relationships'],
      },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control & daily engineering environments',
    iconKey: 'tools',
    skills: [
      {
        id: 'git',
        name: 'Git',
        confidence: 'confident',
        summary: 'Managing branches, commits, diffs, and clean version history across projects.',
        focusAreas: ['Branching', 'Commit Hygiene', 'Merge Workflows'],
      },
      {
        id: 'github',
        name: 'GitHub',
        confidence: 'confident',
        summary: 'Hosting repositories, collaborating with pull requests, and publishing static sites via Pages.',
        focusAreas: ['Repositories', 'Pull Requests', 'GitHub Pages'],
      },
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        confidence: 'confident',
        summary: 'Primary editor for frontend web development, extensions, and integrated terminal workflows.',
        focusAreas: ['Web Workflows', 'Debugging', 'Extensions'],
      },
      {
        id: 'intellij',
        name: 'IntelliJ IDEA',
        confidence: 'confident',
        summary: 'Primary IDE for Core Java development, refactoring, and algorithm practice.',
        focusAreas: ['Java Development', 'Code Navigation', 'Debugger'],
      },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'internverse-ai',
    title: 'InternVerse AI',
    tagline: 'AI-Powered Virtual Internship Simulation Platform.',
    description:
      'An interactive virtual internship simulation platform designed to help students experience structured industry-style tasks, guided project milestones, and skill-building workflows in an AI-assisted environment.',
    highlights: [
      'Structured virtual internship simulation experience tailored for aspiring developers.',
      'Interactive task progression and simulation workflow designed for clarity and engagement.',
      'Source repositories openly maintained on GitHub.',
    ],
    tags: ['AI Simulation', 'Virtual Internship', 'Web Platform'],
    githubUrl: 'https://github.com/madhusree2106-code',
  },
  {
    id: 'feelio',
    title: 'Feelio',
    tagline: 'Mood-Based Recommendation Platform for Movies, Songs, Books & Fun Activities.',
    description:
      'A mood-first discovery experience that curates tailored recommendations across movies, songs, books, and fun activities around how the viewer feels, replacing endless generic scrolling with intentional emotional curation.',
    highlights: [
      'Mood-oriented recommendations spanning movies, songs, books, and fun activities.',
      'Clean, focused presentation keeping multi-category discovery intuitive and distraction-free.',
      'Full source code openly maintained on GitHub.',
    ],
    tags: ['Movies · Songs · Books', 'Fun Activities', 'Mood Matching'],
    githubUrl: 'https://github.com/madhusree2106-code/Feelio',
  },
];

export const LEETCODE_DATA: LeetCodeData = {
  // EDITABLE: Update with your exact LeetCode profile URL (e.g. https://leetcode.com/u/your_username/)
  profileUrl: 'https://leetcode.com/u/madhusree-edit-handle/',
  username: 'madhusree-edit-handle',
  verifiedStats: {
    badgeTitle: 'Yearly & Monthly Badges',
    problemsSolved: '300+ Problems Solved',
    primaryLanguage: 'Java',
    codingAchievements: [
      'Yearly & Monthly LeetCode Badges Earned',
      '300+ Problems Solved Consistently',
      'Consistent daily DSA problem solving in Java',
    ],
  },
};

export const INTERNSHIPS: InternshipEntry[] = [
  {
    id: 'codomax',
    company: 'Codomax Digital Solutions',
    role: 'Web Development Intern',
    status: 'Current Internship',
    period: 'Ongoing',
    summary:
      'Contributing to responsive frontend interfaces, clean web architecture, and modern user experience implementation in an active engineering workflow.',
    certificateId: 'CERT-CDS-WEB-01',
  },
  {
    id: 'codetec',
    company: 'Codec Technologies Pvt. Ltd.',
    role: 'Python Developer Intern',
    period: '13/06/2025 – 13/07/2025',
    summary:
      'Completed the 1 Month AICTE & ICAC Approved internship program as a Python Developer Intern at Codec Technologies Pvt. Ltd.',
    certificateId: 'E19E86-0116588288923',
    customCertificateImage: `${import.meta.env.BASE_URL}assets/aistudio/codec_certificate_216d1ba1.jpeg`,
  },
  {
    id: 'cbava',
    company: 'C-BAVAN (CBAVA)',
    role: 'Java and Python Intern',
    period: '25-07-2025',
    summary:
      'Successfully completed the 30 Day Java Course provided by C-BAVAN alongside foundational Java and Python programming practice.',
    certificateId: 'CBAVAN-25-07-2025',
    customCertificateImage: `${import.meta.env.BASE_URL}assets/aistudio/cbava_388ad417.jpeg`,
  },
];

export const CONTACT_LINKS: ContactLinks = {
  heading: "Let's Connect & Build Something Cool!",
  subheading:
    'Open to software engineering internships, Java & web development collaborations, and meaningful technical conversations.',
  githubUrl: 'https://github.com/madhusree2106-code',
  linkedinUrl: 'https://www.linkedin.com/in/madhusree2106/',
  linkedinPlaceholderNote: 'linkedin.com/in/madhusree2106',
  emailAddress: 'madhusree2106@gmail.com',
  emailPlaceholderNote: 'madhusree2106@gmail.com',
};
