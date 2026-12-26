export interface ExperienceRoleData {
  id: string
  title: string
  department?: string
  employmentType: string
  startDate: string
  endDate: string
  responsibilities: string[]
  technologies: string[]
}

export interface OrganizationData {
  id: string
  name: string
  location: string
  logo: string
  startDate: string
  endDate: string
  roles: ExperienceRoleData[]
}

export const experienceData: OrganizationData[] = [

  // ==========================================
  // DEPAUL UNIVERSITY
  // ==========================================

  {
    id: 'depaul',

    name: 'DePaul University',

    location: 'Chicago, Illinois, USA',

    logo: `${import.meta.env.BASE_URL}logos/depaul.png`,

    startDate: 'April 2026',

    endDate: 'Present',

    roles: [

      // iD Lab

      {
        id: 'depaul-id-lab',

        title: 'Data Analyst',

        department: 'iD Lab',

        employmentType: 'Part-Time',

        startDate: 'April 2026',

        endDate: 'Present',

        responsibilities: [
          'Migrate client-facing Power BI reports from legacy data models to redesigned models while maintaining analytical consistency.',

          'Review existing report dependencies and update connections between report visuals and the underlying data models.',

          'Validate calculations and report outputs against existing reports to identify discrepancies introduced during migration.',

          'Review data relationships and their impact on filtering, aggregation and report behavior.',

          'Validate slicers, filters and visual interactions to ensure consistent functionality across migrated reports.',

          'Conduct visual and functional checks to ensure that redesigned reports preserve existing business reporting requirements.',
        ],

        technologies: [
          'Power BI',
          'Data Modeling',
          'Data Validation',
          'Report Migration',
          'Dashboard Design',
          'Business Intelligence',
        ],
      },        

      // Graduate Assistant

      {
        id: 'depaul-cdm',

        title: 'Graduate Assistant',

        department: 'College of Computing and Digital Media (CDM)',

        employmentType: 'Part-Time',

        startDate: 'September 2026',

        endDate: 'Present',

        responsibilities: [
          'Provide academic tutoring to undergraduate students in computer science, with a focus on data structures, algorithms and programming fundamentals.',

          'Serve as a dedicated focus tutor for CSC 300 – Data Structures I, helping students understand fundamental data structures and their applications.',

          'Guide students through algorithmic problem-solving, computational complexity analysis and the implementation of efficient data structures.',

          'Support students in identifying logical errors, debugging programs and improving their understanding of programming concepts.',

          'Explain concepts including linked lists, stacks, queues, heaps, priority queues and algorithmic time complexity through practical examples.',

          'Conduct individual tutoring sessions through online and in-person formats, adapting explanations to students’ learning requirements.',
        ],

        technologies: [
          'Data Structures',
          'Algorithms',
          'Time Complexity',
          'Object-Oriented Programming',
          'Debugging',
          'Problem Solving',
        ],
      },

      // Career Center

      {
        id: 'depaul-career-center',

        title: 'IT & Operations Support Specialist',

        department: 'Career Center',

        employmentType: 'Part-Time',

        startDate: 'June 2026',

        endDate: 'Present',

        responsibilities: [
          'Manage application support and operational workflows for the DePaul University Career Center.',

          'Troubleshoot software and system-related issues to support day-to-day operations.',

          'Investigate technical issues and assist with identifying appropriate solutions to maintain operational continuity.',

          'Contribute to system enhancements and process improvement initiatives across existing operational workflows.',

          'Develop and maintain technical documentation to support consistent processes and knowledge sharing.',
        ],

        technologies: [
          'Application Support',
          'System Troubleshooting',
          'Process Improvement',
          'Technical Documentation',
          'IT Operations',
        ],
      },
    ],
  },

  // ==========================================
  // ENERGY EFFICIENCY SERVICES LIMITED
  // ==========================================

  {
    id: 'eesl',

    name: 'Energy Efficiency Services Limited (EESL)',

    location: 'New Delhi, India',

    logo: `${import.meta.env.BASE_URL}logos/eesl.png`,

    startDate: 'July 2023',

    endDate: 'June 2025',

    roles: [

      // Full-Time

      {
        id: 'eesl-software-engineer',

        title: 'Software Engineer',

        employmentType: 'Full-Time',

        startDate: 'October 2023',

        endDate: 'June 2025',

        responsibilities: [
          'Developed and maintained SAP-integrated data pipelines and MySQL reporting infrastructure to support real-time financial and operational analytics.',

          'Built executive Power BI dashboards to support financial tracking, operational reporting and business performance monitoring.',

          'Automated invoice reconciliation and bill processing workflows using SAP ABAP, Python and MySQL, reducing manual intervention and processing time by up to 80%.',

          'Developed backend services using Node.js, Python and MySQL to process high-volume transactional data with validation and auditability.',

          'Improved the operational efficiency of the billing management system by 65% through enhancements to backend services and data processing workflows.',

          'Integrated SAP data with MySQL reporting infrastructure to support financial reporting and downstream business intelligence requirements.',

          'Collaborated with finance stakeholders to understand billing requirements and translate business rules into reliable application logic and reporting metrics.',
        ],

        technologies: [
          'Power BI',
          'Python',
          'SQL',
          'MySQL',
          'SAP ABAP',
          'Node.js',
          'Data Pipelines',
          'Business Intelligence',
          'Process Automation',
        ],
      },

      // Internship

      {
        id: 'eesl-intern',

        title: 'Software Engineer Intern',

        employmentType: 'Internship',

        startDate: 'July 2023',

        endDate: 'October 2023',

        responsibilities: [
          'Contributed to the development and enhancement of a production billing management system using Angular, Node.js and MySQL.',

          'Improved data security and data processing workflows within the existing application.',

          'Enhanced application data integrity and processing efficiency through improvements to existing system workflows.',

          'Contributed to a 60% improvement in processing efficiency through application and data processing enhancements.',
        ],

        technologies: [
          'Angular',
          'Node.js',
          'MySQL',
          'SQL',
          'Data Processing',
          'Data Security',
        ],
      },
    ],
  },
]