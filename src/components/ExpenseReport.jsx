import { forwardRef } from 'react'
import { formatINR } from '../utils/formatCurrency'

// Every rule here is an inline style (not a Tailwind class). html-to-image
// clones the DOM and re-serializes stylesheet rules, which is where
// alignment/weight/spacing utility classes have been known to drop out of
// the exported PNG — inline styles are copied verbatim and always survive.

const NAVY = '#1B2A64'
const NAVY_LIGHT = '#D7DCF0'
const GRAY_LABEL = '#9CA3AF'
const GRAY_TEXT = '#6B7280'
const BORDER = '#E5E7EB'

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif"

const EXPENSE_ROWS = [
  { key: 'food', label: 'Food expense' },
  { key: 'travel', label: 'Travel expense' },
  { key: 'fuel', label: 'Fuel expense' },
  { key: 'others', label: 'Others' },
]

function FieldRow({ label, value, last }) {
  return (
    <div
      style={{
        padding: '14px 0',
        borderBottom: last ? 'none' : `1px solid ${BORDER}`,
      }}
    >
      <p
        style={{
          margin: 0,
          marginBottom: 4,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 0.4,
          textTransform: 'uppercase',
          color: GRAY_LABEL,
        }}
      >
        {label}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: 16,
          fontWeight: 700,
          color: NAVY,
          wordBreak: 'break-word',
        }}
      >
        {value}
      </p>
    </div>
  )
}

const ExpenseReport = forwardRef(function ExpenseReport({ data }, ref) {
  const {
    projectLocation,
    surveyorName,
    assistantSurveyor,
    dateReport,
    workType,
    food,
    travel,
    fuel,
    others,
    othersDetail,
    total,
  } = data

  const amounts = { food, travel, fuel, others }

  return (
    <div
      ref={ref}
      style={{
        width: 540,
        backgroundColor: '#FFFFFF',
        fontFamily: FONT,
      }}
    >
      {/* Header — absolute-positioned, not flex/table: the logo is pinned
          left, the text block spans the full header width and is centered
          against the WHOLE image (not just the leftover space next to the
          logo). Plain left/right/textAlign is the most reliably rasterized
          technique across export engines. */}
      <div
        style={{
          backgroundColor: NAVY,
          width: '100%',
          height: 104,
          boxSizing: 'border-box',
          display: 'table',
        }}
      >
        {/* Logo and title are centered as a single group (table-cell +
            inline-table, not flex) so the whitespace balances on both sides
            of the pair. Centering the title alone against the full canvas
            left a lopsided gap, since the logo (left-only, no mirror on the
            right) isn't part of that math. */}
        <div style={{ display: 'table-cell', verticalAlign: 'middle', textAlign: 'center' }}>
          <div style={{ display: 'inline-table' }}>
            <div style={{ display: 'table-row' }}>
              <div style={{ display: 'table-cell', verticalAlign: 'middle' }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 14,
                    backgroundColor: '#FFFFFF',
                    backgroundImage: 'url(/assets/sesi-logo.png)',
                    backgroundSize: '48px 48px',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                  }}
                />
              </div>
              <div
                style={{
                  display: 'table-cell',
                  verticalAlign: 'middle',
                  textAlign: 'left',
                  paddingLeft: 14,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: 18,
                    lineHeight: 1.3,
                    whiteSpace: 'nowrap',
                  }}
                >
                  SESI GREAT SURVEY
                  <br />
                  PRIVATE LIMITED
                </p>
                <p
                  style={{
                    margin: 0,
                    marginTop: 4,
                    color: NAVY_LIGHT,
                    fontSize: 12,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Perambalur | Daily Site Expense Report
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '8px 24px 20px' }}>
        <FieldRow label="Project Location" value={projectLocation} />
        <FieldRow label="Surveyor" value={surveyorName} />
        <FieldRow label="Assistant Surveyor" value={assistantSurveyor || '-'} />
        <FieldRow label="Date" value={dateReport} last />

        <div style={{ padding: '14px 0 16px' }}>
          <p
            style={{
              margin: 0,
              marginBottom: 8,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 0.4,
              textTransform: 'uppercase',
              color: GRAY_LABEL,
            }}
          >
            Type of Work
          </p>
          <span
            style={{
              display: 'inline-block',
              borderRadius: 999,
              backgroundColor: NAVY,
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 600,
              padding: '7px 18px',
              whiteSpace: 'nowrap',
            }}
          >
            {workType}
          </span>
        </div>

        <h3
          style={{
            margin: 0,
            marginBottom: 8,
            color: NAVY,
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: 0.4,
            textTransform: 'uppercase',
          }}
        >
          Expenses
        </h3>

        <div
          style={{
            border: `1px solid ${BORDER}`,
            borderBottom: 'none',
            borderTopLeftRadius: 14,
            borderTopRightRadius: 14,
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
          }}
        >
          {EXPENSE_ROWS.map((row, i) => (
            <div
              key={row.key}
              style={{
                display: 'table',
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px 16px',
                backgroundColor: i % 2 === 0 ? '#EEF2FB' : '#FFFFFF',
                borderTopLeftRadius: i === 0 ? 13 : 0,
                borderTopRightRadius: i === 0 ? 13 : 0,
              }}
            >
              <div style={{ display: 'table-row' }}>
                <div style={{ display: 'table-cell', verticalAlign: 'middle' }}>
                  <span style={{ fontSize: 15, color: NAVY }}>{row.label}</span>
                  {row.key === 'others' && othersDetail && (
                    <p
                      style={{
                        margin: 0,
                        marginTop: 2,
                        fontSize: 12,
                        color: GRAY_TEXT,
                      }}
                    >
                      {othersDetail}
                    </p>
                  )}
                </div>
                <div
                  style={{
                    display: 'table-cell',
                    verticalAlign: 'middle',
                    textAlign: 'right',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 600, color: NAVY }}>
                    {formatINR(amounts[row.key])}
                  </span>
                </div>
              </div>
            </div>
          ))}
          <div
            style={{
              display: 'table',
              width: '100%',
              boxSizing: 'border-box',
              padding: '14px 16px',
              backgroundColor: NAVY,
              borderBottomLeftRadius: 13,
              borderBottomRightRadius: 13,
            }}
          >
            <div style={{ display: 'table-row' }}>
              <div style={{ display: 'table-cell', verticalAlign: 'middle' }}>
                <span
                  style={{
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: 15,
                    textTransform: 'uppercase',
                  }}
                >
                  Total
                </span>
              </div>
              <div
                style={{
                  display: 'table-cell',
                  verticalAlign: 'middle',
                  textAlign: 'right',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ color: '#FFFFFF', fontWeight: 700, fontSize: 16 }}>
                  {formatINR(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ paddingBottom: 20, textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: 11, color: GRAY_LABEL }}>
          SESI - Land Surveys | Measure with confidence
        </p>
      </div>
    </div>
  )
})

export default ExpenseReport
