export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  name: string;
  tagline?: string;
  badge?: string;
  description: string;
  technologies: string[];
  architecture: string[];
  keyFeatures: string[];
  whatILearned: string[];
  highlights?: ProjectHighlight[];
  sourceCode?: string;
  liveDemo?: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'eduvault',
    name: 'EduVault',
    tagline: 'Intelligent Digital Academic Identity & Student Management System',
    badge: 'Featured • Full-Stack Mobile App (Flagship)',
    description:
      'A unified three-role college ecosystem (Admin, Faculty, Student) built to replace scattered academic records with digital student IDs, QR-verified academic passports, OTP-secured exam workflows, and data-driven academic intelligence.',
    technologies: [
      'Flutter',
      'Dart',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcrypt'
    ],
    architecture: [
      'Express.js REST API with MongoDB & Mongoose schemas',
      'Role-Based Access Control (RBAC) across Admin, Faculty, and Student roles',
      'JWT authentication with bcrypt password hashing',
      'Cryptographically unique QR verification tokens',
      'Centralized multi-environment network configuration'
    ],
    keyFeatures: [
      '37 Admin Modules covering institution, department, timetable, exam schemes, and audit logs',
      'Faculty workflows for attendance, internal/external marks, CO analysis, and OTP-secured exam papers',
      'Digital Student ID, QR Academic Passport, and verified student portfolio',
      'AI Academic Mentor, attendance prediction, What-if GPA calculator, and placement readiness'
    ],
    whatILearned: [
      'Designing large-scale multi-role RBAC systems across Flutter and Node.js',
      'Securing sensitive academic workflows with JWT, bcrypt, OTP verification, and QR tokens',
      'Validating complex institutional workflows with backend, role-based E2E, and Flutter test suites'
    ],
    highlights: [
      {
        title: 'Architecture & Security',
        detail:
          'Express.js REST API with MongoDB/Mongoose, Role-Based Access Control (RBAC), JWT authentication, bcrypt password hashing, and cryptographically unique QR verification tokens.'
      },
      {
        title: 'Admin Module (37 Modules)',
        detail:
          'Institution, department, semester, class, and timetable management; faculty teaching assignments; configurable exam/marks schemes; digital ID & certificate verification; institutional analytics and audit logs.'
      },
      {
        title: 'Faculty Module',
        detail:
          'Assigned classes and subjects, attendance session management, configurable internal (60/40) and external (50/50, 60/40) marks workflows, Course Outcome (CO) analysis, lesson progress tracking, and OTP-verified secure question paper submission.'
      },
      {
        title: 'Student Module & Intelligence',
        detail:
          'Digital Student ID, QR Academic Passport, attendance prediction, What-if GPA calculator, AI Academic Mentor, smart study planner, skill gap analysis, placement readiness, resume builder, and verified student portfolio.'
      },
      {
        title: 'Validation',
        detail:
          'Verified across backend, role-based E2E, and Flutter test suites, with centralized multi-environment network configuration.'
      }
    ],
    featured: true
  },
  {
    id: 'college-portal',
    name: 'College Academic Portal',
    description:
      'Developed a web portal with login-based, role-restricted access and a MySQL backend for centralized management of student records.',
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
