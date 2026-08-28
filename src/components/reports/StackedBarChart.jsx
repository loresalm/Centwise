import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Legend, ResponsiveContainer,
} from 'recharts';
import { DEFAULT_CUSTOM_COLOR, colors, componentColors } from '../../constants/colors';
import { reportLayout } from '../../constants/layout';

export default function StackedBarChart({ data, onSegmentClick, categoryColors = {} }) {
  const categories = [
    ...new Set(
      data.flatMap((d) => Object.keys(d).filter((k) => k !== 'month' && k !== 'monthIdx'))
    ),
  ];

  // Bar onClick receives (rowData, index, event) — rowData is the data entry for that bar.
  // All segments of a stacked bar share the same rowData, so any segment click selects the whole month.
  const handleBarClick = (rowData) => {
    if (!rowData) return;
    onSegmentClick?.({
      month: rowData.month,
      monthIdx: rowData.monthIdx ?? null,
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
        <CartesianGrid strokeDasharray="0" stroke={colors.bg.tertiary} vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: componentColors.ER_axis_text, fontSize: reportLayout.axisFontSize }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: componentColors.ER_axis_text, fontSize: reportLayout.axisFontSize }}
          axisLine={false}
          tickLine={false}
          tickFormatter={yFormatter}
          width={68}
        />
        <Legend
          wrapperStyle={{ fontSize: reportLayout.axisFontSize, paddingTop: 12 }}
          formatter={(value) => <span style={{ color: componentColors.ER_first_text }}>{value}</span>}
        />
        {categories.map((cat) => {
          const fillColor = categoryColors[cat] ?? DEFAULT_CUSTOM_COLOR;
          return (
            <Bar
              key={cat}
              dataKey={cat}
              stackId="a"
              fill={fillColor}
              radius={0}
              isAnimationActive={false}
              cursor="pointer"
              onClick={handleBarClick}
            />
          );
        })}
      </BarChart>
    </ResponsiveContainer>
  );
}
