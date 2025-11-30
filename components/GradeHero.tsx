import React from 'react';
import { OverallBiasGrade } from '../types';

interface GradeHeroProps {
  data: OverallBiasGrade;
}

const GradeHero: React.FC<GradeHeroProps> = ({ data }) => {
  let displayGrade = '?';
  const gradeStr = data.Calculated_Grade.trim();
  
  // Try to find a leading number first (e.g. "8", "8.5")
  const numMatch = gradeStr.match(/^(\d+(\.\d+)?)/);
  
  // Try to find a leading letter (A-F)
  const letterMatch = gradeStr.match(/^([A-F])/i);

  if (numMatch) {
    displayGrade = numMatch[1];
  } else if (letterMatch) {
    displayGrade = letterMatch[1].toUpperCase();
  }
  
  // Default Colors (Gray)
  let colorClass = 'text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800';
  let titleColor = 'text-gray-800 dark:text-gray-200';
  
  // Determine color based on grade
  const numericScore = parseFloat(displayGrade);
  const isNumber = !isNaN(numericScore);

  // Helper for applying colors
  const setColors = (variant: 'emerald' | 'amber' | 'rose') => {
      if (variant === 'emerald') {
          colorClass = 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20';
          titleColor = 'text-emerald-900 dark:text-emerald-400';
      } else if (variant === 'amber') {
          colorClass = 'text-amber-500 dark:text-amber-400 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20';
          titleColor = 'text-amber-900 dark:text-amber-400';
      } else {
          colorClass = 'text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20';
          titleColor = 'text-rose-900 dark:text-rose-400';
      }
  };

  if (isNumber) {
     if (numericScore >= 8) {
        setColors('emerald');
     } else if (numericScore >= 5) {
        setColors('amber');
     } else {
        setColors('rose');
     }
  } else {
      // It's likely a letter
      const letter = displayGrade; // already uppercased if matched
      if (['A', 'B'].includes(letter)) {
        setColors('emerald');
      } else if (['C', 'D'].includes(letter)) {
        setColors('amber');
      } else if (['F', 'E'].includes(letter)) {
        setColors('rose');
      }
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 mb-8 transition-colors">
      <h2 className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Overall Audit Grade</h2>
      
      <div className={`relative flex items-center justify-center w-32 h-32 rounded-full border-4 ${colorClass} mb-6 transition-colors`}>
        <span className="text-6xl font-bold">{displayGrade}</span>
      </div>

      <h3 className={`text-xl font-bold mb-2 ${titleColor} transition-colors`}>{data.Calculated_Grade}</h3>
      <p className="text-slate-600 dark:text-slate-300 text-center max-w-2xl leading-relaxed transition-colors">
        {data.Final_Justification}
      </p>
    </div>
  );
};

export default GradeHero;