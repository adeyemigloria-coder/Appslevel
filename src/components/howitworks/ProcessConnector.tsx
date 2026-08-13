// Base connector geometry (provided, unmodified). The animated blue path below
// reuses the exact same `d` so the moving segment tracks the grey base perfectly.
const CONNECTOR_D =
  'M0.574182 45.0673C0.574182 45.0673 -2.05767 1.31057 33.5444 0.847276C69.1465 0.383083 327.825 0.844572 362.976 0.847276C398.128 0.84998 397.605 45.0673 397.605 45.0673C397.605 45.0673 394.973 1.73871 432.829 0.847276C470.684 -0.0450565 762.261 0.847276 762.261 0.847276C762.261 0.847276 797.34 7.21078 795.988 45.0673'

export function ProcessConnector({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 797 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {/* Static grey base path (unmodified). */}
      <path
        d={CONNECTOR_D}
        stroke="#D8D8DF"
        strokeWidth="0.901346"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blue animated overlay: a ~5% segment loops along the full path. */}
      <path
        className="hiw-connector-flow"
        d={CONNECTOR_D}
        pathLength={100}
        stroke="#1e55cd"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
