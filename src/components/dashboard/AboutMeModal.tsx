import { useEffect, useRef } from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

import {
  X,
  MapPin,
  Mail,
  ExternalLink,
  BriefcaseBusiness,
  GraduationCap,
  ChartNoAxesCombined,
} from 'lucide-react'

interface AboutMeModalProps {
  isOpen: boolean
  onClose: () => void
}

function AboutMeModal({
  isOpen,
  onClose,
}: AboutMeModalProps) {

  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {

    const dialog = dialogRef.current

    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    }

    if (!isOpen && dialog.open) {
      dialog.close()
    }

    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }

  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="about-me-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[90dvh]
        w-[94%] max-w-4xl
        overflow-y-auto
        border border-gray-300
        bg-white p-0
        shadow-2xl
        backdrop:bg-slate-900/50
        backdrop:backdrop-blur-sm
      "
    >

      <div>

        {/* Modal Header */}

        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">

          <h2
            id="about-me-title"
            className="text-lg font-semibold text-slate-900"
          >
            About Me
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close About Me"
            className="
              cursor-pointer p-2
              text-slate-500
              hover:bg-gray-100
              hover:text-slate-900
            "
          >
            <X size={22} />
          </button>

        </div>

        <div className="space-y-6 p-6 md:p-8">

          {/* Professional Identity */}

          <div className="flex flex-col items-center gap-6 sm:flex-row sm:text-left">

            <img
              src={`${import.meta.env.BASE_URL}images/profile.png`}
              alt="Shubham Bhatia"
              className="
                h-32 w-32 shrink-0
                rounded-full
                border-2 border-slate-200
                object-cover
                shadow-sm
              "
            />

            <div className="text-center sm:text-left">

              <h2 className="text-3xl font-bold text-slate-900">
                Shubham Bhatia
              </h2>

              <p className="mt-2 text-sm font-medium text-slate-600">
                Computer Science | Data Analytics | Financial Markets
              </p>

              <div className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-500 sm:justify-start">

                <MapPin size={16} />

                Chicago, Illinois, USA

              </div>

              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-500 sm:justify-start">

                <GraduationCap size={17} />

                DePaul University

              </div>

            </div>

          </div>

          {/* Career Availability */}

          <div className="border border-emerald-200 bg-emerald-50 p-4">

            <div className="flex items-center gap-3">

              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />

              <p className="text-sm font-semibold text-emerald-800">
                Open to Full-Time Opportunities — June 2027
              </p>

            </div>

            <p className="mt-1 pl-5 text-sm text-emerald-700">
              Open to relocation across the United States.
            </p>

          </div>

          {/* Professional Background */}

          <section>

            <div className="flex items-center gap-2">

              <ChartNoAxesCombined
                size={20}
                className="text-[#12239E]"
              />

              <h3 className="text-base font-semibold text-slate-900">
                Professional Background & Career Interests
              </h3>

            </div>

            <div className="mt-3 w-full space-y-3 text-justify text-sm leading-6 text-slate-700">

              <p>
                I am Shubham Bhatia, currently pursuing a
                Master’s in Computer Science at DePaul University
                in Chicago. My academic and professional background
                spans computer science, data analytics, business
                intelligence and quantitative methods.
              </p>

              <p>
                I am particularly interested in financial data
                analytics across equities, company fundamentals,
                bonds, yields, commodity markets and energy trading.
                To explore these interests, I developed a systematic
                equity backtesting engine using Python, NumPy and
                pandas. I am also developing a real-time market and
                execution analytics platform in C++ to analyze
                market microstructure and trading dynamics.
              </p>

              <p>
                I am seeking opportunities to work closely with
                trading, risk and business teams to analyze market
                behavior, develop pricing and forecasting models,
                evaluate trading performance and assess risk
                exposure through statistical and computational
                techniques.
              </p>

            </div>

          </section>

          {/* Professional Experience */}

          <section>

            <div className="flex items-center gap-2">

              <BriefcaseBusiness
                size={20}
                className="text-[#12239E]"
              />

              <h3 className="text-base font-semibold text-slate-900">
                Professional Experience
              </h3>

            </div>

            <div className="mt-3 w-full space-y-3 text-justify text-sm leading-6 text-slate-700">

              <p>
                During my time at Energy Efficiency Services Limited
                (EESL), I managed end-to-end financial and
                operational reporting, from developing custom SAP
                ABAP reports and building MySQL data pipelines to
                creating interactive Power BI dashboards for the
                Executive Board. I also automated invoice
                reconciliation and financial processing workflows.
              </p>

              <p>
                Currently, as a Data Analyst at DePaul University's
                iD Lab, I work on Power BI report migration, data
                modeling and analytical validation.
              </p>

              <p>
                My experience also extends to Large Language
                Models (LLMs) and Model Context Protocol (MCP)
                servers, with a particular interest in applying
                agentic AI to enterprise data analytics, automated
                data validation and anomaly detection.
              </p>

            </div>

          </section>

          {/* Areas of Interest */}

          <section>

            <h3 className="text-base font-semibold text-slate-900">
              Areas of Interest
            </h3>

            <div className="mt-3 flex flex-wrap justify-start gap-2">

              {[
                'Data Analytics',
                'Business Intelligence',
                'Financial Markets',
                'Quantitative Finance',
                'Energy Trading',
                'Data Engineering',
                'Agentic AI',
              ].map((interest) => (

                <span
                  key={interest}
                  className="
                    w-fit
                    border border-blue-200
                    bg-blue-50
                    px-3 py-2
                    text-xs font-medium
                    text-[#12239E]
                  "
                >
                  {interest}
                </span>

              ))}

            </div>

          </section>

          {/* Social Links */}

          <div className="flex flex-wrap gap-3 border-t border-gray-200 pt-5">

            <a
              href="https://www.linkedin.com/in/shubhambhatia05"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                border border-gray-300
                px-4 py-2 text-sm
                hover:bg-blue-50
                hover:text-blue-700
              "
            >
              <FaLinkedin size={19} color="#0A66C2" />
              LinkedIn
              <ExternalLink size={14} />
            </a>

            <a
              href="https://github.com/SB-231"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                border border-gray-300
                px-4 py-2 text-sm
                hover:bg-slate-100
              "
            >
              <FaGithub size={19} color="currentColor" />
              GitHub
              <ExternalLink size={14} />
            </a>

            <a
              href="mailto:shubham.pankajbhatia@gmail.com"
              className="
                flex items-center gap-2
                bg-slate-800
                px-4 py-2 text-sm
                text-white
                hover:bg-slate-700
              "
            >
              <Mail size={16} />
              Contact Me
            </a>

          </div>

        </div>

      </div>

    </dialog>
  )
}

export default AboutMeModal