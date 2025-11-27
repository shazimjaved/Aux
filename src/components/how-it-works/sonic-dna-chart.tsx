
"use client"

import { useEffect, useState } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const initialData = [
  { subject: 'Melody', A: 0, fullMark: 150 },
  { subject: 'Rhythm', A: 0, fullMark: 150 },
  { subject: 'Timbre', A: 0, fullMark: 150 },
  { subject: 'Harmony', A: 0, fullMark: 150 },
  { subject: 'Structure', A: 0, fullMark: 150 },
  { subject: 'Texture', A: 0, fullMark: 150 },
];

const finalData = [
  { subject: 'Melody', A: 120, fullMark: 150 },
  { subject: 'Rhythm', A: 98, fullMark: 150 },
  { subject: 'Timbre', A: 86, fullMark: 150 },
  { subject: 'Harmony', A: 130, fullMark: 150 },
  { subject: 'Structure', A: 85, fullMark: 150 },
  { subject: 'Texture', A: 110, fullMark: 150 },
];

export function SonicDnaChart() {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        const timer = setTimeout(() => {
            setData(finalData);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const purpleColor = '#9900ff';
    const greenColor = '#3dcc13';

    return (
        <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <defs>
                    <radialGradient id="dnaGradient">
                        <stop offset="5%" stopColor={purpleColor} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={greenColor} stopOpacity={0.4}/>
                    </radialGradient>
                </defs>
                <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255, 255, 255, 0.7)', fontSize: 14 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar 
                    name="Sonic DNA" 
                    dataKey="A" 
                    stroke={purpleColor}
                    fill="url(#dnaGradient)" 
                    strokeWidth={2}
                    animationDuration={1500}
                />
            </RadarChart>
        </ResponsiveContainer>
    );
}
