import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  LabelList,
} from 'recharts'

import { RotateCcw } from 'lucide-react'

import type { QuarterData } from '../../data/educationData'

interface GPAProgressionProps {
  quarters: QuarterData[]
  selectedQuarter: string | null
  onSelectQuarter: (id: string | null) => void
}

interface CustomTooltipProps {
  active?: boolean
  payload?: ReadonlyArray<{
    payload?: QuarterData
  }>
}

const QUARTERLY_COLOR = '#118DFF'
const CUMULATIVE_COLOR = '#12239E'

function CustomTooltip({
  active,
  payload,
}: CustomTooltipProps) {

  if (!active || !payload?.length) {
    return null
  }

  const quarter = payload[0]?.payload

  if (!quarter) {
    return null
  }

  return (
    <div className="min-w-52 rounded-sm bg-slate-900 p-4 text-white shadow-lg">

      <p className="mb-3 text-sm font-semibold">
        {quarter.quarter}
      </p>

      <div className="space-y-2">

        <div className="flex items-center justify-between gap-6">

          <div className="flex items-center gap-2">

            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: QUARTERLY_COLOR }}
            />

            <span className="text-xs text-slate-200">
              Quarterly GPA
            </span>

          </div>

          <span className="text-sm font-semibold">
            {quarter.quarterlyGPA?.toFixed(3)}
          </span>

        </div>

        <div className="flex items-center justify-between gap-6">

          <div className="flex items-center gap-2">

            <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />

            <span className="text-xs text-slate-200">
              Cumulative GPA
            </span>

          </div>

          <span className="text-sm font-semibold">
            {quarter.cumulativeGPA?.toFixed(3)}
          </span>

        </div>

      </div>

      <div className="mt-3 border-t border-slate-600 pt-3">

        <p className="text-xs text-slate-300">
          Credits Earned — {quarter.credits}
        </p>

        <p className="mt-1 text-xs text-slate-300">
          Courses — {quarter.courses.length}
        </p>

      </div>

      <p className="mt-3 text-xs text-blue-300">
        Click to explore coursework
      </p>

    </div>
  )
}

function GPAProgression({
  quarters,
  selectedQuarter,
  onSelectQuarter,
}: GPAProgressionProps) {

  const completedQuarters = quarters.filter(
    (quarter) =>
      quarter.quarterlyGPA !== null &&
      quarter.cumulativeGPA !== null
  )

    const renderGPALabel = (
    props: {
        index?: number
        viewBox?: unknown
    },
    type: 'quarterly' | 'cumulative'
    ) => {

    const { index, viewBox } = props

    if (index === undefined || !viewBox) return null

    const { x, y } = viewBox as {
        x: number
        y: number
    }

    const quarter = completedQuarters[index]

    if (
        !quarter ||
        quarter.quarterlyGPA === null ||
        quarter.cumulativeGPA === null
    ) {
        return null
    }

    const isQuarterly = type === 'quarterly'

    const value = isQuarterly
        ? quarter.quarterlyGPA
        : quarter.cumulativeGPA

    const showAbove = isQuarterly
        ? quarter.quarterlyGPA >= quarter.cumulativeGPA
        : quarter.cumulativeGPA > quarter.quarterlyGPA

    return (
        <text
        x={x}
        y={showAbove ? y - 17 : y + 21}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={isQuarterly ? '#0969C3' : CUMULATIVE_COLOR}
        fontSize={13}
        fontWeight={600}
        pointerEvents="none"
        >
        {value.toFixed(3)}
        </text>
    )
    }

  const selectedData = completedQuarters.find(
    (quarter) => quarter.id === selectedQuarter
  )

  const lowestGPA = Math.min(
    3.8,
    ...completedQuarters.flatMap((quarter) => [
      quarter.quarterlyGPA ?? 4,
      quarter.cumulativeGPA ?? 4,
    ])
  )

  const yAxisMinimum =
    Math.floor(lowestGPA * 20) / 20

  function handleSelection(id: string) {
    onSelectQuarter(
      selectedQuarter === id ? null : id
    )
  }

  return (
    <section className="flex h-full min-w-0 flex-col border border-[#d1d1d1] bg-white p-4">

      {/* Header */}

      <div className="flex items-start justify-between gap-4">

        <div>

          <h3 className="text-base font-bold text-slate-800">
            Academic Performance
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Quarterly and cumulative GPA progression
          </p>

        </div>

        <button
          type="button"
          title="Reset selection"
          aria-label="Reset quarter selection"
          onClick={() => onSelectQuarter(null)}
          className="cursor-pointer p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600"
        >
          <RotateCcw size={17} />
        </button>

      </div>

      {/* Legend */}

      <div className="mt-5 flex flex-wrap items-center gap-6">

        <div className="flex items-center gap-2">

          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: QUARTERLY_COLOR }}
          />

          <span className="text-sm text-slate-600">
            Quarterly GPA
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: CUMULATIVE_COLOR }}
          />

          <span className="text-sm text-slate-600">
            Cumulative GPA
          </span>

        </div>

      </div>

      {/* Line Chart */}

      <div className="mt-5 h-[320px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart
            data={completedQuarters}
            margin={{
              top: 35,
              right: 35,
              left: 0,
              bottom: 20,
            }}
            onClick={(state) => {

              const index = state?.activeTooltipIndex

              if (index === undefined || index === null) {
                return
              }

              const quarter = completedQuarters[Number(index)]

              if (quarter) {
                handleSelection(quarter.id)
              }
            }}
            style={{ cursor: 'pointer' }}
          >

            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="shortName"
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
              tick={{
                fill: '#475569',
                fontSize: 12,
              }}
              tickMargin={14}
              padding={{
                left: 25,
                right: 25,
              }}
            />

            <YAxis
              domain={[yAxisMinimum, 4]}
              tickCount={5}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: '#64748b',
                fontSize: 12,
              }}
              tickFormatter={(value: number) =>
                value.toFixed(2)
              }
              width={50}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: '#94a3b8',
                strokeWidth: 1,
                strokeDasharray: '4 4',
              }}
            />

            {/* Selected Quarter */}

            {selectedData && (
              <ReferenceLine
                x={selectedData.shortName}
                stroke="#118DFF"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            )}

            {/* Quarterly GPA */}

            <Line
            type="linear"
            dataKey="quarterlyGPA"
            name="Quarterly GPA"
            stroke={QUARTERLY_COLOR}
            strokeWidth={3}
            dot={{
                r: 6,
                fill: QUARTERLY_COLOR,
                stroke: '#ffffff',
                strokeWidth: 2,
            }}
            activeDot={{
                r: 8,
                fill: QUARTERLY_COLOR,
                stroke: '#ffffff',
                strokeWidth: 2,
            }}
            isAnimationActive={false}
            >

            {/* <LabelList
                dataKey="quarterlyGPA"
                position="top"
                offset={12}
                fill="#0969C3"
                fontSize={13}
                fontWeight={600}
                formatter={(value) => Number(value).toFixed(3)}
            /> */}

            <LabelList
            dataKey="quarterlyGPA"
            content={(props) =>
                renderGPALabel(props, 'quarterly')
            }
            />     
       

            </Line>

            {/* Cumulative GPA */}

            <Line
            type="linear"
            dataKey="cumulativeGPA"
            name="Cumulative GPA"
            stroke={CUMULATIVE_COLOR}
            strokeWidth={3}
            dot={{
                r: 5,
                fill: CUMULATIVE_COLOR,
                stroke: '#ffffff',
                strokeWidth: 2,
            }}
            activeDot={{
                r: 7,
                fill: CUMULATIVE_COLOR,
                stroke: '#ffffff',
                strokeWidth: 2,
            }}
            isAnimationActive={false}
            >

            {/* <LabelList
                dataKey="cumulativeGPA"
                position="bottom"
                offset={12}
                fill={CUMULATIVE_COLOR}
                fontSize={13}
                fontWeight={600}
                formatter={(value) => Number(value).toFixed(3)}
            /> */}

            <LabelList
            dataKey="cumulativeGPA"
            content={(props) =>
                renderGPALabel(props, 'cumulative')
            }
            />

            </Line>

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* Quarter Selection */}

      <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-200 pt-4">

        <button
          type="button"
          onClick={() => onSelectQuarter(null)}
          aria-pressed={selectedQuarter === null}
          className={`
            cursor-pointer border px-3 py-2 text-xs font-medium
            ${
              selectedQuarter === null
                ? 'border-[#118DFF] bg-[#118DFF] text-white'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-blue-50'
            }
          `}
        >
          All Quarters
        </button>

        {quarters.map((quarter) => (

          <button
            key={quarter.id}
            type="button"
            onClick={() => handleSelection(quarter.id)}
            aria-pressed={selectedQuarter === quarter.id}
            className={`
              cursor-pointer border px-3 py-2 text-xs font-medium
              ${
                selectedQuarter === quarter.id
                  ? 'border-[#118DFF] bg-[#118DFF] text-white'
                  : 'border-slate-300 bg-white text-slate-600 hover:bg-blue-50'
              }
            `}
          >
            {quarter.quarter}
          </button>

        ))}

      </div>

    </section>
  )
}

export default GPAProgression