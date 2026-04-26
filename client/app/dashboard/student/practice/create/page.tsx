'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Plus, Trash2, Code2, Sparkles } from 'lucide-react';
import { FloatingCard } from '@/components/dashboard/FloatingCard';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/dashboard/Toast';
import { motion } from 'framer-motion';

const DEFAULT_STARTER = {
  javascript: 'function solve() {\n  \n}',
  python: 'class Solution:\n    def solve(self):\n        pass',
  java: 'class Solution {\n    public void solve() {\n        \n    }\n}',
  cpp: 'class Solution {\npublic:\n    void solve() {\n        \n    }\n};',
  c: 'void solve() {\n  \n}'
};

export default function CreateProblemPage() {
  const router = useRouter();
  const toast = useToast();
  
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    difficulty: 'EASY',
    tags: '',
    description: '',
    constraints: '',
    starterCode: DEFAULT_STARTER,
  });

  const [activeLang, setActiveLang] = useState<keyof typeof DEFAULT_STARTER>('javascript');

  const [examples, setExamples] = useState([{ input: '', output: '', explanation: '' }]);
  const [testCases, setTestCases] = useState([{ input: '', expectedOutput: '' }]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStarterCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
     setFormData({ 
        ...formData, 
        starterCode: { ...formData.starterCode, [activeLang]: e.target.value }
     });
  };

  const handleAddExample = () => setExamples([...examples, { input: '', output: '', explanation: '' }]);
  const handleExampleChange = (index: number, field: string, value: string) => {
    const newExamples = [...examples];
    newExamples[index] = { ...newExamples[index], [field]: value };
    setExamples(newExamples);
  };
  const handleRemoveExample = (index: number) => setExamples(examples.filter((_, i) => i !== index));

  const handleAddTestCase = () => setTestCases([...testCases, { input: '', expectedOutput: '' }]);
  const handleTestCaseChange = (index: number, field: string, value: string) => {
    const newCases = [...testCases];
    newCases[index] = { ...newCases[index], [field]: value };
    setTestCases(newCases);
  };
  const handleRemoveTestCase = (index: number) => setTestCases(testCases.filter((_, i) => i !== index));

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) {
      toast("Please enter a prompt for the AI.", "error");
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch('/api/dashboard/practice/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });
      const data = await res.json();
      
      if (data.success && data.problem) {
         setFormData({
            title: data.problem.title || '',
            difficulty: data.problem.difficulty || 'MEDIUM',
            tags: Array.isArray(data.problem.tags) ? data.problem.tags.join(', ') : '',
            description: data.problem.description || '',
            constraints: data.problem.constraints || '',
            starterCode: data.problem.starterCode || DEFAULT_STARTER,
         });
         if (data.problem.examples) setExamples(data.problem.examples);
         if (data.problem.testCases) setTestCases(data.problem.testCases);
         
         toast("Problem generated successfully!", "success");
         setAiPrompt('');
      } else {
         toast(data.error || "Failed to generate problem", "error");
      }
    } catch (e: any) {
      toast("Communication error with AI server", "error");
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
        toast("Please fill in Title and Description.", "error");
        return;
    }
    setLoading(true);

    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        examples: examples.filter(ex => ex.input && ex.output),
        testCases: testCases.filter(tc => tc.input && tc.expectedOutput),
      };

      const res = await fetch('/api/dashboard/practice/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        toast('Problem created and saved to database!', 'success');
        router.push('/dashboard/student/practice');
      } else {
        toast(data.error || 'Failed to populate database.', 'error');
      }
    } catch (err: any) {
      toast('Failed to reach server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto flex flex-col h-full">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/dashboard/student/practice')} className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-secondary">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <Code2 className="text-purple-500 h-8 w-8" />
            Create Problem
          </h1>
        </div>
        <Button onClick={handleSubmit} disabled={loading} className="bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-2">
          {loading ? <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Save className="w-4 h-4" />}
          Save Problem
        </Button>
      </div>

      {/* AI Generate Prompt Area */}
      <FloatingCard className="p-4 mb-6 bg-purple-500/5 border-purple-500/20" gradientHover={false}>
         <div className="flex flex-col md:flex-row gap-4 items-center">
             <div className="flex-1 w-full">
                 <label className="text-sm font-bold text-purple-400 flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4" /> AI Problem Generator
                 </label>
                 <input 
                   disabled={aiLoading}
                   value={aiPrompt}
                   onChange={e => setAiPrompt(e.target.value)}
                   className="w-full bg-background border border-border rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500/50 outline-none text-sm placeholder:text-muted-foreground/50" 
                   placeholder="e.g. Create a medium difficulty problem about finding the lowest common ancestor in a Binary Search Tree..." 
                 />
             </div>
             <Button 
                onClick={handleAIGenerate} 
                disabled={aiLoading} 
                className="w-full md:w-auto mt-6 md:mt-7 bg-purple-600 hover:bg-purple-500 text-white font-bold"
             >
                {aiLoading ? "Generating..." : "Generate ✨"}
             </Button>
         </div>
      </FloatingCard>

      <FloatingCard className="p-6 md:p-8 mb-8" gradientHover={false}>
        <form className="space-y-8 text-sm">
          
          {/* Metadata Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-bold text-foreground">Problem Title <span className="text-red-500">*</span></label>
              <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500/50 outline-none" placeholder="e.g. Reverse Linked List" />
            </div>
            <div className="space-y-2">
              <label className="font-bold text-foreground">Difficulty</label>
              <select name="difficulty" value={formData.difficulty} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500/50 outline-none">
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="font-bold text-foreground">Tags (comma separated)</label>
              <input name="tags" value={formData.tags} onChange={handleChange} className="w-full bg-background border border-border rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500/50 outline-none" placeholder="e.g. Array, Math, Two Pointers" />
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="font-bold text-foreground flex justify-between items-end">
                Description (Markdown) <span className="text-red-500">*</span>
              </label>
              <textarea required name="description" value={formData.description} onChange={handleChange} rows={6} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500/50 outline-none font-mono text-xs" placeholder="Describe the problem here..." />
            </div>
            <div className="space-y-2">
              <label className="font-bold text-foreground">Constraints (Markdown)</label>
              <textarea name="constraints" value={formData.constraints} onChange={handleChange} rows={3} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500/50 outline-none font-mono text-xs" placeholder="- `1 <= nums.length <= 10^5`" />
            </div>
            
            {/* Multi-Lang Code Boilerplate */}
            <div className="space-y-2">
              <label className="font-bold text-foreground">Starter Code Boilerplates</label>
              <div className="flex overflow-x-auto bg-zinc-900 border border-border border-b-0 rounded-t-xl overflow-hidden p-1 gap-1">
                 {Object.keys(DEFAULT_STARTER).map((lang) => (
                    <button 
                      key={lang}
                      type="button"
                      onClick={() => setActiveLang(lang as keyof typeof DEFAULT_STARTER)}
                      className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${activeLang === lang ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                       {lang.toUpperCase()}
                    </button>
                 ))}
              </div>
              <textarea 
                value={formData.starterCode[activeLang] || ''} 
                onChange={handleStarterCodeChange} 
                rows={6} 
                className="w-full bg-zinc-950 text-zinc-300 border border-border rounded-b-xl px-4 py-3 outline-none font-mono text-xs" 
              />
            </div>
          </div>

          <hr className="border-border my-8" />

          {/* Examples Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Examples (for UI)</h3>
              <Button type="button" variant="outline" size="sm" onClick={handleAddExample} className="text-xs font-bold border-purple-500/30 text-purple-500 hover:bg-purple-500/10 dark:text-purple-400">
                <Plus className="w-4 h-4 mr-1" /> Add Example
              </Button>
            </div>
            <div className="space-y-4">
              {examples.map((ex, i) => (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} key={i} className="p-4 bg-secondary/50 rounded-xl border border-border relative group">
                  <button type="button" onClick={() => handleRemoveExample(i)} className="absolute top-2 right-2 p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                     <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-muted-foreground">Input</label>
                       <input value={ex.input} onChange={e => handleExampleChange(i, 'input', e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-1.5 focus:ring-1 focus:ring-purple-500/50 outline-none font-mono text-xs" placeholder='nums = [2,7], t = 9' />
                     </div>
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-muted-foreground">Output</label>
                       <input value={ex.output} onChange={e => handleExampleChange(i, 'output', e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-1.5 focus:ring-1 focus:ring-purple-500/50 outline-none font-mono text-xs" placeholder='[0,1]' />
                     </div>
                     <div className="space-y-2 md:col-span-2">
                       <label className="text-xs font-bold text-muted-foreground">Explanation (Optional)</label>
                       <input value={ex.explanation} onChange={e => handleExampleChange(i, 'explanation', e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-1.5 focus:ring-1 focus:ring-purple-500/50 outline-none text-xs" placeholder="Reasoning..." />
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <hr className="border-border my-8" />

          {/* Real Test Cases Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">Hidden Test Cases</h3>
                <p className="text-xs text-muted-foreground">Used during code execution submission natively.</p>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={handleAddTestCase} className="text-xs font-bold border-purple-500/30 text-purple-500 hover:bg-purple-500/10 dark:text-purple-400">
                <Plus className="w-4 h-4 mr-1" /> Add Test Case
              </Button>
            </div>
            <div className="space-y-4">
              {testCases.map((tc, i) => (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} key={i} className="p-4 bg-secondary/50 rounded-xl border border-border relative group flex flex-col md:flex-row gap-4 items-start">
                   <div className="flex-1 space-y-2 w-full">
                     <label className="text-xs font-bold text-muted-foreground flex justify-between">Input Format <span className="bg-background rounded px-1.5 border border-border">Case {i+1}</span></label>
                     <textarea rows={3} value={tc.input} onChange={e => handleTestCaseChange(i, 'input', e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-2 font-mono text-xs focus:ring-1 focus:ring-purple-500/50 outline-none" placeholder="[2,7,11,15]\n9" />
                   </div>
                   <div className="flex-1 space-y-2 w-full">
                     <label className="text-xs font-bold text-muted-foreground">Expected Output</label>
                     <textarea rows={3} value={tc.expectedOutput} onChange={e => handleTestCaseChange(i, 'expectedOutput', e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-2 font-mono text-xs focus:ring-1 focus:ring-purple-500/50 outline-none" placeholder="[0,1]" />
                   </div>
                   <div className="pt-6 shrink-0">
                     <button type="button" onClick={() => handleRemoveTestCase(i)} className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                       <Trash2 className="w-5 h-5" />
                     </button>
                   </div>
                </motion.div>
              ))}
            </div>
          </div>
        </form>
      </FloatingCard>
    </div>
  );
}
