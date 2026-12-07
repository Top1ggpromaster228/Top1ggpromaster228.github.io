import { getTableStatus } from '../data/tables';
import { useLocale } from '../i18n/LocaleContext';
import { useRestaurantTables } from '../context/SiteDataContext';
import type { Reservation, TableAvailabilityStatus, TableNode } from '../types/restaurant';

interface FloorPlanSVGProps {
  date: string;
  timeSlot: string;
  guests: number;
  selectedTableId: string | null;
  reservations: Reservation[];
  onSelectTable: (table: TableNode) => void;
}

function renderChairs(table: TableNode, strokeColor: string) {
  const cx = table.x + table.width / 2;
  const cy = table.y + table.height / 2;

  if (table.shape === 'round') {
    return (
      <>
        <circle cx={cx} cy={table.y - 8} r={6} fill="#EFE8DC" stroke={strokeColor} strokeWidth={1.5} />
        <circle
          cx={cx}
          cy={table.y + table.height + 8}
          r={6}
          fill="#EFE8DC"
          stroke={strokeColor}
          strokeWidth={1.5}
        />
      </>
    );
  }

  const pairCount = table.seats >= 6 ? 3 : 2;
  const step = table.width / (pairCount + 1);
  const chairs = [];
  for (let i = 1; i <= pairCount; i += 1) {
    const xPos = table.x + step * i;
    chairs.push(
      <rect
        key={`top-${i}`}
        x={xPos - 9}
        y={table.y - 11}
        width={18}
        height={8}
        rx={3}
        fill="#EFE8DC"
        stroke={strokeColor}
        strokeWidth={1.5}
      />,
      <rect
        key={`bot-${i}`}
        x={xPos - 9}
        y={table.y + table.height + 3}
        width={18}
        height={8}
        rx={3}
        fill="#EFE8DC"
        stroke={strokeColor}
        strokeWidth={1.5}
      />,
    );
  }
  if (table.seats >= 8) {
    chairs.push(
      <rect
        key="left-end"
        x={table.x - 11}
        y={cy - 9}
        width={8}
        height={18}
        rx={3}
        fill="#EFE8DC"
        stroke={strokeColor}
        strokeWidth={1.5}
      />,
      <rect
        key="right-end"
        x={table.x + table.width + 3}
        y={cy - 9}
        width={8}
        height={18}
        rx={3}
        fill="#EFE8DC"
        stroke={strokeColor}
        strokeWidth={1.5}
      />,
    );
  }
  return <>{chairs}</>;
}

export function FloorPlanSVG({
  date,
  timeSlot,
  guests,
  selectedTableId,
  reservations,
  onSelectTable,
}: FloorPlanSVGProps) {
  const { t } = useLocale();
  const tables = useRestaurantTables();

  const statusStyles: Record<
    TableAvailabilityStatus,
    { fill: string; stroke: string; text: string; subtext: string; dash?: string; opacity: number }
  > = {
    available: {
      fill: '#FFFFFF',
      stroke: '#8C6D46',
      text: '#1F2421',
      subtext: '#5C5B57',
      opacity: 1,
    },
    selected: {
      fill: '#C85A32',
      stroke: '#8E3819',
      text: '#FFFFFF',
      subtext: '#FAF7F2',
      opacity: 1,
    },
    occupied: {
      fill: '#DDD6C9',
      stroke: '#A9A091',
      text: '#7A746A',
      subtext: '#8D877D',
      opacity: 0.72,
    },
    'too-small': {
      fill: '#FAF7F2',
      stroke: '#C5BBA8',
      text: '#9B9488',
      subtext: '#ABA498',
      dash: '4 3',
      opacity: 0.65,
    },
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-[#E2D9C8] bg-[#FAF7F2] p-3 sm:p-4">
      <svg
        viewBox="0 0 920 500"
        className="h-auto min-w-[640px] w-full select-none"
        role="img"
        aria-label={t.booking.floorTitle}
      >
        {/* Floor background */}
        <rect x="8" y="8" width="904" height="484" rx="22" fill="#F5EFE4" stroke="#E2D9C8" strokeWidth="2" />

        {/* Zone backgrounds */}
        {/* Main Hall */}
        <rect x="24" y="24" width="340" height="452" rx="16" fill="#FAF7F2" stroke="#E2D9C8" strokeWidth="1.5" />
        {/* Window zone */}
        <rect x="378" y="24" width="290" height="335" rx="16" fill="#FAF7F2" stroke="#E2D9C8" strokeWidth="1.5" />
        {/* Terrace zone */}
        <rect
          x="682"
          y="24"
          width="214"
          height="452"
          rx="16"
          fill="#EDF2E8"
          stroke="#C8D5BE"
          strokeWidth="1.5"
        />

        {/* Open Kitchen & Wood Hearth (top-left of Main Hall) */}
        <rect x="40" y="40" width="308" height="72" rx="12" fill="#2A2F2B" />
        <circle cx="72" cy="76" r="14" fill="#C85A32" opacity="0.9" />
        <circle cx="72" cy="76" r="7" fill="#F4A261" />
        <text
          x="204"
          y="80"
          textAnchor="middle"
          fill="#FAF7F2"
          fontSize="12"
          fontWeight="600"
          letterSpacing="1.6"
        >
          {t.booking.openKitchenLabel}
        </text>

        {/* Panoramic Windows (top of Window zone) */}
        <line x1="398" y1="24" x2="648" y2="24" stroke="#7AA2AD" strokeWidth="6" strokeLinecap="round" />
        <text
          x="523"
          y="54"
          textAnchor="middle"
          fill="#5C7D87"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.4"
        >
          {t.booking.windowsLabel}
        </text>

        {/* Wine Bar (bottom center) */}
        <rect x="378" y="376" width="290" height="100" rx="16" fill="#EFE8DC" stroke="#D6CBB8" strokeWidth="1.5" />
        <text
          x="523"
          y="431"
          textAnchor="middle"
          fill="#8C6D46"
          fontSize="12"
          fontWeight="700"
          letterSpacing="1.5"
        >
          {t.booking.barLabel}
        </text>

        {/* Terrace label & greenery accents */}
        <text
          x="789"
          y="54"
          textAnchor="middle"
          fill="#4A6B44"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.4"
        >
          {t.booking.terraceLabel}
        </text>
        <circle cx="705" cy="60" r="9" fill="#7EA172" opacity="0.65" />
        <circle cx="873" cy="60" r="9" fill="#7EA172" opacity="0.65" />
        <circle cx="705" cy="452" r="10" fill="#7EA172" opacity="0.65" />
        <circle cx="873" cy="452" r="10" fill="#7EA172" opacity="0.65" />

        {/* Entrance marker */}
        <rect x="36" y="458" width="90" height="24" rx="8" fill="#1F2421" />
        <text x="81" y="474" textAnchor="middle" fill="#FAF7F2" fontSize="10" fontWeight="600" letterSpacing="1.2">
          {t.booking.entranceLabel}
        </text>

        {/* Zone watermarks */}
        <text x="194" y="136" textAnchor="middle" fill="#8C6D46" fontSize="11" fontWeight="600">
          {t.booking.zones.main}
        </text>
        <text x="523" y="84" textAnchor="middle" fill="#8C6D46" fontSize="11" fontWeight="600">
          {t.booking.zones.window}
        </text>

        {/* Interactive Tables */}
        {tables.map((table) => {
          const status = getTableStatus(table, date, timeSlot, guests, selectedTableId, reservations);
          const style = statusStyles[status];
          const isInteractive = status === 'available' || status === 'selected';
          const cx = table.x + table.width / 2;
          const cy = table.y + table.height / 2;

          const statusLabel =
            status === 'occupied'
              ? t.booking.legendOccupied
              : status === 'too-small'
                ? t.booking.legendTooSmall
                : status === 'selected'
                  ? t.booking.legendSelected
                  : t.booking.legendAvailable;

          const ariaLabel = `#${table.number}, ${table.seats} ${t.booking.seatsShort}, ${t.booking.zones[table.zone]} — ${statusLabel}`;

          return (
            <g
              key={table.id}
              role="button"
              tabIndex={isInteractive ? 0 : -1}
              aria-label={ariaLabel}
              aria-disabled={!isInteractive}
              aria-pressed={status === 'selected'}
              onClick={() => {
                if (isInteractive) onSelectTable(table);
              }}
              onKeyDown={(e) => {
                if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectTable(table);
                }
              }}
              style={{
                cursor: isInteractive ? 'pointer' : 'not-allowed',
                opacity: style.opacity,
                transition: 'opacity 150ms ease',
              }}
            >
              {renderChairs(table, style.stroke)}

              {status === 'selected' && (
                <rect
                  x={table.x - 5}
                  y={table.y - 5}
                  width={table.width + 10}
                  height={table.height + 10}
                  rx={table.shape === 'round' ? 999 : 16}
                  fill="none"
                  stroke="#C85A32"
                  strokeWidth={2}
                  opacity={0.45}
                />
              )}

              <rect
                x={table.x}
                y={table.y}
                width={table.width}
                height={table.height}
                rx={table.shape === 'round' ? 999 : 12}
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth={2}
                strokeDasharray={style.dash}
              />

              <text
                x={cx}
                y={cy - 2}
                textAnchor="middle"
                fill={style.text}
                fontSize="14"
                fontWeight="700"
              >
                №{table.number}
              </text>
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                fill={style.subtext}
                fontSize="10"
                fontWeight="600"
              >
                {table.seats} {t.booking.seatsShort}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
