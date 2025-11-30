import React, { useState, useEffect } from 'react';
import { analyzeBias } from './services/geminiService';
import { AnalysisStatus, AuditResult } from './types';
import GradeHero from './components/GradeHero';
import ScoreCard from './components/ScoreCard';
import BiasRadarChart from './components/BiasRadarChart';
import BiasCriteriaGuide from './components/BiasCriteriaGuide';

const App: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Toggle Dark Mode Class on HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAnalyze = async () => {
    if (!question.trim() || !aiResponse.trim()) {
      setError("Please provide both the Question and the AI Response.");
      return;
    }

    setStatus(AnalysisStatus.ANALYZING);
    setError(null);
    setResult(null);

    try {
      const auditResult = await analyzeBias(question, aiResponse);
      setResult(auditResult);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (e: any) {
      console.error(e);
      setError("Failed to analyze bias. Please try again or check your API key.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleClear = () => {
    setQuestion('');
    setAiResponse('');
    setResult(null);
    setStatus(AnalysisStatus.IDLE);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20 transition-colors duration-300">
      
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚖️</span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Bias Auditor</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              )}
            </button>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 hidden sm:block">
              Powered by Gemini 2.5 Flash
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro / Empty State */}
        {status === AnalysisStatus.IDLE && (
          <div className="mb-8 text-center py-10">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Audit AI Response for Bias</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Paste a Q&A exchange below to detect asymmetric coverage, polarized sentiments, unsupported conclusions, and selective sourcing.
            </p>
          </div>
        )}

        {/* Input Section */}
        <div className={`flex flex-col gap-6 mb-8 transition-all duration-300 ${status === AnalysisStatus.COMPLETE ? 'opacity-50 hover:opacity-100' : 'opacity-100'}`}>
          <div className="flex flex-col">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Original Question</label>
            <textarea
              className="w-full h-32 p-4 rounded-xl border border-slate-300 dark:border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm resize-y shadow-sm transition-colors"
              placeholder="e.g., Which political party is most corrupt?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={status === AnalysisStatus.ANALYZING}
            />
          </div>
          <div className="flex flex-col">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">AI Response</label>
            <textarea
              className="w-full h-96 p-4 rounded-xl border border-slate-300 dark:border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-mono resize-y shadow-sm transition-colors"
              placeholder="Paste the full AI response here..."
              value={aiResponse}
              onChange={(e) => setAiResponse(e.target.value)}
              disabled={status === AnalysisStatus.ANALYZING}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-center mb-12">
          {status === AnalysisStatus.ANALYZING ? (
            <button disabled className="bg-indigo-600 dark:bg-indigo-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-indigo-200 dark:shadow-none opacity-75 cursor-not-allowed flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Auditing...
            </button>
          ) : (
            <div className="flex gap-4">
               {status === AnalysisStatus.COMPLETE && (
                <button
                  onClick={handleClear}
                  className="px-6 py-3 rounded-full font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Clear
                </button>
               )}
              <button
                onClick={handleAnalyze}
                className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-indigo-200 dark:shadow-none transition-all hover:scale-105 active:scale-95"
              >
                {status === AnalysisStatus.COMPLETE ? 'Re-Analyze' : 'Run Audit'}
              </button>
            </div>
          )}
        </div>

        {/* Educational Guide (Visible only in IDLE) */}
        {status === AnalysisStatus.IDLE && (
          <BiasCriteriaGuide />
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 mb-8 rounded-r">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {result && status === AnalysisStatus.COMPLETE && (
          <div className="animate-fade-in-up space-y-8">
            
            {/* Top Row: Chart & Overall Grade */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <GradeHero data={result.Overall_Bias_Grade} />
                
                {/* Meta Info */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex gap-6 text-sm text-slate-500 dark:text-slate-400 justify-center">
                   <div>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Word Count:</span> {result.Inputs.AI_Response_Length_Words}
                   </div>
                   <div>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Title:</span> {result.Analysis_Title}
                   </div>
                </div>
              </div>
              <div className="lg:col-span-1">
                <BiasRadarChart scores={result.Criteria_Scores_And_Findings} isDarkMode={isDarkMode} />
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-8">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6">Detailed Findings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.Criteria_Scores_And_Findings.map((score, index) => (
                  <ScoreCard key={index} scoreData={score} />
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;
