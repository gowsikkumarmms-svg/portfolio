export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
  type: 'internship' | 'experience';
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'web-dev-intern',
    title: 'Web Development Intern',
    company: 'Synovers',
    location: 'Coimbatore',
    startDate: 'Nov 2025',
    endDate: 'Dec 2025',
    description: [
      'Worked on assigned web development tasks under mentor guidance, applying core HTML, CSS, and JavaScript skills to live project work.',
      'Gained practical exposure to a professional development workflow, including task assignment, code review, and iteration based on mentor feedback.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    type: 'internship'
  },
  {
    id: 'ai-ml-intern',
    title: 'AI & Machine Learning App Development Intern',
    company: 'Neelavath Software Solutions',
    location: 'Remote',
    startDate: 'May 2026',
    endDate: 'Jun 2026',
    description: [
      'Completed a 4-week internship in AI/ML application development, working on assigned tasks under mentor guidance.',
      'Gained hands-on exposure to how AI/ML capabilities are integrated into application-level development.'
    ],
    technologies: ['AI/ML', 'Application Development'],
    type: 'internship'
  }
];
