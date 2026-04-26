'use client';

import { useState, useEffect } from "react";
import { Play, Send, TerminalSquare, CheckCircle2, AlertCircle, Clock, Database, ChevronDown, Plus } from "lucide-react";
import { useToast } from "@/components/dashboard/Toast";
import { motion, AnimatePresence } from "framer-motion";

const DEFAULT_TEMPLATES = {
  javascript: "function solve() {\n  \n}",
  python: "class Solution:\n    def solve(self):\n        pass",
  cpp: "class Solution {\npublic:\n    void solve() {\n        \n    }\n};",
  java: "class Solution {\n    public void solve() {\n        \n    }\n}",
  c: "void solve() {\n  \n}"
};

type Language = keyof typeof DEFAULT_TEMPLATES;

export default function CodeEditor({ problemId, starterCode = "" }: { problemId: string, starterCode?: string }) {
  // Parse starterCode which might be a JSON object string (multi-language support)
  const [templates, setTemplates] = useState<Record<Language, string>>(DEFAULT_TEMPLATES);
  const [activeLang, setActiveLang] = useState<Language>('javascript');
  const [codes, setCodes] = useState<Record<Language, string>>(DEFAULT_TEMPLATES);

  useEffect(() => {
    try {
      if (starterCode.startsWith('{')) {
         const parsed = JSON.parse(starterCode);
         setTemplates({...DEFAULT_TEMPLATES, ...parsed});
         setCodes({...DEFAULT_TEMPLATES, ...parsed});
      } else if (starterCode) {
         setTemplates({...DEFAULT_TEMPLATES, javascript: starterCode});
         setCodes({...DEFAULT_TEMPLATES, javascript: starterCode});
      }
    } catch {
       // fallback
       if (starterCode) {
          setTemplates({...DEFAULT_TEMPLATES, javascript: starterCode});
          setCodes({...DEFAULT_TEMPLATES, javascript: starterCode});
       }
    }
  }, [starterCode]);

  const [result, setResult] = useState<any>(null);
  const [status, setStatus] = useState<'IDLE'|'RUNNING'|'SUBMITTING'>('IDLE');
  const [activeTab, setActiveTab] = useState<'TEST_CASES'|'RESULT'>('TEST_CASES');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  
  const toast = useToast();

  const handleExecution = async (isSubmit: boolean) => {
    setStatus(isSubmit ? 'SUBMITTING' : 'RUNNING');
    setActiveTab('RESULT');
    
    try {
      const res = await fetch(`/api/code/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
           code: codes[activeLang], 
           language: activeLang, 
           problemId, 
           userId: "c769a917-010f-444c-b009-e8d16ed72ac0", 
           isSubmit 
        }),
      });
      const data = await res.json();
      setResult(data);
      
      if (isSubmit) {
         if (data.status === 'Passed') toast('Accepted!', 'success');
         else toast(data.status, 'error');
      } else {
         toast('Execution completed', 'info');
      }
    } catch (e) {
      toast("Execution failed to connect to server.", "error");
      setResult({ status: "Runtime Error", errorLog: "Network or Server Error" });
    } finally {
      setStatus('IDLE');
    }
  };

  const handleLangChange = (lang: Language) => {
      setActiveLang(lang);
      setLangMenuOpen(false);
      toast(`Switched language to ${lang.toUpperCase()}`, 'info');
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-300">
      
      {/* Editor Header */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-white/10 shrink-0 bg-zinc-900/50">
        <div className="flex items-center gap-3">
           <TerminalSquare className="w-5 h-5 text-purple-400" />
           <span className="text-sm font-bold text-zinc-300 hidden sm:block">Solution Editor</span>
        </div>
        <div className="flex items-center gap-2 relative">
            <button 
               onClick={() => setLangMenuOpen(!langMenuOpen)}
               className="flex items-center gap-2 text-xs font-bold bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-lg text-zinc-300 cursor-pointer hover:bg-zinc-700 hover:text-white transition-colors"
            >
                {activeLang.toUpperCase()} <ChevronDown className="w-3 h-3" />
            </button>
            {langMenuOpen && (
               <div className="absolute top-full mt-2 w-32 right-0 bg-zinc-800 border border-white/10 rounded-xl shadow-xl shadow-black overflow-hidden z-50">
                  {(Object.keys(DEFAULT_TEMPLATES) as Language[]).map(lang => (
                     <button
                        key={lang}
                        onClick={() => handleLangChange(lang)}
                        className={`w-full text-left px-4 py-2 text-xs font-bold hover:bg-zinc-700 transition-colors ${activeLang === lang ? 'text-purple-400' : 'text-zinc-300'}`}
                     >
                        {lang.toUpperCase()}
                     </button>
                  ))}
               </div>
            )}
        </div>
      </div>

      {/* Actual Coding Area */}
      <div className="flex-1 relative min-h-[300px]">
        {/* Simple Line Numbers Mock */}
        <div className="absolute left-0 top-0 bottom-0 w-10 bg-zinc-900 border-r border-white/5 flex flex-col items-end py-4 pr-2 text-xs text-zinc-600 font-mono select-none">
           {codes[activeLang].split('\\n').map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        
        <textarea
          value={codes[activeLang]}
          onChange={(e) => setCodes({ ...codes, [activeLang]: e.target.value })}
          spellCheck={false}
          className="w-full h-full p-4 pl-14 font-mono text-sm bg-transparent text-purple-200 resize-none focus:outline-none placeholder:text-zinc-700 leading-relaxed"
          placeholder={`// Write your ${activeLang} solution here...`}
        />
      </div>

      {/* Bottom Panel (Test Cases / Results) */}
      <div className="h-64 border-t border-white/10 bg-zinc-900/80 flex flex-col shrink-0">
          
          {/* Panel Tabs */}
          <div className="flex px-2 pt-2 border-b border-white/5 bg-zinc-950/50">
             <button onClick={() => setActiveTab('TEST_CASES')} className={`px-4 py-2 text-xs font-bold flex items-center gap-2 -mb-px border-b-2 ${activeTab === 'TEST_CASES' ? 'border-purple-500 text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300 overflow-hidden'}`}>
                <CheckCircle2 className="w-3 h-3" /> Test Cases
             </button>
             <button onClick={() => setActiveTab('RESULT')} className={`px-4 py-2 text-xs font-bold flex items-center gap-2 -mb-px border-b-2 ${activeTab === 'RESULT' ? 'border-purple-500 text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}>
                <TerminalSquare className="w-3 h-3" /> Execution Result
             </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto p-4 relative">
             {status !== 'IDLE' && (
                <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center gap-3">
                   <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                   <div className="text-xs font-bold text-purple-400 uppercase tracking-widest">{status === 'RUNNING' ? 'Compiling & Running...' : 'Evaluating Submissions...'}</div>
                </div>
             )}

             {activeTab === 'TEST_CASES' && (
                <div className="text-sm text-zinc-400 h-full flex flex-col items-center justify-center">
                    <Database className="w-8 h-8 text-zinc-700 mb-2" />
                    <p>Test cases load automatically from the server.</p>
                    <p className="text-xs text-zinc-600 mt-1">Ready to execute.</p>
                </div>
             )}

             {activeTab === 'RESULT' && !result && (
                <div className="text-sm text-zinc-400 h-full flex flex-col items-center justify-center">
                    <p>Click Run Code or Submit to view results here.</p>
                </div>
             )}

             {activeTab === 'RESULT' && result && (
                <div className="space-y-4">
                   <div className="flex items-center gap-3">
                      <h3 className={`text-xl font-bold ${result.status === 'Passed' ? 'text-green-500' : 'text-red-500'}`}>
                         {result.status === 'Passed' ? 'Accepted' : result.status}
                      </h3>
                      {result.runtimeMs && (
                         <div className="flex gap-3 text-xs font-mono text-zinc-500 ml-auto">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {result.runtimeMs}ms</span>
                            <span className="flex items-center gap-1"><Database className="w-3 h-3" /> {(result.memoryKb / 1024).toFixed(1)}MB</span>
                         </div>
                      )}
                   </div>

                   <div className="text-sm text-zinc-300 bg-black/30 p-3 rounded-lg border border-white/5">
                       {result.status === 'Passed' ? (
                          <div className="text-green-400/80 font-mono text-xs">Successfully passed {result.passedCount}/{result.totalCount} test cases.</div>
                       ) : (
                          <>
                             {result.errorLog ? (
                                <div className="text-red-400 font-mono text-xs whitespace-pre-wrap">{result.errorLog}</div>
                             ) : (
                                <div className="space-y-3 font-mono text-xs">
                                   <div>
                                      <div className="text-zinc-500 mb-1">Input:</div>
                                      <div className="bg-zinc-950 p-2 rounded text-zinc-300">{result.failedCase?.input}</div>
                                   </div>
                                   <div>
                                      <div className="text-zinc-500 mb-1">Expected Output:</div>
                                      <div className="bg-zinc-950 p-2 rounded text-green-400">{result.failedCase?.expected}</div>
                                   </div>
                                   <div>
                                      <div className="text-zinc-500 mb-1">Actual Output:</div>
                                      <div className="bg-zinc-950 p-2 rounded text-red-400">{result.failedCase?.actual}</div>
                                   </div>
                                </div>
                             )}
                          </>
                       )}
                   </div>
                </div>
             )}
          </div>

          {/* Action Bar */}
          <div className="p-3 border-t border-white/5 flex justify-end gap-3 shrink-0">
             <button 
               onClick={() => handleExecution(false)}
               disabled={status !== 'IDLE'}
               className="px-5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm font-bold text-zinc-200 transition-colors flex items-center gap-2"
             >
                <Play className="w-4 h-4 fill-current" /> Run Code
             </button>
             <button 
               onClick={() => handleExecution(true)}
               disabled={status !== 'IDLE'}
               className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-bold text-white transition-colors flex items-center gap-2 shadow-lg shadow-purple-600/20"
             >
                <Send className="w-4 h-4" /> Submit
             </button>
          </div>
      </div>
    </div>
  );
}
