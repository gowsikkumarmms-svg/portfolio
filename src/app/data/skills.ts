export interface Skill {
  name: string;
  category: string;
  relatedSkills: string[];
  description: string;
}

export const SKILLS: Skill[] = [
  {
    name: 'SQL',
    category: 'Database',
    relatedSkills: ['MySQL', 'PostgreSQL', 'DBMS'],
    description: 'Query design, optimization, and database fundamentals'
  },
  {
    name: 'MySQL',
    category: 'Database',
    relatedSkills: ['SQL', 'DBMS'],
    description: 'Relational database design and management'
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    relatedSkills: ['SQL', 'DBMS'],
    description: 'Advanced relational database systems'
  },
  {
    name: 'DBMS',
    category: 'Database',
    relatedSkills: ['SQL', 'MySQL', 'PostgreSQL'],
    description: 'Database management systems fundamentals'
  },
  {
    name: 'Java',
    category: 'Programming',
    relatedSkills: ['OOP'],
    description: 'Object-oriented application development'
  },
  {
    name: 'JavaScript',
    category: 'Web',
    relatedSkills: ['HTML', 'CSS'],
    description: 'Interactive web application development'
  },
  {
    name: 'HTML',
    category: 'Web',
    relatedSkills: ['CSS', 'JavaScript'],
    description: 'Semantic markup and document structure'
  },
  {
    name: 'CSS',
    category: 'Web',
    relatedSkills: ['HTML', 'JavaScript'],
    description: 'Responsive design and styling'
  },
  {
    name: 'C',
    category: 'Programming',
    relatedSkills: ['OOP', 'Data Structures'],
    description: 'Procedural programming and systems concepts'
  },
  {
    name: 'Git',
    category: 'Tools',
    relatedSkills: ['GitHub'],
    description: 'Version control and collaboration'
  },
  {
    name: 'GitHub',
    category: 'Tools',
    relatedSkills: ['Git'],
    description: 'Repository hosting and project management'
  },
  {
    name: 'OOP',
    category: 'Core CS',
    relatedSkills: ['Java', 'C'],
    description: 'Object-oriented programming principles'
  },
  {
    name: 'Data Structures',
    category: 'Core CS',
    relatedSkills: ['C', 'Java'],
    description: 'Algorithms and data structure fundamentals'
  },
  {
    name: 'Operating Systems',
    category: 'Core CS',
    relatedSkills: [],
    description: 'OS concepts and process management'
  },
  {
    name: 'Computer Networks',
    category: 'Core CS',
    relatedSkills: [],
    description: 'Network protocols and communication'
  },
  {
    name: 'Cloud Computing',
    category: 'Core CS',
    relatedSkills: [],
    description: 'Cloud infrastructure fundamentals'
  }
];

export const SKILL_CATEGORIES = {
  'Database Engineering': ['SQL', 'MySQL', 'PostgreSQL', 'DBMS'],
  'Programming': ['Java', 'JavaScript', 'C'],
  'Web Technologies': ['HTML', 'CSS', 'JavaScript'],
  'Tools & Platforms': ['Git', 'GitHub'],
  'Core Computer Science': ['OOP', 'Data Structures', 'Operating Systems', 'Computer Networks', 'Cloud Computing']
};
