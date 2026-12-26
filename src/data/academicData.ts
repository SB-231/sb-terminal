export interface AcademicDetails {
  gradeType: 'GPA' | 'CGPA'
  grade: string
  gradeScale: string
  status: string
  academicStanding: string
  completedCourses: string[]
  registeredCourses?: string[]
}

export const academicData: Partial<Record<number, AcademicDetails>> = {

  // Amity University

  101: {
    gradeType: 'CGPA',
    grade: '8.00',
    gradeScale: '10.00',
    status: 'Graduated',
    academicStanding: 'First Division',

    completedCourses: [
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
    ],
  },

  // DePaul University

  301: {
    gradeType: 'GPA',
    grade: '3.933',
    gradeScale: '4.00',
    status: 'Pursuing',
    academicStanding: 'Graduation with Distinction',

    completedCourses: [
      'Applied Algorithms and Structures',
      'Principles of Database Systems',
      'Object-Oriented Software Development',
      'Distributed Systems I',
      'Programming Language Concepts',
      'Intelligent Information Retrieval',
      'Fundamentals of Data Science',
      'Advanced Modeling and Analysis',
      'Data Visualization',
      'Monte Carlo Algorithms',
      'Mining Big Data',
      'Time Series Analysis and Forecasting'
    ]
  },
}