import { useRef, useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import type { HallZone, TableNode, TableShape } from '../../types/restaurant';

const ZONES: { id: HallZone; label: string }[] = [
  { id: 'main', label: 'Основной зал' },
  { id: 'window', label: 'У окон' },
  { id: 'terrace', label: 'Терраса' },
];

const SHAPES: { id: TableShape; label: string }[] = [
  { id: 'round', label: 'Круглый' },
  { id: 'rect', label: 'Прямоугольный' },
  { id: 'long', label: 'Длинный' },
];

const VIEW_WIDTH = 920;
const VIEW_HEIGHT = 500;
const EDGE_PADDING = 12;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function NumberField({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
        {label}
      </span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
        className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm tabular-nums focus:border-[#C85A32]"
      />
    </label>
  );
}

export function TablesAdmin() {
  const { tables, updateTable, addTable, removeTable, resetTables } = useSiteData();
  const [selectedId, setSelectedId] = useState<string | null>(tables[0]?.id ?? null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);

  const selected = tables.find((table) => table.id === selectedId) ?? null;

  const getSvgPoint = (event: { clientX: number; clientY: number }) => {
    const svg = svgRef.current;
    const matrix = svg?.getScreenCTM();
    if (!svg || !matrix) return null;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(matrix.inverse());
  };

  const handlePointerDown = (
    event: React.PointerEvent<SVGGElement>,
    table: TableNode,
  ) => {
    event.preventDefault();
    const point = getSvgPoint(event);
    if (!point) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: table.id,
      offsetX: point.x - table.x,
      offsetY: point.y - table.y,
    };
    setSelectedId(table.id);
  };

  const handlePointerMove = (event: React.PointerEvent<SVGGElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const point = getSvgPoint(event);
    if (!point) return;
    const table = tables.find((item) => item.id === drag.id);
    if (!table) return;
    const x = clamp(
      Math.round(point.x - drag.offsetX),
      EDGE_PADDING,
      VIEW_WIDTH - table.width - EDGE_PADDING,
    );
    const y = clamp(
      Math.round(point.y - drag.offsetY),
      EDGE_PADDING,
      VIEW_HEIGHT - table.height - EDGE_PADDING,
    );
    updateTable(table.id, { x, y });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif-display text-3xl font-semibold text-[#1F2421]">
            Схема зала
          </h1>
          <p className="mt-1 text-sm text-[#5C5B57]">
            Перетаскивайте столы мышью или пальцем, меняйте размеры, места и зоны.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              addTable();
              setSelectedId(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A32] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#AD4925]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Добавить стол
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Вернуть исходную схему зала?')) resetTables();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D9C8] bg-white px-4 py-2 text-sm font-semibold text-[#5C5B57] transition hover:text-[#1F2421]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Сбросить
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-2xl border border-[#E2D9C8] bg-white p-3 sm:p-4">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
            className="w-full touch-none rounded-xl bg-[#FAF7F2] select-none"
            role="img"
            aria-label="Редактор схемы зала"
          >
            <rect
              x="8"
              y="8"
              width="904"
              height="484"
              rx="22"
              fill="#F5EFE4"
              stroke="#E2D9C8"
              strokeWidth="2"
            />
            <rect x="24" y="24" width="340" height="452" rx="16" fill="#FAF7F2" stroke="#E2D9C8" />
            <rect x="378" y="24" width="290" height="335" rx="16" fill="#FAF7F2" stroke="#E2D9C8" />
            <rect
              x="682"
              y="24"
              width="214"
              height="452"
              rx="16"
              fill="#EDF2E8"
              stroke="#C8D5BE"
            />

            <text x="194" y="46" textAnchor="middle" fill="#8C6D46" fontSize="11" fontWeight="600">
              Основной зал
            </text>
            <text x="523" y="46" textAnchor="middle" fill="#8C6D46" fontSize="11" fontWeight="600">
              У окон
            </text>
            <text x="789" y="46" textAnchor="middle" fill="#4A6B44" fontSize="11" fontWeight="600">
              Терраса
            </text>

            {tables.map((table) => {
              const isSelected = table.id === selectedId;
              const cx = table.x + table.width / 2;
              const cy = table.y + table.height / 2;

              return (
                <g
                  key={table.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Стол №${table.number}`}
                  aria-pressed={isSelected}
                  onPointerDown={(event) => handlePointerDown(event, table)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedId(table.id);
                    }
                  }}
                  style={{ cursor: 'grab', touchAction: 'none' }}
                >
                  <rect
                    x={table.x}
                    y={table.y}
                    width={table.width}
                    height={table.height}
                    rx={table.shape === 'round' ? 999 : 12}
                    fill={isSelected ? '#C85A32' : '#FFFFFF'}
                    stroke={isSelected ? '#8E3819' : '#8C6D46'}
                    strokeWidth={2}
                  />
                  <text
                    x={cx}
                    y={cy - 1}
                    textAnchor="middle"
                    fill={isSelected ? '#FFFFFF' : '#1F2421'}
                    fontSize="14"
                    fontWeight="700"
                    pointerEvents="none"
                  >
                    №{table.number}
                  </text>
                  <text
                    x={cx}
                    y={cy + 14}
                    textAnchor="middle"
                    fill={isSelected ? '#FAF7F2' : '#5C5B57'}
                    fontSize="10"
                    fontWeight="600"
                    pointerEvents="none"
                  >
                    {table.seats} мест
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E2D9C8] bg-white p-4">
            <p className="text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
              Столы ({tables.length})
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tables.map((table) => (
                <button
                  key={table.id}
                  type="button"
                  onClick={() => setSelectedId(table.id)}
                  aria-pressed={table.id === selectedId}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold tabular-nums transition ${
                    table.id === selectedId
                      ? 'bg-[#1F2421] text-white'
                      : 'border border-[#E2D9C8] bg-[#FAF7F2] text-[#5C5B57] hover:border-[#8C6D46]'
                  }`}
                >
                  №{table.number}
                </button>
              ))}
            </div>
          </div>

          {selected ? (
            <div className="rounded-2xl border border-[#E2D9C8] bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif-display text-xl font-semibold text-[#1F2421]">
                  Стол №{selected.number}
                </h2>
                <button
                  type="button"
                  aria-label="Удалить стол"
                  onClick={() => {
                    if (window.confirm(`Удалить стол №${selected.number}?`)) {
                      removeTable(selected.id);
                      setSelectedId(null);
                    }
                  }}
                  className="rounded-lg border border-[#E2D9C8] p-2 text-[#5C5B57] transition hover:border-red-300 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <NumberField
                  label="Номер"
                  value={Number(selected.number)}
                  min={1}
                  onChange={(value) => updateTable(selected.id, { number: String(value) })}
                />
                <NumberField
                  label="Мест"
                  value={selected.seats}
                  min={1}
                  max={20}
                  onChange={(value) => updateTable(selected.id, { seats: value })}
                />
                <label className="block">
                  <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
                    Зона
                  </span>
                  <select
                    value={selected.zone}
                    onChange={(event) =>
                      updateTable(selected.id, { zone: event.target.value as HallZone })
                    }
                    className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm"
                  >
                    {ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-[11px] font-semibold tracking-wide text-[#5C5B57] uppercase">
                    Форма
                  </span>
                  <select
                    value={selected.shape}
                    onChange={(event) =>
                      updateTable(selected.id, { shape: event.target.value as TableShape })
                    }
                    className="w-full rounded-lg border border-[#E2D9C8] bg-white px-3 py-2 text-sm"
                  >
                    {SHAPES.map((shape) => (
                      <option key={shape.id} value={shape.id}>
                        {shape.label}
                      </option>
                    ))}
                  </select>
                </label>
                <NumberField
                  label="X"
                  value={selected.x}
                  min={EDGE_PADDING}
                  max={VIEW_WIDTH - selected.width - EDGE_PADDING}
                  onChange={(value) =>
                    updateTable(selected.id, {
                      x: clamp(value, EDGE_PADDING, VIEW_WIDTH - selected.width - EDGE_PADDING),
                    })
                  }
                />
                <NumberField
                  label="Y"
                  value={selected.y}
                  min={EDGE_PADDING}
                  max={VIEW_HEIGHT - selected.height - EDGE_PADDING}
                  onChange={(value) =>
                    updateTable(selected.id, {
                      y: clamp(value, EDGE_PADDING, VIEW_HEIGHT - selected.height - EDGE_PADDING),
                    })
                  }
                />
                <NumberField
                  label="Ширина"
                  value={selected.width}
                  min={32}
                  max={VIEW_WIDTH - selected.x - EDGE_PADDING}
                  onChange={(value) =>
                    updateTable(selected.id, {
                      width: clamp(value, 32, VIEW_WIDTH - selected.x - EDGE_PADDING),
                    })
                  }
                />
                <NumberField
                  label="Высота"
                  value={selected.height}
                  min={32}
                  max={VIEW_HEIGHT - selected.y - EDGE_PADDING}
                  onChange={(value) =>
                    updateTable(selected.id, {
                      height: clamp(value, 32, VIEW_HEIGHT - selected.y - EDGE_PADDING),
                    })
                  }
                />
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#D6CBB8] bg-white p-6 text-center text-sm text-[#5C5B57]">
              Выберите стол на схеме или в списке, чтобы изменить его.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
