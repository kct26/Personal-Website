// ============================================================
// Every piece of text and every link on the site lives here.
// Only facts from Kyle's resume: nothing invented.
// ============================================================

export type DiagramKey =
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
  fullName: 'Kyle Dang',
  headline: 'Computer Engineering student at Drexel University',
  location: 'Philadelphia, PA',
  photo: '/profile.jpg',
  intro: [
    "I'm a Computer Engineering student in the Honors Program at Drexel University. My main interest is digital hardware: how logic gates become adders, and how small, reusable modules add up to larger circuits.",
    "I'm learning Verilog RTL from the ground up, covering combinational and sequential logic, module hierarchy, and simulation with testbenches. So far I've built ripple-carry, carry-select and adder-subtractor circuits, and I'm moving on to finite state machines and sequential design.",
    'Algorithms are my second focus. I train for ICPC in C++ every day, placed 37th at the ICPC North America Mid-Atlantic Regional in November 2026, and have published 185 solutions on GitHub.',
  ],
  links: [
    { label: 'Email', href: 'mailto:dangmkhoa2522@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kyledang2522/' },
    { label: 'GitHub', href: 'https://github.com/kct26' },
  ] as Link[],
};

// Straight from the resume's Technical Skills section.
export const skills: { label: string; items: string }[] = [
  { label: 'Languages', items: 'Verilog, C++, Python' },
  { label: 'Hardware', items: 'Combinational and sequential logic, modular RTL, simulation and testbenches' },
  { label: 'Tools', items: 'Git, GitHub, Linux (shell scripting)' },
];

export interface FocusArea {
  title: string;
  description: string;
  points: string[];
  diagram: DiagramKey;
}

export const focusAreas: FocusArea[] = [
  {
    title: 'Digital Hardware',
    description:
      'My main focus. I describe digital circuits in Verilog as small, reusable modules and check them in simulation with testbenches.',
    points: [
      '36 HDLBits exercises: vectors, module hierarchy, procedural blocks',
      'Built ripple-carry, carry-select and adder-subtractor circuits',
      'Next: finite state machines and sequential design',
    ],
    diagram: 'halfAdder',
  },
  {
    title: 'Algorithms & Competitive Programming',
    description: 'I train for ICPC in C++ every day and publish my solutions, organized by topic.',
    points: [
      '37th, ICPC North America Mid-Atlantic Regional (Nov 2026)',
      '185 problems published: 129 CSES in C++, 56 LeetCode in Python',
      'HackerRank Problem Solving (Intermediate) certificate',
    ],
    diagram: 'graph',
  },
  {
    title: 'Mathematics',
    description: 'I come from a specialized mathematics program, and math is the base for both hardware and algorithms.',
    points: [
      'Competed in the William Lowell Putnam Competition (Dec 2026)',
      'Second Place in Mathematics, HCMC Excellent Student Contest (Grade 9)',
      'Linear Algebra and Multivariable Calculus at Drexel',
    ],
    diagram: 'curve',
  },
];

export const certifications: { title: string; issuer: string; date?: string }[] = [
  { title: 'Galactic Problem Solver', issuer: '2026 NASA Space Apps Challenge', date: 'Nov 2026' },
  { title: 'Problem Solving (Intermediate)', issuer: 'HackerRank' },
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
    links: [{ label: 'Try the adder demo', href: '#demos' }],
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
        text: 'Digital Logic Design, Programming for Engineers, Physics II (Electricity & Magnetism), Linear Algebra, Multivariable Calculus',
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
