import { useState } from 'react'

import {
  LayoutDashboard,
  BriefcaseBusiness,
  FolderKanban,
  ChartNoAxesCombined,
  GraduationCap,
  FlaskConical,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from 'lucide-react'

// Navigation items
const menuItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Experience', icon: BriefcaseBusiness },
  { name: 'Projects', icon: FolderKanban },
  { name: 'Skills', icon: ChartNoAxesCombined },
  { name: 'Education', icon: GraduationCap },
  { name: 'Research', icon: FlaskConical },
  { name: 'Contact', icon: Mail },
] as const

// Available navigation pages
export type Page = (typeof menuItems)[number]['name']

// Properties received from App.tsx
interface SidebarProps {
  activePage: Page
  setActivePage: (page: Page) => void
}

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  // Controls desktop sidebar width
  const [isCollapsed, setIsCollapsed] = useState(false)

  // Controls mobile navigation
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile navigation button */}
      <button
        className="fixed top-4 left-4 z-50 rounded-lg bg-slate-900 p-3 text-white md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile background overlay */}
      {mobileOpen && (
        <button
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* Main sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40
          flex h-screen w-64 flex-col
          bg-slate-900 text-white
          transition-all duration-300
          md:sticky md:translate-x-0
          ${isCollapsed ? 'md:w-20' : 'md:w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Sidebar header */}
        <div
          className={`
            flex h-24 items-center border-b border-slate-700 px-5
            ${isCollapsed ? 'justify-center' : 'justify-between'}
          `}
        >
          <h1
            className={`
              ml-14 text-2xl font-bold tracking-tight md:ml-0
              ${isCollapsed ? 'md:hidden' : ''}
            `}
          >
            SB<span className="text-blue-400">.</span>
          </h1>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden cursor-pointer rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white md:block"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <PanelLeftOpen size={22} />
            ) : (
              <PanelLeftClose size={22} />
            )}
          </button>
        </div>

        {/* Navigation menu */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-6">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.name

            return (
              <button
                key={item.name}
                title={item.name}
                aria-label={item.name}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  setActivePage(item.name)
                  setMobileOpen(false)
                }}
                className={`
                  flex w-full cursor-pointer items-center
                  gap-4 rounded-lg px-4 py-3
                  text-sm font-medium
                  transition-colors duration-200
                  ${isCollapsed ? 'md:justify-center' : ''}
                  ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }
                `}
              >
                <Icon size={21} className="shrink-0" />

                <span className={isCollapsed ? 'md:hidden' : ''}>
                  {item.name}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Sidebar footer */}
        <div className="border-t border-slate-700 p-4">
          <p
            className={`
              text-center text-xs text-slate-400
              ${isCollapsed ? 'md:hidden' : ''}
            `}
          >
            © 2026 Shubham Bhatia
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar