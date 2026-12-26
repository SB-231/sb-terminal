import { useState } from 'react'
import type { ReactNode } from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

import AboutMeModal from '../components/dashboard/AboutMeModal'

import Education from '../pages/Education'
import Experience from '../pages/Experience'

import {
  BarChart3,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  FileText,
  MapPin,
  UserRound,
  ExternalLink,
  Sun,
  Moon,
  // FolderKanban,
  // RotateCcw,
  // ChartNoAxesCombined,
  // FlaskConical,
  // CodeXml,
} from 'lucide-react'

// ======================================================
// REPORT PAGES
// ======================================================

const reportPages = [
  { name: 'Overview', icon: BarChart3 },
  { name: 'Education', icon: GraduationCap },
  { name: 'Experience', icon: BriefcaseBusiness },
  // { name: 'Projects', icon: FolderKanban },
  // { name: 'Technical Skills', icon: CodeXml },
  // { name: 'Financial Analytics', icon: ChartNoAxesCombined },
  // { name: 'Research', icon: FlaskConical },
]

// ======================================================
// TYPES
// ======================================================

interface DashboardLayoutProps {
  children: (onNavigate: (page: string) => void) => ReactNode
}

// ======================================================
// MAIN COMPONENT
// ======================================================

function DashboardLayout({
  children,
}: DashboardLayoutProps) {

  const [activePage, setActivePage] =
    useState('Overview')

  const [isAboutOpen, setIsAboutOpen] =
    useState(false)

    // ======================================================
    // THEME MANAGEMENT
    // ======================================================

    const [isDarkMode, setIsDarkMode] = useState(() => {

      try {
        return localStorage.getItem('portfolio-theme') !== 'light'
      } catch {
        return true
      }

    })

    function toggleTheme() {

      const nextTheme = !isDarkMode

      setIsDarkMode(nextTheme)

      try {

        localStorage.setItem(
          'portfolio-theme',
          nextTheme ? 'dark' : 'light'
        )

      } catch {
        // Continue if browser storage is unavailable.
      }

    }

  return (
    <div
      className={`
        dashboard-shell
        flex min-h-screen flex-col
        transition-colors duration-300
        ${
          isDarkMode
            ? 'dashboard-terminal bg-terminal-bg'
            : 'dashboard-light bg-[#F2F2F2] text-slate-900'
        }
      `}
    >
      {/* ========================================== */}
      {/* DASHBOARD HEADER                          */}
      {/* ========================================== */}

      <header className="border-b border-gray-300 bg-white px-6 py-4">

        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* Professional Identity */}

          <div className="flex items-center gap-4">

            {/* Professional Photograph */}

            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              aria-label="About Shubham Bhatia"
              aria-haspopup="dialog"
              title="About Me"
              className="
                h-20 w-20 shrink-0
                cursor-pointer
                overflow-hidden
                rounded-full
                border-2 border-slate-200
                bg-slate-100
                shadow-sm
                transition-all duration-200
                hover:border-[#118DFF]
                hover:shadow-md
              "
            >

              <img
                src={`${import.meta.env.BASE_URL}images/profile.png`}
                alt="Shubham Bhatia"
                className="
                  h-full w-full
                  object-cover
                  object-center
                "
              />

            </button>

            {/* Name and Professional Title */}

            <div>

              <h1 className="text-2xl font-semibold text-slate-900">

                <button
                  type="button"
                  onClick={() => setIsAboutOpen(true)}
                  aria-haspopup="dialog"
                  title="About Me"
                  className="
                    cursor-pointer
                    text-left
                    transition-colors duration-200
                    hover:text-[#0969C3]
                  "
                >
                  Shubham Bhatia
                </button>

              </h1>

              <p className="mt-1 text-sm text-slate-600">
                Computer Science | Data Analytics | Financial Markets
              </p>

            </div>

          </div>

          {/* ====================================== */}
          {/* HEADER INFORMATION & ACTIONS          */}
          {/* ====================================== */}

          <div className="flex flex-wrap items-center gap-5">

            {/* Location */}

            <div className="flex items-center gap-2 text-sm text-slate-600">

              <MapPin size={16} />

              Chicago, IL

            </div>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/shubhambhatia05"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn Profile"
              className="
                flex items-center gap-2
                text-sm font-medium
                text-slate-700
                transition-colors duration-200
                hover:text-[#0A66C2]
              "
            >
              <FaLinkedin
                size={21}
                color="#0A66C2"
              />

              LinkedIn

              <ExternalLink size={13} />
            </a>

            {/* GitHub */}

            <a
              href="https://github.com/SB-231"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Profile"
              className="
                flex items-center gap-2
                text-sm font-medium
                text-slate-700
                transition-colors duration-200
                hover:text-black
              "
            >
              <FaGithub
                size={21}
                color={isDarkMode ? '#FFFFFF' : '#181717'}
              />

              GitHub

              <ExternalLink size={13} />
            </a>

            {/* About Me */}

            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              aria-haspopup="dialog"
              className="
                flex cursor-pointer items-center gap-2
                border border-gray-300
                bg-white
                px-4 py-2
                text-sm
                transition-all duration-200
                hover:border-[#118DFF]
                hover:bg-blue-50
                hover:text-[#0969C3]
              "
            >

              <UserRound size={16} />

              About Me

            </button>

            {/* Contact */}

            <a
              href="mailto:shubham.pankajbhatia@gmail.com"
              className="
                flex items-center gap-2
                border border-gray-300
                bg-white
                px-4 py-2
                text-sm
                transition-all duration-200
                hover:border-[#118DFF]
                hover:bg-blue-50
                hover:text-[#0969C3]
              "
            >

              <Mail size={16} />

              Contact

            </a>

            {/* Resume */}

            <a
              href={`${import.meta.env.BASE_URL}documents/Shubham-Bhatia-Resume.pdf`}
              download="Shubham-Bhatia-Resume.pdf"
              title="Download Resume"
              className="
                flex cursor-pointer items-center gap-2
                bg-slate-800
                px-4 py-2
                text-sm text-white
                transition-all duration-200
                hover:bg-slate-700
                hover:shadow-md
              "
            >

              <FileText size={16} />

              Resume

            </a>

          </div>

        </div>

      </header>

      {/* ========================================== */}
      {/* ABOUT ME MODAL                            */}
      {/* ========================================== */}

      <AboutMeModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* ========================================== */}
      {/* FILTER BAR — DISABLED                     */}
      {/* ========================================== */}

      {/*
      <section className="border-b border-gray-300 bg-white px-6 py-3">

        <div className="grid grid-cols-2 items-end gap-4 lg:grid-cols-5">

          {[
            'Domain',
            'Technology',
            'Experience Type',
            'Project Category',
          ].map((filter) => (

            <div key={filter}>

              <label className="mb-1 block text-xs font-semibold text-slate-600">
                {filter}
              </label>

              <select
                aria-label={filter}
                disabled
                className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-slate-700"
              >
                <option>All</option>
              </select>

            </div>

          ))}

          <button
            disabled
            className="flex items-center justify-center gap-2 border border-gray-300 px-4 py-2 text-sm text-gray-500 disabled:cursor-not-allowed"
          >
            <RotateCcw size={16} />
            Reset Filters
          </button>

        </div>

      </section>
      */}

      {/* ========================================== */}
      {/* REPORT CANVAS                             */}
      {/* ========================================== */}

      <main className="flex-1 p-4">

        {/* Overview */}

        {activePage === 'Overview' && children(setActivePage)}

        {/* Education */}

        {activePage === 'Education' && <Education />}

        {/* Experience */}

        {activePage === 'Experience' && <Experience />}

        {/* Projects */}

         {activePage === 'Projects' && (

          <div className="min-h-96 border border-gray-300 bg-white p-5">

            <h2 className="text-lg font-semibold">
              Projects
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              This report page is under development.
            </p>

          </div>

        )} 

      </main>

      {/* ========================================== */}
      {/* POWER BI STYLE REPORT NAVIGATOR           */}
      {/* ========================================== */}

      <footer
        className="
          sticky bottom-0 z-20
          flex items-stretch justify-between
          border-t border-gray-300
          bg-white
        "
      >

        {/* Report Navigation */}

        <nav
          aria-label="Report pages"
          className="flex min-w-0 flex-1 overflow-x-auto"
        >

          {reportPages.map((page) => {

            const Icon = page.icon

            return (

              <button
                key={page.name}
                type="button"
                onClick={() => {

                  setActivePage(page.name)

                  window.scrollTo({
                    top: 0,
                    behavior: 'instant',
                  })

                }}
                aria-current={
                  activePage === page.name
                    ? 'page'
                    : undefined
                }
                className={`
                  flex shrink-0 cursor-pointer
                  items-center gap-2
                  border-r border-gray-200
                  border-b-4 px-5 py-3
                  text-sm font-medium
                  transition-colors duration-200
                  ${
                    activePage === page.name
                      ? 'border-b-[#118DFF] bg-blue-50 text-[#0969C3]'
                      : 'border-b-transparent text-gray-600 hover:bg-gray-100'
                  }
                `}
              >

                <Icon size={17} />

                {page.name}

              </button>

            )

          })}

        </nav>

        {/* ====================================== */}
        {/* THEME TOGGLE                          */}
        {/* ====================================== */}

        <div
          className="
            flex shrink-0 items-center
            border-l border-gray-300
            px-4
          "
        >

          <button
            type="button"
            role="switch"
            aria-checked={isDarkMode}
            aria-label="Dark mode"
            title={
              isDarkMode
                ? 'Switch to Light Mode'
                : 'Switch to Dark Mode'
            }
            onClick={toggleTheme}
            className="
              flex cursor-pointer
              items-center gap-3
            "
          >

            {/* Sun Icon */}

            <Sun
              size={18}
              className={
                isDarkMode
                  ? 'text-gray-500'
                  : 'text-amber-500'
              }
            />

            {/* Toggle Switch */}

            <span
              className={`
                relative inline-flex
                h-6 w-11 shrink-0
                items-center rounded-full
                transition-colors duration-300
                ${
                  isDarkMode
                    ? 'bg-[#FF9E1B]'
                    : 'bg-slate-300'
                }
              `}
            >

              <span
                className={`
                  absolute left-1
                  h-4 w-4
                  rounded-full
                  shadow-sm
                  transition-transform duration-300
                  ${
                    isDarkMode
                      ? 'translate-x-5 bg-black'
                      : 'translate-x-0 bg-white'
                  }
                `}
              />

            </span>

            {/* Moon Icon */}

            <Moon
              size={18}
              className={
                isDarkMode
                  ? 'text-[#FF9E1B]'
                  : 'text-slate-500'
              }
            />

          </button>

        </div>

      </footer>

    </div>
  )
}

export default DashboardLayout