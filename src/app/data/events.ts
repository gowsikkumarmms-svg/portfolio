export interface TechnicalEvent {
  id: string;
  title: string;
  category: string;
  role: string;
  shortDescription: string;
  fullDescription: string;
  topicsCovered: string[];
  keyHighlights: string[];
  date?: string;
  venue?: string;
  badge: string;
  icon: string;
}

export const TECHNICAL_EVENTS: TechnicalEvent[] = [
  {
    id: 'linkedin-profile-makeover',
    title: 'LinkedIn Profile Makeover',
    category: 'Career & Professional Growth',
    role: 'Session Speaker & Facilitator',
    badge: 'CAREER',
    icon: 'profile',
    shortDescription: 'Interactive session on personal branding, technical resume alignment, and high-impact LinkedIn profiles for developers.',
    fullDescription: 'Guided students and peers through optimizing their LinkedIn presence for technology recruitment, covering headline structure, technical summary crafting, showcasing engineering projects, and strategic networking with tech recruiters.',
    topicsCovered: [
      'Profile Headline & Summary Optimization',
      'Showcasing Projects & Technical Skills',
      'Networking Strategies for Tech Opportunities',
      'Algorithm Visibility & Search Optimization'
    ],
    keyHighlights: [
      'Actionable profile reviews and critique',
      'Step-by-step optimization framework',
      'Tips for cold-outreach and tech networking'
    ]
  },
  {
    id: 'sql-engineering',
    title: 'SQL Engineering',
    category: 'Database & Backend',
    role: 'Technical Trainer',
    badge: 'DATABASE',
    icon: 'database',
    shortDescription: 'Deep dive into relational database concepts, query optimization, indexing, and schema architecture.',
    fullDescription: 'Comprehensive technical workshop focusing on relational database engineering, practical SQL queries, multi-table joins, subqueries, indexing mechanics, and database design fundamentals.',
    topicsCovered: [
      'Relational Database Modeling & Normalization',
      'Complex Queries, Aggregations & Joins',
      'Indexing Strategies & Performance Tuning',
      'Data Integrity & Constraints'
    ],
    keyHighlights: [
      'Hands-on query execution exercises',
      'Real-world schema design walkthroughs',
      'Query execution plan analysis'
    ]
  },
  {
    id: 'vscode-masterclass',
    title: 'VS Code Masterclass',
    category: 'Developer Tooling & Productivity',
    role: 'Workshop Host',
    badge: 'TOOLING',
    icon: 'code',
    shortDescription: 'Mastering modern development workflows, essential extensions, shortcuts, and debugging in Visual Studio Code.',
    fullDescription: 'Practical masterclass geared towards accelerating developer productivity within Visual Studio Code, exploring advanced keyboard navigation, essential extension ecosystem, integrated terminal workflows, debugging, and Git integration.',
    topicsCovered: [
      'Advanced Keyboard Shortcuts & Command Palette',
      'Curated Extension Ecosystem for Full-Stack Devs',
      'Integrated Debugging & Breakpoint Workflows',
      'Source Control & Conflict Resolution in VS Code'
    ],
    keyHighlights: [
      'Live productivity workflows demonstration',
      'Custom settings, snippets, and themes configuration',
      'Interactive Q&A on debugging real-world code'
    ]
  },
  {
    id: 'build-and-push',
    title: 'Build and Push',
    category: 'Version Control & DevOps',
    role: 'Technical Workshop Lead',
    badge: 'GIT & DEVOPS',
    icon: 'git',
    shortDescription: 'Hands-on session mastering Git workflows, repository management, branching strategies, and pushing code cleanly.',
    fullDescription: 'Interactive workshop on version control discipline, remote repositories on GitHub, branching models, pull requests, handling merge conflicts, and publishing clean open-source code.',
    topicsCovered: [
      'Git Fundamentals (Init, Staging, Commits, History)',
      'Branching Strategies & Feature Branch Workflows',
      'Collaborative GitHub Pull Requests & Reviews',
      'Resolving Merge Conflicts & Clean Rebase Practices'
    ],
    keyHighlights: [
      'Collaborative live repository exercise',
      'Branch protection and commit message hygiene',
      'Troubleshooting common Git errors'
    ]
  },
  {
    id: 'figma-flow',
    title: 'Figma Flow',
    category: 'UI/UX & Product Design',
    role: 'Design & UI Facilitator',
    badge: 'UI/UX DESIGN',
    icon: 'figma',
    shortDescription: 'UI/UX design workshop focusing on design systems, auto-layout, interactive prototypes, and developer handoff.',
    fullDescription: 'Design session bridging UI/UX concepts and frontend implementation, demonstrating Figma interface fundamentals, design tokens, responsive auto-layout, interactive prototyping, and seamless developer handoff.',
    topicsCovered: [
      'UI/UX Design Principles & Visual Hierarchy',
      'Figma Components, Variants & Auto-Layout',
      'Interactive Prototyping & Micro-Interactions',
      'Design Token Management & Dev Mode Handoff'
    ],
    keyHighlights: [
      'Building a responsive UI component from scratch',
      'Interactive wireframing to prototype workflow',
      'Aligning Figma designs with CSS implementation'
    ]
  }
];
