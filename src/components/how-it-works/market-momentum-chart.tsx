
"use client";

import { useTheme } from 'next-themes';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'T-6h', velocity: 20, sentiment: 30 },
  { name: 'T-5h', velocity: 40, sentiment: 45 },
  { name: 'T-4h', velocity: 35, sentiment: 40 },
  { name: 'T-3h', velocity: 60, sentiment: 70 },
  { name: 'T-2h', velocity: 80, sentiment: 90 },
  { name: 'T-1h', velocity: 75, sentiment: 85 },
  { name: 'Now', velocity: 95, sentiment: 98 },
];

export function MarketMomentumChart() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const colors = {
        velocity: '#9900ff',
        sentiment: '#3dcc13',
        grid: 'rgba(255, 255, 255, 0.1)',
        text: 'rgba(255, 255, 255, 0.7)'
    };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
        <XAxis dataKey="name" stroke={colors.text} />
        <YAxis stroke={colors.text} yAxisId="left" />
        <YAxis stroke={colors.text} yAxisId="right" orientation="right" />
        <Tooltip 
            contentStyle={{
                backgroundColor: 'rgba(10, 10, 15, 0.8)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(4px)',
            }}
        />
        <Legend wrapperStyle={{ color: colors.text }} />
        <Line yAxisId="left" type="monotone" dataKey="velocity" stroke={colors.velocity} strokeWidth={2} activeDot={{ r: 8, fill: colors.velocity, stroke: '#fff', strokeWidth: 2 }} dot={{ stroke: colors.velocity, strokeWidth: 2, r: 4 }} />
        <Line yAxisId="right" type="monotone" dataKey="sentiment" stroke={colors.sentiment} strokeWidth={2} activeDot={{ r: 8, fill: colors.sentiment, stroke: '#fff', strokeWidth: 2 }} dot={{ stroke: colors.sentiment, strokeWidth: 2, r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
