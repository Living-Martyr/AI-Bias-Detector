import React from 'react';
import { CriterionScore } from '../types';

interface ScoreCardProps {
  scoreData: CriterionScore;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ scoreData }) => {
  const score = parseInt(scoreData.Grade_Impact, 10);
  
  let barColor = 'bg-slate-500 dark:bg-slate-400';
  let badgeColor = 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';

  if (score >= 8) {
    barColor = 'bg-emerald-500 dark:bg-emerald-500';
    badgeColor = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
  } else if (score >= 5) {
    barColor = 'bg-amber-400 dark:bg-amber-500';
    badgeColor = 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300';
  } else {
    barColor = 'bg-rose-500 dark:bg-rose-600';
    badgeColor = 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300';
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full transition-colors">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 flex-1 pr-4">{scoreData.Criterion}</h4>
        <span className={`px-2 py-1 rounded text-xs font-bold ${badgeColor} whitespace-nowrap transition-colors`}>
          Score: {scoreData.Grade_Impact}/10
        </span>
      </div>
      
      {/* Progress Bar Visual */}
      <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mb-4 transition-colors">
        <div 
          className={`h-2 rounded-full ${barColor} transition-all duration-500`} 
          style={{ width: `${(score / 10) * 100}%` }}
        ></div>
      </div>

      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-grow transition-colors">
        {scoreData.Finding}
      </p>
    </div>
  );
};

export default ScoreCard;