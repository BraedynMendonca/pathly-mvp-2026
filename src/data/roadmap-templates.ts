import { Difficulty, ResourceType } from "@/types/roadmap";

export interface RoadmapResourceTemplate {
  title: string;
  type: ResourceType;
  description: string;
  link?: string;
}

export interface RoadmapPhaseTemplate {
  title: string;
  description: string;
  duration: string;
  skills: string[];
  resources: RoadmapResourceTemplate[];
}

export interface RoadmapTemplate {
  goal: string;
  summary: string;
  difficulty: Difficulty;
  estimatedDuration: string;
  phases: RoadmapPhaseTemplate[];
}

export const roadmapTemplates: RoadmapTemplate[] = [
  {
    goal: "Become a software engineer",
    summary:
      "Build a strong technical foundation, practice by shipping projects, and develop job-ready skills for interviews and team collaboration.",
    difficulty: "Intermediate",
    estimatedDuration: "6 months at 1 hour/day",
    phases: [
      {
        title: "Foundations",
        description: "Learn how software works, from logic to the web.",
        duration: "4 weeks",
        skills: [
          "Programming basics with JavaScript",
          "Git and GitHub workflow",
          "How the internet and browsers work",
          "Command line essentials",
        ],
        resources: [
          {
            title: "JavaScript.info",
            type: "article",
            description: "Comprehensive beginner-to-advanced JavaScript guide.",
            link: "https://example.com/javascript-info",
          },
          {
            title: "Git & GitHub Crash Course",
            type: "video",
            description: "Step-by-step intro to version control and collaboration.",
            link: "https://example.com/git-course",
          },
        ],
      },
      {
        title: "Core Development Skills",
        description: "Build practical frontend and backend capabilities.",
        duration: "6 weeks",
        skills: [
          "HTML and modern CSS",
          "React fundamentals",
          "REST APIs and JSON",
          "Node.js basics",
        ],
        resources: [
          {
            title: "Full Stack Open",
            type: "course",
            description: "Hands-on full-stack curriculum with React and Node.",
            link: "https://example.com/fullstack-open",
          },
          {
            title: "Frontend Mentor",
            type: "practice",
            description: "Practice building responsive UI challenges.",
            link: "https://example.com/frontend-mentor",
          },
        ],
      },
      {
        title: "Practice Projects",
        description: "Turn theory into portfolio-ready projects.",
        duration: "4 weeks",
        skills: [
          "Project planning and scope definition",
          "State management and data fetching",
          "Authentication basics",
          "Deployment with Vercel or Netlify",
        ],
        resources: [
          {
            title: "Build a Full-Stack App",
            type: "project",
            description: "End-to-end guided project from idea to deployment.",
            link: "https://example.com/fullstack-project",
          },
          {
            title: "Deploying Web Apps",
            type: "article",
            description: "Checklist for production-ready launches.",
            link: "https://example.com/deploy-guide",
          },
        ],
      },
      {
        title: "Advanced Topics",
        description: "Strengthen code quality and scalability understanding.",
        duration: "5 weeks",
        skills: [
          "TypeScript for safer code",
          "Testing with unit and integration tests",
          "System design basics",
          "Performance optimization",
        ],
        resources: [
          {
            title: "TypeScript Handbook",
            type: "article",
            description: "Official docs for practical TypeScript usage.",
            link: "https://example.com/typescript-handbook",
          },
          {
            title: "Testing JavaScript Applications",
            type: "course",
            description: "Test strategies for modern web apps.",
            link: "https://example.com/testing-course",
          },
        ],
      },
      {
        title: "Job Prep",
        description:
          "Package your skills into a portfolio, resume, and interview readiness.",
        duration: "5 weeks",
        skills: [
          "Build a portfolio with 3-4 projects",
          "Resume and LinkedIn optimization",
          "Behavioral + technical interview practice",
          "Networking and application strategy",
        ],
        resources: [
          {
            title: "LeetCode Roadmap",
            type: "practice",
            description: "Structured coding interview question progression.",
            link: "https://example.com/leetcode-roadmap",
          },
          {
            title: "Tech Interview Handbook",
            type: "article",
            description: "Interview prep framework and resources.",
            link: "https://example.com/interview-handbook",
          },
        ],
      },
    ],
  },
  {
    goal: "Learn UI/UX design",
    summary:
      "Develop visual design instincts, user research habits, and practical product design workflows for modern digital experiences.",
    difficulty: "Beginner",
    estimatedDuration: "4 months at 1 hour/day",
    phases: [
      {
        title: "Design Foundations",
        description: "Understand principles behind great interfaces.",
        duration: "3 weeks",
        skills: [
          "Typography fundamentals",
          "Color, spacing, and visual hierarchy",
          "Design systems basics",
          "Accessibility fundamentals",
        ],
        resources: [
          {
            title: "Refactoring UI Principles",
            type: "video",
            description: "Practical visual design principles for product interfaces.",
            link: "https://example.com/refactoring-ui",
          },
          {
            title: "Laws of UX",
            type: "article",
            description: "Key psychological principles for better experiences.",
            link: "https://example.com/laws-of-ux",
          },
        ],
      },
      {
        title: "UX Research and Flows",
        description: "Learn to solve real user problems intentionally.",
        duration: "4 weeks",
        skills: [
          "User interviews and persona creation",
          "Journey mapping",
          "Information architecture",
          "Wireframing user flows",
        ],
        resources: [
          {
            title: "UX Research Crash Course",
            type: "course",
            description: "Beginner-friendly guide to user research methods.",
            link: "https://example.com/ux-research",
          },
          {
            title: "Miro Flow Mapping Templates",
            type: "practice",
            description: "Templates for user flows and journey maps.",
            link: "https://example.com/miro-flow",
          },
        ],
      },
      {
        title: "UI Execution in Figma",
        description: "Turn ideas into polished interface designs.",
        duration: "4 weeks",
        skills: [
          "Figma components and variants",
          "Auto layout and constraints",
          "Responsive layout design",
          "High-fidelity mockups",
        ],
        resources: [
          {
            title: "Figma for Product Designers",
            type: "video",
            description: "Hands-on tutorials from wireframe to hi-fi UI.",
            link: "https://example.com/figma-ui",
          },
          {
            title: "Figma Community Kits",
            type: "project",
            description: "Reverse-engineer quality UI kits and patterns.",
            link: "https://example.com/figma-kits",
          },
        ],
      },
      {
        title: "Portfolio and Feedback",
        description: "Build case studies that communicate your design process.",
        duration: "5 weeks",
        skills: [
          "Case study storytelling",
          "Presenting design decisions",
          "Critique and iteration loops",
          "Portfolio publication",
        ],
        resources: [
          {
            title: "UX Portfolio Playbook",
            type: "article",
            description: "Structure your project narrative for recruiters.",
            link: "https://example.com/ux-portfolio",
          },
          {
            title: "Daily UI Challenges",
            type: "practice",
            description: "Sharpen speed and visual creativity daily.",
            link: "https://example.com/daily-ui",
          },
        ],
      },
    ],
  },
  {
    goal: "Master SAT math",
    summary:
      "Build confidence across algebra, advanced math, and problem-solving under timed conditions with targeted practice loops.",
    difficulty: "Intermediate",
    estimatedDuration: "3 months at 1 hour/day",
    phases: [
      {
        title: "Diagnostic and Fundamentals",
        description: "Find gaps and lock in essential concepts first.",
        duration: "2 weeks",
        skills: [
          "Take a full SAT math diagnostic",
          "Linear equations and inequalities",
          "Ratios, proportions, and percentages",
          "Calculator and no-calculator strategy",
        ],
        resources: [
          {
            title: "Bluebook SAT Practice Test",
            type: "practice",
            description: "Official digital SAT diagnostic benchmark.",
            link: "https://example.com/bluebook",
          },
          {
            title: "Khan Academy SAT Math",
            type: "course",
            description: "Personalized SAT math prep modules.",
            link: "https://example.com/khan-sat",
          },
        ],
      },
      {
        title: "Core SAT Domains",
        description: "Strengthen problem types that appear most often.",
        duration: "5 weeks",
        skills: [
          "Heart of algebra",
          "Problem solving and data analysis",
          "Passport to advanced math",
          "Geometry and trigonometry essentials",
        ],
        resources: [
          {
            title: "College Board Question Bank",
            type: "practice",
            description: "Domain-specific official practice questions.",
            link: "https://example.com/collegeboard-bank",
          },
          {
            title: "SAT Math Topic Videos",
            type: "video",
            description: "Targeted walkthroughs of high-frequency topics.",
            link: "https://example.com/sat-math-videos",
          },
        ],
      },
      {
        title: "Timed Sections and Review",
        description: "Train pacing and reduce careless errors.",
        duration: "3 weeks",
        skills: [
          "Timed section drills",
          "Error log analysis",
          "Question triage strategy",
          "Mental math shortcuts",
        ],
        resources: [
          {
            title: "SAT Timing Simulator",
            type: "practice",
            description: "Practice under realistic timing pressure.",
            link: "https://example.com/timing-simulator",
          },
          {
            title: "Error Log Template",
            type: "project",
            description: "Track and fix recurring mistakes systematically.",
            link: "https://example.com/error-log",
          },
        ],
      },
      {
        title: "Final Polishing",
        description: "Peak before exam day with confidence routines.",
        duration: "2 weeks",
        skills: [
          "Weekly full-length practice tests",
          "Final formula and concept review",
          "Stress management and sleep planning",
          "Exam-day checklist",
        ],
        resources: [
          {
            title: "Last 14 Days SAT Plan",
            type: "article",
            description: "Structured final review strategy.",
            link: "https://example.com/sat-final-plan",
          },
        ],
      },
    ],
  },
  {
    goal: "Start a small online business",
    summary:
      "Validate a real market need, build an offer, launch fast, and optimize growth with lightweight systems.",
    difficulty: "Intermediate",
    estimatedDuration: "5 months at 1 hour/day",
    phases: [
      {
        title: "Niche and Offer Validation",
        description: "Identify a real problem and prove demand early.",
        duration: "4 weeks",
        skills: [
          "Audience and niche selection",
          "Customer pain-point interviews",
          "Offer positioning",
          "Simple pricing strategy",
        ],
        resources: [
          {
            title: "Lean Market Validation Guide",
            type: "article",
            description: "Validate ideas before building expensive systems.",
            link: "https://example.com/market-validation",
          },
          {
            title: "Customer Interview Script",
            type: "project",
            description: "Template for validating demand with real users.",
            link: "https://example.com/interview-script",
          },
        ],
      },
      {
        title: "Brand and Store Setup",
        description: "Build a credible online presence quickly.",
        duration: "5 weeks",
        skills: [
          "Basic visual branding",
          "Storefront setup (Shopify or similar)",
          "Payment and fulfillment setup",
          "Landing page copywriting",
        ],
        resources: [
          {
            title: "Shopify Beginner Setup",
            type: "video",
            description: "Step-by-step storefront creation tutorial.",
            link: "https://example.com/shopify-setup",
          },
          {
            title: "Conversion Copy Basics",
            type: "article",
            description: "Write clear copy that drives action.",
            link: "https://example.com/conversion-copy",
          },
        ],
      },
      {
        title: "Acquisition and Content",
        description: "Create predictable channels to get your first customers.",
        duration: "5 weeks",
        skills: [
          "Organic social content strategy",
          "Basic paid ad testing",
          "Email list growth",
          "Simple analytics tracking",
        ],
        resources: [
          {
            title: "Meta Ads Starter Plan",
            type: "course",
            description: "Beginner-friendly ad setup and testing framework.",
            link: "https://example.com/meta-ads",
          },
          {
            title: "Email Welcome Sequence",
            type: "project",
            description: "Template sequence for nurturing new subscribers.",
            link: "https://example.com/email-sequence",
          },
        ],
      },
      {
        title: "Operations and Growth",
        description: "Systemize fulfillment and improve unit economics.",
        duration: "6 weeks",
        skills: [
          "Customer support workflows",
          "Inventory and order operations",
          "Retention and repeat purchase tactics",
          "Monthly growth review cadence",
        ],
        resources: [
          {
            title: "Small Business KPI Tracker",
            type: "practice",
            description: "Track CAC, conversion, and repeat rate monthly.",
            link: "https://example.com/kpi-tracker",
          },
          {
            title: "Retention Playbook",
            type: "article",
            description: "Repeat purchase and loyalty tactics for small teams.",
            link: "https://example.com/retention-playbook",
          },
        ],
      },
    ],
  },
];
