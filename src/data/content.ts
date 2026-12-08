// ============================================================
// Every piece of text and every link on the site lives here.
// Only facts from Kyle's resume: nothing invented.
// ============================================================

export type DiagramKey =
  | 'adder'
  | 'bfs'
  | 'dp'
  | 'halfAdder'
  | 'graph'
  | 'curve'
  | 'dots'
  | 'chain'
  | 'bars'
  | 'roadmap';

export interface Link {
  label: string;
  href: string;
}

export const profile = {
  name: 'Kyle Dang',
  fullName: 'Kyle (Khoa) Dang',
  headline: 'Computer Engineering student at Drexel University',
  tagline: 'I build digital circuits in Verilog and solve algorithm problems for ICPC.',
  location: 'Philadelphia, PA',
  photo: '/profile.jpg',
  intro: [
    "I'm a Computer Engineering student in the Honors Program at Drexel University. I'm interested in digital hardware: how logic gates become adders, and how small, reusable modules add up to larger circuits.",
    "I'm learning Verilog RTL from the ground up, covering combinational and sequential logic, module hierarchy, and simulation with testbenches. So far I've built ripple-carry, carry-select and adder-subtractor circuits.",
    'I also compete in programming contests. I placed 37th at the ICPC North America Mid-Atlantic Regional in November 2026, and I train every day on CSES and LeetCode, with 185 solutions published on GitHub.',
    "I'm open to co-op and internship opportunities.",
  ],
  links: [
    { label: 'Email', href: 'mailto:dangmkhoa2522@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kyledang2522/' },
    { label: 'GitHub', href: 'https://github.com/kct26' },
  ] as Link[],
};

// Big numbers shown under the intro: all straight from the resume.
export const stats: { value: string; label: string }[] = [
  { value: '37th', label: 'ICPC NA Mid-Atlantic Regional' },
  { value: '185', label: 'algorithm problems solved and published' },
  { value: '300+', label: 'children taught through volunteering' },
];

export const heroFigures: { diagram: DiagramKey; caption: string }[] = [
  {
    diagram: 'adder',
    caption:
      'A 4-bit ripple-carry adder built from full-adder modules: 0111 + 0001 = 1000, with the carry rippling from bit 0 to bit 3.',
  },
  {
    diagram: 'bfs',
    caption: 'Breadth-first search visiting a graph one layer at a time. Numbers are distances from the source.',
  },
  {
    diagram: 'dp',
    caption:
      'Counting grid paths with dynamic programming: each cell is the sum of the cell above it and the cell to its left.',
  },
];

export const focusAreas: { title: string; description: string; diagram: DiagramKey }[] = [
  {
    title: 'Digital Hardware',
    description: 'Verilog RTL: combinational and sequential logic, reusable modules, simulation and testbenches.',
    diagram: 'halfAdder',
  },
  {
    title: 'Competitive Programming',
    description: 'ICPC training in C++: graphs, sorting and searching, and dynamic programming.',
    diagram: 'graph',
  },
  {
    title: 'Mathematics',
    description: 'Linear algebra and multivariable calculus. Competed in the William Lowell Putnam Competition.',
    diagram: 'curve',
  },
  {
    title: 'Teaching',
    description: 'Co-founded a volunteer program that taught math, internet safety and programming to 300+ children.',
    diagram: 'dots',
  },
];

export interface Project {
  title: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  links: Link[];
  diagram: DiagramKey;
}

export const projects: Project[] = [
  {
    title: 'Verilog RTL Practice',
    period: 'Ongoing',
    description:
      'Working through the HDLBits Verilog problem set, from vectors toward finite state machines and sequential design.',
    highlights: [
      'Completed 36 exercises covering vectors, module hierarchy and procedural blocks.',
      'Built ripple-carry, carry-select and adder-subtractor circuits from reusable modules, with latch-free combinational logic.',
    ],
    tags: ['Verilog', 'HDLBits'],
    links: [],
    diagram: 'chain',
  },
  {
    title: 'Algorithm Solutions',
    period: 'Ongoing',
    description: 'Daily ICPC training, published as two public repositories organized by topic.',
    highlights: [
      'Solved and published 185 problems: 129 CSES problems in C++ and 56 LeetCode problems in Python.',
      'Includes 36 graph, 35 sorting and searching, and 22 dynamic-programming problems.',
    ],
    tags: ['C++', 'Python'],
    links: [
      { label: 'CSES solutions', href: 'https://github.com/kct26/CSES-SOLUTIONS' },
      { label: 'LeetCode solutions', href: 'https://github.com/kct26/Algole' },
    ],
    diagram: 'bars',
  },
  {
    title: 'KDCP: Competitive Programming Roadmap',
    period: '2026',
    description: 'A 12-month competitive programming roadmap with notes, C++ reference code and curated problems.',
    highlights: [
      'Each topic has an explanation, C++ reference code and a list of practice problems.',
      'Problems are drawn from Codeforces, CSES, AtCoder and Kattis.',
    ],
    tags: ['C++', 'Web'],
    links: [{ label: 'Source', href: 'https://github.com/kct26/kdcp' }],
    diagram: 'roadmap',
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Selected Participant, Virtual Discovery Event',
    org: 'Susquehanna International Group (SIG)',
    period: 'Dec 2026',
    location: 'Virtual',
    bullets: [
      'Selected from hundreds of applicants for an industry discovery program exploring quantitative trading, technology, and strategic problem-solving.',
    ],
  },
  {
    role: 'Co-Founder, Digital Skills Education Project',
    org: "In partnership with SOS Children's Village Go Vap",
    period: 'Jun 2024 – Aug 2026',
    location: 'Ho Chi Minh City, Vietnam',
    bullets: [
      'Taught math, internet safety and introductory programming to 300+ children, with weekly in-person and Zoom lessons.',
    ],
  },
  {
    role: 'Event Coordinator, Lumiere LHP Photography Club',
    org: 'Le Hong Phong High School for the Gifted',
    period: 'Dec 2023 – May 2026',
    location: 'Ho Chi Minh City, Vietnam',
    bullets: ["Led a 15-person team running school events and grew the club's social media page to 54,000+ followers."],
  },
];

export const awards: { result: string; event: string; date: string }[] = [
  { result: '37th Place', event: 'ICPC North America Mid-Atlantic Regional', date: 'Nov 2026' },
  { result: 'Competitor', event: 'William Lowell Putnam Mathematical Competition', date: 'Dec 2026' },
  { result: 'Third Place in Informatics', event: 'Ho Chi Minh City Excellent Student Contest, Grade 12', date: 'Mar 2026' },
  { result: 'Honorable Mention', event: 'ICPC Vietnam National Programming Contest', date: 'Nov 2024' },
  { result: 'Honorable Mention', event: 'ICPC Vietnam Northern Provincial Programming Contest', date: 'Oct 2024' },
  { result: 'Honorable Mention', event: 'ICPC Vietnam Central Provincial Programming Contest', date: 'Sep 2024' },
  { result: 'Second Place in Mathematics', event: 'Ho Chi Minh City Excellent Student Contest, Grade 9', date: 'Mar 2023' },
];

export interface EducationEntry {
  school: string;
  degree: string;
  period: string;
  location: string;
  details: { label: string; text: string }[];
}

export const education: EducationEntry[] = [
  {
    school: 'Drexel University',
    degree: 'B.S. in Computer Engineering, Honors Program',
    period: 'Expected June 2030',
    location: 'Philadelphia, PA',
    details: [
      {
        label: 'Coursework',
        text: 'Digital Logic Design, Programming for Engineers, Physics I (Mechanics), Physics II (Electricity & Magnetism), Linear Algebra, Multivariable Calculus, Engineering Design & Data Analysis',
      },
    ],
  },
  {
    school: 'Le Hong Phong High School for the Gifted',
    degree: 'High School Diploma, Mathematics Specialized Program',
    period: 'May 2026',
    location: 'Ho Chi Minh City, Vietnam',
    details: [
      { label: 'GPA', text: '9.2/10 · SAT 1500 (Math 790)' },
      {
        label: 'AP',
        text: 'Calculus BC (5), Computer Science A (5), Physics C: Mechanics (4), Physics C: Electricity & Magnetism (4)',
      },
    ],
  },
];

export const languages = 'Vietnamese (native) · English (fluent, IELTS 8.0)';
