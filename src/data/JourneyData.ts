export interface JourneyRole {
  id: number
  position: string
  startDate: string
  endDate: string | null
  includeEndMonth?: boolean
  employmentType?: string
  description: string
  achievements?: string[]
  color?: string
}

export interface JourneyItem {
  id: number
  organization: string
  category: 'Professional' | 'Academic'
  location: string
  roles: JourneyRole[]
}

export const journeyData: JourneyItem[] = [
  {
    id: 1,
    organization: 'Amity University',
    category: 'Academic',
    location: 'Uttar Pradesh, India',

    roles: [
      {
        id: 101,
        position: 'B.Tech in Computer Science & Engineering',
        startDate: '2019-06-01',
        endDate: '2023-06-30',
        includeEndMonth: false,
        description:
          'Bachelor of Technology in Computer Science and Engineering.',
      },
    ],
  },

  {
    id: 2,
    organization: 'EESL',
    category: 'Professional',
    location: 'New Delhi, India',

    roles: [
      {
        id: 201,
        position: 'Software Engineer Intern',
        employmentType: 'Internship',
        startDate: '2023-07-01',
        endDate: '2023-10-01',
        includeEndMonth: false,
        color: '#76BFFF',

        description:
          'Energy Efficiency Services Limited',

        achievements: [
          'Improved data security and processing workflows in a production Billing Management System using Angular, Node.js and MySQL.',

          'Enhanced data integrity and increased processing efficiency by 60%.',
        ],
      },

      {
        id: 202,
        position: 'Software Engineer',
        employmentType: 'Full-Time',
        startDate: '2023-10-01',
        endDate: '2025-06-30',
        includeEndMonth: true,
        color: '#118DFF',

        description:
          'Energy Efficiency Services Limited',

        achievements: [
          'Automated invoice reconciliation and bill processing workflows using SAP ABAP, Python and MySQL, reducing processing time by up to 80%.',

          'Built SAP-to-MySQL data pipelines and reporting infrastructure for real-time financial tracking and executive Power BI dashboards.',

          'Developed backend services using Node.js, Python and MySQL to process high-volume transactional data with validation and auditability, improving billing system operational efficiency by 65%.',

          'Collaborated with finance stakeholders to translate billing rules into reliable business logic and performance metrics.',
        ],
      },
    ],
  },

  {
    id: 3,
    organization: 'DePaul University',
    category: 'Academic',
    location: 'Chicago, IL',

    roles: [
      {
        id: 301,
        position: 'MS in Computer Science',
        startDate: '2025-08-01',
        endDate: '2027-06-30',
        includeEndMonth: false,

        description:
          'Graduate studies in computer science, statistical modelling, data analytics, algorithms and distributed systems.',
      },
    ],
  },

  {
    id: 4,
    organization: 'DePaul iD Lab',
    category: 'Professional',
    location: 'Chicago, IL',

    roles: [
      {
        id: 401,
        position: 'Data Analyst',
        startDate: '2026-04-01',
        endDate: null,

        description: 'DePaul iD Lab, DePaul University',

        achievements: [
          'Migrating client Power BI reports from legacy data models to redesigned data models.',

          'Validating calculations, relationships, slicers, filters and visualizations to ensure analytical consistency.',
        ],
      },
    ],
  },

  {
    id: 5,
    organization: 'DePaul Career Center',
    category: 'Professional',
    location: 'Chicago, IL',

    roles: [
      {
        id: 501,
        position: 'IT & Operations Support Specialist',
        startDate: '2026-06-01',
        endDate: null,

        description:
          'Career Center, DePaul University',

        achievements: [
          'Managing application support and operational workflows.',

          'Troubleshooting software and system-related issues while contributing to process improvements and technical documentation.',
        ],
      },
    ],
  },

  {
    id: 6,
    organization: 'DePaul CDM',
    category: 'Professional',
    location: 'Chicago, IL',

    roles: [
      {
        id: 601,
        position: 'Graduate Assistant',
        startDate: '2026-09-01',
        endDate: null,

        description:
          'School of Computing, DePaul University',

        achievements: [
          'Providing academic support and tutoring in computer science, data structures, algorithms and programming.',
        ],
      },
    ],
  },
]