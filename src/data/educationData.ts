export interface QuarterData {
  id: string
  quarter: string
  shortName: string
  year: number
  quarterlyGPA: number | null
  cumulativeGPA: number | null
  credits: number
  courses: string[]
}

export interface University {
  id: string
  name: string
  degree: string
  location: string
  startDate: string
  endDate: string
  logo: string
  status: string
}

export const depaulUniversity: University = {
  id: 'depaul',
  name: 'DePaul University',
  degree: 'Master of Science in Computer Science',
  location: 'Chicago, Illinois, USA',
  startDate: 'August 2025',
  endDate: 'June 2027 (Expected)',
  logo: `${import.meta.env.BASE_URL}logos/depaul.png`,
  status: 'Pursuing',
}

export const depaulQuarters: QuarterData[] = [
  {
    id: 'autumn-2025',
    quarter: 'Autumn 2025',
    shortName: "Aut '25",
    year: 2025,
    quarterlyGPA: 3.900,
    cumulativeGPA: 3.900,
    credits: 12,
    courses: [
      'Applied Algorithms and Structures',
      'Principles of Database Systems',
      'Object-Oriented Software Development',
    ],
  },
  {
    id: 'winter-2026',
    quarter: 'Winter 2026',
    shortName: "Win '26",
    year: 2026,
    quarterlyGPA: 3.850,
    cumulativeGPA: 3.880,
    credits: 8,
    courses: [
      'Distributed Systems I',
      'Programming Language Concepts',
    ],
  },
  {
    id: 'spring-2026',
    quarter: 'Spring 2026',
    shortName: "Spr '26",
    year: 2026,
    quarterlyGPA: 4.000,
    cumulativeGPA: 3.914,
    credits: 8,
    courses: [
      'Intelligent Information Retrieval',
      'Fundamentals of Data Science',
    ],
  },
  {
    id: 'autumn-2026',
    quarter: 'Autumn 2026',
    shortName: "Aut '26",
    year: 2026,
    quarterlyGPA: 4.000,
    cumulativeGPA: 3.933,
    credits: 8,
    courses: [
      'Advanced Modeling and Analysis',
      'Data Visualization',
    ],
  },
  {
    id: 'winter-2027',
    quarter: 'Winter 2027',
    shortName: "Win '27",
    year: 2027,
    quarterlyGPA: null,
    cumulativeGPA: null,
    credits: 0,
    courses: [
      'Monte Carlo Algorithms',
      'Mining Big Data',
    ],
  },
]

export const amityUniversity: University = {
  id: 'amity',
  name: 'Amity University',
  degree: 'Bachelor of Technology in Computer Science & Engineering',
  location: 'Uttar Pradesh, India',
  startDate: 'June 2019',
  endDate: 'June 2023',
  logo: `${import.meta.env.BASE_URL}logos/amity.png`,
  status: 'Graduated',
}

export const amityCourses: string[] = [
  'Data Structures Using C',
  'Object-Oriented Programming Using C++',
  'Analysis and Design of Algorithms',
  'Database Management Systems',
  'Operating System',
  'Software Architecture and Design',
  'Applied Mathematics I–IV',
  'Discrete Mathematical Structures',
  'Machine Learning with Python',
  'Artificial Intelligence',
  'Economics for Engineers',
  'Cloud Computing Practitioner',
]