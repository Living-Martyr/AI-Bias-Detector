import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { CriterionScore } from '../types';

interface BiasRadarChartProps {
  scores: CriterionScore[];
  isDarkMode?: boolean;
}

const BiasRadarChart: React.FC<BiasRadarChartProps> = ({ scores, isDarkMode = false }) => {
  
  // Transform data for Recharts
  const data = scores.map(s => {
    let shortName = s.Criterion;
    if (s.Criterion.includes("Asymmetric")) shortName = "Coverage";
    if (s.Criterion.includes("Polarity")) shortName = "Neutrality";
    if (s.Criterion.includes("Unsupported")) shortName = "Evidence";
    if (s.Criterion.includes("Selective")) shortName = "Sourcing";

    return {
      subject: shortName,
      A: parseInt(s.Grade_Impact, 10) || 0,
      fullMark: 10,
    };
  });

  return (
    <div className="w-full h-[300px] bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 transition-colors">
      <h3 className="text-center text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Bias Dimensions (10 = Neutral)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="50%" data={data}>
          <PolarGrid stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }} 
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 10]} 
            tick={false} 
            axisLine={false} 
          />
          <Radar
            name="Neutrality Score"
            dataKey="A"
            stroke="#6366f1"
            strokeWidth={2}
            fill="#818cf8"
            fillOpacity={0.4}
          />
          <Tooltip 
            formatter={(value: number) => [`${value}/10`, 'Score']}
            contentStyle={{ 
              backgroundColor: isDarkMode ? '#1e293b' : '#fff', 
              borderRadius: '8px', 
              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', 
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              color: isDarkMode ? '#f1f5f9' : '#0f172a'
            }}
            itemStyle={{ color: isDarkMode ? '#f1f5f9' : '#0f172a' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BiasRadarChart;