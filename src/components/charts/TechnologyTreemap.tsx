import { useState } from 'react'

import {
  ResponsiveContainer,
  Treemap,
} from 'recharts'

import { RotateCcw } from 'lucide-react'

import { technologyData } from '../../data/technologyData'

// ======================================================
// TYPES
// ======================================================

interface TreemapCellProps {
  x?: number
  y?: number
  width?: number
  height?: number
  name?: string | number
  depth?: number
  category?: string
  color?: string
  size?: number
}

// ======================================================
// MAIN COMPONENT
// ======================================================

function TechnologyTreemap() {

  const [activeCategory, setActiveCategory] =
    useState<string | null>(null)

  const [hoveredTechnology, setHoveredTechnology] =
    useState<string | null>(null)

  // ====================================================
  // FILTERED DATA
  // ====================================================

  const filteredData = activeCategory
    ? technologyData.filter(
        (category) => category.name === activeCategory,
      )
    : technologyData

  // ====================================================
  // TREEMAP DATA
  // ====================================================

  const treemapData = filteredData.map((category) => ({
    name: category.name,

    children: category.technologies.map((technology) => ({
      name: technology,
      size: 1,
      color: category.color,
      category: category.name,
    })),
  }))

  // ====================================================
  // CATEGORY SELECTION
  // ====================================================

  const handleCategoryClick = (category: string) => {
    setActiveCategory((previous) =>
      previous === category ? null : category,
    )

    setHoveredTechnology(null)
  }

  // ====================================================
  // CUSTOM TREEMAP RECTANGLES
  // ====================================================

  const renderCell = (props: TreemapCellProps) => {

    const {
      x = 0,
      y = 0,
      width = 0,
      height = 0,
      name,
      depth,
      category,
      color,
    } = props

    if (depth !== 2 || !category || !color) {
      return <g />
    }

    const label = String(name)

    const isHovered = hoveredTechnology === label

    return (
      <g
        key={label}
        onMouseEnter={() =>
          setHoveredTechnology(label)
        }
        onMouseLeave={() =>
          setHoveredTechnology(null)
        }
        onClick={() =>
          handleCategoryClick(category)
        }
        style={{ cursor: 'pointer' }}
      >

        {/* Rectangle */}

        <rect
          x={x + 1}
          y={y + 1}
          width={Math.max(0, width - 2)}
          height={Math.max(0, height - 2)}
          fill={color}
          stroke="#FFFFFF"
          strokeWidth={isHovered ? 2 : 0.5}
          opacity={
            hoveredTechnology && !isHovered
              ? 0.72
              : 1
          }
        />

        {/* Technology Name */}

        <foreignObject
        x={x + 3}
        y={y + 3}
        width={Math.max(0, width - 6)}
        height={Math.max(0, height - 6)}
        pointerEvents="none"
        >
        <div
            style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            fontFamily: 'var(--terminal-font)',
            fontSize: activeCategory ? '15px' : '12px',
            fontWeight: 500,
            lineHeight: '1.25',
            color: '#FFFFFF',
            overflowWrap: 'anywhere',
            overflow: 'hidden',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            }}
        >
            {label}
        </div>
        </foreignObject>

        <title>
          {label} — {category}
        </title>

      </g>
    )
  }

  // ====================================================
  // COMPONENT LAYOUT
  // ====================================================

  return (
    <section className="flex min-w-0 flex-col border border-gray-300 bg-white p-4">

      {/* Header */}

      <div className="mb-4 flex items-center justify-between">

        <h2 className="text-sm font-semibold text-slate-800">
          Technical Skills
        </h2>

        <button
          onClick={() => {
            setActiveCategory(null)
            setHoveredTechnology(null)
          }}
          title="Reset selection"
          aria-label="Reset selection"
          className="
            rounded-sm p-1.5
            text-gray-500
            hover:bg-gray-100
            hover:text-gray-900
          "
        >
          <RotateCcw size={15} />
        </button>

      </div>

      {/* Category Legend */}

      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2">

        {technologyData.map((category) => (

          <button
            key={category.name}
            onClick={() =>
              handleCategoryClick(category.name)
            }
            aria-pressed={
              activeCategory === category.name
            }
            className={`
              flex items-center gap-1.5 text-left
              ${
                activeCategory &&
                activeCategory !== category.name
                  ? 'opacity-40'
                  : 'opacity-100'
              }
            `}
          >

            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{
                backgroundColor: category.color,
              }}
            />

            <span
              className={`
                text-xs text-gray-600
                ${
                  activeCategory === category.name
                    ? 'font-semibold'
                    : 'font-normal'
                }
              `}
            >
              {category.name}
            </span>

          </button>

        ))}

      </div>

      {/* Treemap Visualization */}

      <div className="relative min-h-82.5 w-full flex-1">

        <ResponsiveContainer
          width="100%"
          height="100%"
          style={{
            position: 'absolute',
            inset: 0,
          }}
        >

          <Treemap
            data={treemapData}
            dataKey="size"
            nameKey="name"
            aspectRatio={1.3}
            stroke="none"
            isAnimationActive={false}
            content={renderCell}
          />

        </ResponsiveContainer>

      </div>

    </section>
  )
}

export default TechnologyTreemap