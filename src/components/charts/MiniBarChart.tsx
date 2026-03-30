import { BarChart, Bar, ResponsiveContainer, Cell, YAxis, ReferenceLine } from 'recharts';

interface MiniBarChartProps {
  data: number[];
  height?: number;
  labels?: string[];
  positiveColor?: string;
  negativeColor?: string;
}

const DEFAULT_LABELS = ['Tech', 'Health', 'Finl', 'Indu', 'Cons', 'Util', 'Matl', 'Engy'];

export function MiniBarChart({
  data,
  height = 80,
  labels,
  positiveColor = '#6c8cff',
  negativeColor = '#ef4444',
}: MiniBarChartProps) {
  const barLabels = labels ?? DEFAULT_LABELS;
  const chartData = data.map((v, i) => ({ name: barLabels[i] ?? `${i}`, v }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <YAxis hide />
          <ReferenceLine y={0} stroke="#404040" strokeWidth={1} />
          <Bar dataKey="v" radius={[2, 2, 0, 0]} isAnimationActive={false}>
            {chartData.map((entry, idx) => (
              <Cell
                key={idx}
                fill={entry.v >= 0 ? positiveColor : negativeColor}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
