export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Database' | 'Cloud' | 'Development' | 'Version Control' | 'Hackathon';
  credentialId?: string;
  verificationUrl?: string;
  duration?: string;
  certificatePath: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'mysql-querying',
    title: 'MySQL: Querying Data',
    issuer: 'Infosys Springboard',
    date: 'Aug 2026',
    category: 'Database',
    certificatePath: 'assets/certificates/1-12f0a0c4-8f82-4382-95e4-92455f988f53.pdf'
  },
  {
    id: 'mysql-intro',
    title: 'Introduction to MySQL',
    issuer: 'Infosys Springboard',
    date: 'Jul 2026',
    category: 'Database',
    certificatePath: 'assets/certificates/1-1a78333c-6304-46cb-89bc-d388add8c936.pdf'
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    issuer: 'NPTEL / IIT Kharagpur',
    date: 'Jan–Apr 2026',
    duration: '12-week course',
    category: 'Cloud',
    certificatePath: 'assets/certificates/NPTEL26CS55S106740064504521994_copy.pdf'
  },
  {
    id: 'git-mastery',
    title: 'Mastering Git & Project on Git',
    issuer: 'Infosys Springboard',
    date: 'Jan 2026',
    category: 'Version Control',
    certificatePath: 'assets/certificates/1-2fa02ec5-27bd-466e-8b15-bf36798fb0b6.pdf'
  },
  {
    id: 'hackathon-360',
    title: 'International Level Hackathon 360° - 3.0',
    issuer: 'KPR Institute of Engineering and Technology',
    date: '2026',
    category: 'Hackathon',
    certificatePath: 'assets/certificates/INTERNATIONAL LEVEL HACKATHON 360° - 3.O.pdf'
  },
  {
    id: 'internship-cert',
    title: 'Web Development Internship',
    issuer: 'Neelavath Software Solutions',
    date: 'May-Jun 2026',
    category: 'Development',
    certificatePath: 'assets/certificates/Download Internship Certificate _ Nelavath Software Solutions.pdf'
  }
];

export const CERTIFICATE_CATEGORIES = {
  'All': CERTIFICATIONS.length,
  'Database': CERTIFICATIONS.filter(c => c.category === 'Database').length,
  'Cloud': CERTIFICATIONS.filter(c => c.category === 'Cloud').length,
  'Development': CERTIFICATIONS.filter(c => c.category === 'Development').length,
  'Version Control': CERTIFICATIONS.filter(c => c.category === 'Version Control').length,
  'Hackathon': CERTIFICATIONS.filter(c => c.category === 'Hackathon').length
};
