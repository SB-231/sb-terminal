export interface Certificate {
  id: number
  title: string
  issuer: string
  date: string
  pdf: string
  credentialUrl: string
}

const base = import.meta.env.BASE_URL

const getCertificatePath = (filename: string) =>
  `${base}certificates/${encodeURIComponent(filename)}`

export const certificateData: Certificate[] = [

  {
    id: 1,
    title: 'IBM Applied AI Professional Certificate',
    issuer: 'IBM',
    date: 'April 2023',
    pdf: getCertificatePath(
      'IBM Applied AI - Coursera.pdf',
    ),
    credentialUrl:
      'https://coursera.org/verify/professional-cert/SU2MXP67THZU',
  },

  {
    id: 2,
    title: 'Exploratory Data Analysis for Machine Learning',
    issuer: 'IBM',
    date: 'March 2023',
    pdf: getCertificatePath(
      'Exploratory Data Analysis for Machine Learning - Certificate.pdf',
    ),
    credentialUrl:
      'https://coursera.org/verify/TFM3CUMMGUN7',
  },

  {
    id: 3,
    title: 'Python for Data Science and AI',
    issuer: 'IBM',
    date: 'April 2023',
    pdf: getCertificatePath(
      'Python for Data Science and AI - Certificate.pdf',
    ),
    credentialUrl:
      'https://www.credly.com/go/JHOCRNTE',
  },

  {
    id: 4,
    title: 'Python Project for AI & Application Development',
    issuer: 'IBM',
    date: 'April 2023',
    pdf: getCertificatePath(
      'Python Project for AI and Application Development - Certificate.pdf',
    ),
    credentialUrl:
      'https://www.credly.com/go/J5rEBAXD',
  },

  {
    id: 5,
    title: 'Meta Front-End Developer',
    issuer: 'Meta',
    date: 'August 2023',
    pdf: getCertificatePath(
      'Meta Frontend Developer - Coursera Certificate.pdf',
    ),
    credentialUrl:
      'https://coursera.org/verify/professional-cert/TP64AAN54V3X',
  },

  {
    id: 6,
    title: 'Meta Back-End Developer',
    issuer: 'Meta',
    date: 'February 2024',
    pdf: getCertificatePath(
      'Meta Backend Developer - Coursera Certificate.pdf',
    ),
    credentialUrl:
      'https://coursera.org/verify/professional-cert/8CEDVSY8CLVC',
  },

  {
    id: 7,
    title: 'Coding for Everyone: C and C++',
    issuer: 'University of California, Santa Cruz',
    date: 'September 2022',
    pdf: getCertificatePath(
      'Coding for Everyone.pdf',
    ),
    credentialUrl:
      'https://coursera.org/verify/specialization/LA2LDFG8RLMK',
  },

]