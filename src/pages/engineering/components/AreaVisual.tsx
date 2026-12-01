import type { ReactNode } from 'react'
import type { AreaKind } from '../data/engineering.data'

/** Animated dashed "data flow" line */
function Flow({ d, reverse = false }: { d: string; reverse?: boolean }) {
  return (
    <path d={d} strokeDasharray="5 5" strokeOpacity=".75">
      <animate
        attributeName="stroke-dashoffset"
        from={reverse ? '-20' : '0'}
        to={reverse ? '0' : '-20'}
        dur="1.2s"
        repeatCount="indefinite"
      />
    </path>
  )
}

function Label({ x, y, children, size = 9 }: { x: number; y: number; children: ReactNode; size?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill="currentColor"
      stroke="none"
      fontSize={size}
      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      opacity=".85"
    >
      {children}
    </text>
  )
}

function Frontend() {
  return (
    <>
      <rect x="8" y="8" width="304" height="204" rx="14" strokeOpacity=".5" />
      <path d="M8 36H312" strokeOpacity=".3" />
      <circle cx="24" cy="22" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="38" cy="22" r="3.5" fill="currentColor" fillOpacity=".5" stroke="none" />
      <circle cx="52" cy="22" r="3.5" fill="currentColor" fillOpacity=".25" stroke="none" />
      <rect x="20" y="48" width="64" height="152" rx="8" fill="currentColor" fillOpacity=".08" strokeOpacity=".3" />
      <path d="M32 64H72M32 80H62M32 96H68M32 112H56" strokeOpacity=".5" />
      <rect x="96" y="48" width="64" height="48" rx="8" fill="currentColor" fillOpacity=".12" strokeOpacity=".4" />
      <rect x="168" y="48" width="64" height="48" rx="8" fill="currentColor" fillOpacity=".12" strokeOpacity=".4" />
      <rect x="240" y="48" width="60" height="48" rx="8" fill="currentColor" fillOpacity=".12" strokeOpacity=".4" />
      <rect x="96" y="108" width="204" height="92" rx="8" strokeOpacity=".3" />
      <polyline points="108,184 140,160 168,170 204,134 240,146 288,118" strokeWidth="2" />
      <circle r="4" fill="currentColor" stroke="none">
        <animateMotion
          dur="3s"
          repeatCount="indefinite"
          path="M108 184L140 160L168 170L204 134L240 146L288 118"
        />
      </circle>
    </>
  )
}

function Backend() {
  return (
    <>
      <rect x="12" y="78" width="70" height="64" rx="12" fill="currentColor" fillOpacity=".08" />
      <Label x={47} y={114}>Client</Label>

      <rect x="125" y="50" width="80" height="120" rx="12" fill="currentColor" fillOpacity=".12" />
      <path d="M137 72H193M137 88H193M137 104H175" strokeOpacity=".4" />
      <Label x={165} y={150}>API</Label>

      <rect x="246" y="78" width="62" height="64" rx="12" fill="currentColor" fillOpacity=".08" />
      <Label x={277} y={114}>Data</Label>

      <Flow d="M82 98H125" />
      <Flow d="M205 98H246" />
      <Flow d="M125 124H82" reverse />
      <Flow d="M246 124H205" reverse />
      <Label x={103} y={90} size={8}>GET</Label>
      <Label x={103} y={140} size={8}>200 OK</Label>
    </>
  )
}

function Database() {
  return (
    <>
      <ellipse cx="160" cy="58" rx="46" ry="13" fill="currentColor" fillOpacity=".18" />
      <path d="M114 58V150A46 13 0 0 0 206 150V58" />
      <path d="M114 90A46 13 0 0 0 206 90M114 122A46 13 0 0 0 206 122" strokeOpacity=".5" />

      <rect x="8" y="70" width="76" height="80" rx="8" fill="currentColor" fillOpacity=".06" strokeOpacity=".5" />
      <path d="M8 90H84M8 110H84M8 130H84M40 90V150" strokeOpacity=".35" />

      <rect x="236" y="70" width="76" height="80" rx="8" fill="currentColor" fillOpacity=".06" strokeOpacity=".5" />
      <path d="M236 90H312M236 110H312M236 130H312M268 90V150" strokeOpacity=".35" />

      <Flow d="M84 110H114" />
      <Flow d="M206 110H236" reverse />
      <Label x={160} y={190}>PostgreSQL</Label>
    </>
  )
}

function Ai() {
  const layers = [
    { x: 40, ys: [60, 110, 160] },
    { x: 120, ys: [36, 85, 135, 184] },
    { x: 200, ys: [36, 85, 135, 184] },
    { x: 280, ys: [85, 135] },
  ]
  const lines: ReactNode[] = []
  layers.forEach((layer, li) => {
    const next = layers[li + 1]
    if (!next) return
    layer.ys.forEach((y1, a) =>
      next.ys.forEach((y2, b) =>
        lines.push(
          <line key={`${li}-${a}-${b}`} x1={layer.x} y1={y1} x2={next.x} y2={y2} strokeOpacity=".16" />,
        ),
      ),
    )
  })

  return (
    <>
      {lines}
      {layers.map((layer, li) =>
        layer.ys.map((y, i) => {
          const pulse = (li + i) % 3 === 0
          return (
            <circle key={`${li}-${i}`} cx={layer.x} cy={y} r="7" fill="currentColor" fillOpacity=".25">
              {pulse && (
                <animate
                  attributeName="r"
                  values="6;10;6"
                  dur={`${2 + ((li + i) % 3) * 0.6}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          )
        }),
      )}
      <Label x={40} y={210} size={8}>input</Label>
      <Label x={280} y={210} size={8}>output</Label>
    </>
  )
}

function Devops() {
  return (
    <>
      <rect x="12" y="84" width="70" height="52" rx="10" fill="currentColor" fillOpacity=".1" />
      <Label x={47} y={114}>Nginx</Label>
      <Flow d="M82 110H112" />

      <rect x="112" y="14" width="200" height="184" rx="14" strokeDasharray="6 5" strokeOpacity=".6" />
      <Label x={212} y={32} size={8}>Docker</Label>

      <rect x="128" y="44" width="168" height="38" rx="8" fill="currentColor" fillOpacity=".12" />
      <Label x={212} y={67}>app</Label>
      <rect x="128" y="92" width="168" height="38" rx="8" fill="currentColor" fillOpacity=".12" />
      <Label x={212} y={115}>PostgreSQL</Label>
      <rect x="128" y="140" width="168" height="38" rx="8" fill="currentColor" fillOpacity=".12" />
      <Label x={212} y={163}>MinIO</Label>

      <Label x={47} y={190} size={8}>Linux server</Label>
    </>
  )
}

function System() {
  const nodes = [
    { x: 52, y: 44, label: 'Client' },
    { x: 268, y: 44, label: 'DB' },
    { x: 52, y: 176, label: 'RBAC' },
    { x: 268, y: 176, label: 'Services' },
  ]
  return (
    <>
      {nodes.map((n) => (
        <Flow key={n.label} d={`M160 110L${n.x} ${n.y}`} />
      ))}
      <circle cx="160" cy="110" r="30" fill="currentColor" fillOpacity=".18" />
      <circle cx="160" cy="110" r="38" strokeOpacity=".3" strokeDasharray="3 5" />
      <Label x={160} y={114} size={11}>API</Label>
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="24" fill="currentColor" fillOpacity=".08" />
          <Label x={n.x} y={n.y + 3}>{n.label}</Label>
        </g>
      ))}
    </>
  )
}

const VISUALS: Record<AreaKind, () => ReactNode> = {
  frontend: Frontend,
  backend: Backend,
  database: Database,
  ai: Ai,
  devops: Devops,
  system: System,
}

export default function AreaVisual({ kind }: { kind: AreaKind }) {
  const Visual = VISUALS[kind]
  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label={`${kind} illustration`}
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Visual />
    </svg>
  )
}