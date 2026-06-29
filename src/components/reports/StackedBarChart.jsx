import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Legend, ResponsiveContainer, LabelList,
} from 'recharts';
import { CATEGORY_COLORS, DEFAULT_CUSTOM_COLOR } from '../../constants/colors';

// Custom label rendered inside each bar segment.
// Shows CHF value + % when tall enough, % only when tight, nothing when too small.
function SegmentLabel({ x, y, width, height, value, index, data, categories }) {
  if (!value || height < 16) return null;

  const total = categories.reduce((sum, cat) => sum + (data[index]?.[cat] ?? 0), 0);
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  const cx = x + width / 2;
  const cy = y + height / 2;
  const valStr = value >= 1000
    ? `${(value / 1000).toFixed(1)}k`
    : Math.round(value).toString();

  const textProps = {
    textAnchor: 'middle',
    fill: 'white',
    stroke: 'rgba(0,0,0,0.65)',
    strokeWidth: 3,
    paintOrder: 'stroke fill',
  };

  if (height < 38) {
    return (
      <text x={cx} y={cy + 4} fontSize={8} fontWeight="700" {...textProps}>
        {pct}%
      </text>
    );
  }

  return (
    <g>
      <text x={cx} y={cy - 2} fontSize={8} fontWeight="700" {...textProps}>
        {valStr} CHF
      </text>
      <text x={cx} y={cy + 10} fontSize={8} fontWeight="600" {...textProps}>
        {pct}%
      </text>
    </g>
  );
}

export default function StackedBarChart({ data, onSegmentClick }) {
  const categories = [
    ...new Set(
      data.flatMap((d) => Object.keys(d).filter((k) => k !== 'month' && k !== 'monthIdx'))
    ),
  ];

  // Bar onClick receives (rowData, index, event) — rowData is the data entry for that bar.
  const handleBarClick = (category) => (rowData) => {
    if (!rowData) return;
    onSegmentClick?.({
      month: rowData.month,
      monthIdx: rowData.monthIdx ?? null,
      category,
    });
  };

  const yFormatter = (v) => {
    if (v === 0) return 'CHF 0';
    if (v >= 1000) return `CHF ${(v / 1000).toFixed(0)}k`;
    return `CHF ${v}`;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 16, bottom: 0 }} maxBarSize={100}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: '#9CA3AF', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#9CA3AF', fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={yFormatter}
          width={68}
        />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          formatter={(value) => <span style={{ color: '#9CA3AF' }}>{value}</span>}
        />
        {categories.map((cat) => (
          <Bar
            key={cat}
            dataKey={cat}
            stackId="a"
            fill={CATEGORY_COLORS[cat] ?? DEFAULT_CUSTOM_COLOR}
            radius={cat === categories[categories.length - 1] ? [4, 4, 0, 0] : [0, 0, 0, 0]}
            cursor="pointer"
            onClick={handleBarClick(cat)}
          >
            <LabelList
              dataKey={cat}
              content={(props) => (
                <SegmentLabel {...props} data={data} categories={categories} />
              )}
            />
          </Bar>
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
