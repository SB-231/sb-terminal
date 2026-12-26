export interface TechnologyCategory {
  name: string
  color: string
  technologies: string[]
}

export const technologyData: TechnologyCategory[] = [

  {
    name: 'Data Visualization & BI Tools',
    color: '#0869C5',

    technologies: [
    'Power BI',
    'KPI Development',
    'Dashboard Design',
    'Power Query M',
    'Tableau',
    'DAX',
    'Excel',
    ],
  },

  {
    name: 'Programming Languages',
    color: '#B45309',

    technologies: [
      'Python',
      'R',
      'C/C++',
      'SQL',
      'JavaScript',
    ],
  },

  {
    name: 'Data Analysis & Processing',
    color: '#08766F',

    technologies: [
      'NumPy',
      'Pandas',
      'Statistical Analysis',
    ],
  },

  {
    name: 'Databases & Enterprise Systems',
    color: '#7444A5',

    technologies: [
      'MySQL',
      'SAP',
    ],
  },

  {
    name: 'Software Development & Systems',
    color: '#243B72',

    technologies: [
    'Node.js',
    'Angular',
    'REST APIs',
    'Git',
    'Microservices',
    ],
  },

]