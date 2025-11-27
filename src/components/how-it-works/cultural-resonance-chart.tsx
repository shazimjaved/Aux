"use client";

import { useTheme } from 'next-themes';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

const data = [
  { name: 'Jan', 'Synthwave': 4000, 'Cyberpunk': 2400, 'Lofi': 1800 },
  { name: 'Feb', 'Synthwave': 3000, 'Cyberpunk': 1398, 'Lofi': 2210 },
  { name: 'Mar', 'Synthwave': 5500, 'Cyberpunk': 6800, 'Lofi': 2290 },
  { name: 'Apr', 'Synthwave': 2780, 'Cyberpunk': 3908, 'Lofi': 2000 },
  { name: 'May', 'Synthwave': 1890, 'Cyberpunk': 4800, 'Lofi': 2181 },
  { name: 'Jun', 'Synthwave': 2390, 'Cyberpunk': 3800, 'Lofi': 2500 },
  { name: 'Jul', 'Synthwave': 4490, 'Cyberpunk': 4300, 'Lofi': 2100 },
];

export function CulturalResonanceChart() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const colors = {
        synthwave: '#9900ff',
        cyberpunk: '#3dcc13',
        lofi: 'hsl(260 80% 70%)',
        grid: 'rgba(255, 255, 255, 0.1)',
        text: 'rgba(255, 255, 255, 0.7)'
    };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
        <XAxis dataKey="name" stroke={colors.text} />
        <YAxis stroke={colors.text} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(10, 10, 15, 0.8)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(4px)',
          }}
        />
        <Legend wrapperStyle={{ color: colors.text }}/>
        <Bar dataKey="Synthwave" fill={colors.synthwave} stackId="a" />
        <Bar dataKey="Cyberpunk" fill={colors.cyberpunk} stackId="a" />
        <Bar dataKey="Lofi" fill={colors.lofi} stackId="a" />
      </BarChart>
    </ResponsiveContainer>
  );
}
