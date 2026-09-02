export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  architecture: string[];
  keyFeatures: string[];
  whatILearned: string[];
  sourceCode?: string;
  liveDemo?: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'college-portal',
    name: 'College Academic Portal',
    description: 'Developed a web portal with login-based, role-restricted access and a MySQL backend for centralized management of student records.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    architecture: [
      'User Login System',
      'Role-Based Access Control',
      'Web Interface',
      'MySQL Database',
      'Student Records Management'
    ],
    keyFeatures: [
      'Secure login authentication',
      'Role-based user access (Admin, Faculty, Student)',
      'Student record management',
      'Responsive web interface',
      'Database-driven data persistence'
    ],
    whatILearned: [
      'Web application architecture with frontend and database layers',
      'User authentication and authorization principles',
      'Database design for multi-user systems',
      'Building role-based access control',
      'Frontend-backend communication'
    ],
    featured: true
  }
];
