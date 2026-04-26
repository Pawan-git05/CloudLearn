'use client';

import React, { useState, use } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ChevronRight, Code2, BrainCircuit, Play, CheckCircle,
  XCircle, RotateCcw, Sparkles, Trophy, BookOpen, Timer,
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link as LinkIcon, GitBranch, Binary,
  BarChart3, Settings
} from 'lucide-react';
import { getCourseById } from '@/lib/coursesData';

const ICON_MAP: Record<string, any> = {
  Blocks, Network, Cpu, Database, Box, Globe, Brain, Shield,
  Server, Cloud, FileCode, Link: LinkIcon, GitBranch, Binary,
  BarChart3, Settings,
};

// Mock coding problems
const CODING_PROBLEMS = [
  {
    id: 'p1', title: 'Two Sum', difficulty: 'Easy',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.',
    examples: [{ input: 'nums = [2,7,11,15], target = 9', output: '[0, 1]' }],
    starterCode: 'function twoSum(nums, target) {\n  // Write your code here\n  \n}',
  },
  {
    id: 'p2', title: 'Reverse Linked List', difficulty: 'Easy',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    examples: [{ input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }],
    starterCode: 'function reverseList(head) {\n  // Write your code here\n  \n}',
  },
  {
    id: 'p3', title: 'Longest Substring Without Repeating', difficulty: 'Medium',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    examples: [{ input: 's = "abcabcbb"', output: '3' }],
    starterCode: 'function lengthOfLongestSubstring(s) {\n  // Write your code here\n  \n}',
  },
];

// Mock quiz questions
const QUIZ_QUESTIONS = [
  {
    id: 'q1', question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct: 1,
  },
  {
    id: 'q2', question: 'Which data structure uses FIFO?',
    options: ['Stack', 'Queue', 'Tree', 'Graph'], correct: 1,
  },
  {
    id: 'q3', question: 'Which protocol operates at the Transport layer?',
    options: ['HTTP', 'IP', 'TCP', 'Ethernet'], correct: 2,
  },
  {
    id: 'q4', question: 'What does ACID stand for in databases?',
    options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Integration, Data', 'Application, Cache, Index, Database', 'None of the above'], correct: 0,
  },
  {
    id: 'q5', question: 'Which scheduling algorithm may cause starvation?',
    options: ['Round Robin', 'FCFS', 'Priority Scheduling', 'SJF'], correct: 2,
  },
];

const diffBadge: Record<string, string> = {
  Easy: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Hard: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
};

export default function PracticePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course = getCourseById(courseId);

  const isCoding = course?.type === 'coding';

  // Coding state
  const [selectedProblem, setSelectedProblem] = useState(CODING_PROBLEMS[0]);
  const [code, setCode] = useState(CODING_PROBLEMS[0].starterCode);
  const [output, setOutput] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  // Quiz state
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(QUIZ_QUESTIONS.length).fill(null));

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <div className="relative bg-background/60 backdrop-blur-2xl z-50"><Navbar /></div>
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <h1 className="text-3xl font-bold">Course not found</h1>
          <Link href="/courses" className="text-primary font-semibold hover:underline">← Back to courses</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = ICON_MAP[course.icon] || BookOpen;

  const handleRun = () => {
    setRunning(true);
    setOutput(null);
    setTimeout(() => {
      setOutput('✅ All test cases passed! (3/3)\n\nTest 1: [2,7,11,15], target=9 → [0,1] ✓\nTest 2: [3,2,4], target=6 → [1,2] ✓\nTest 3: [3,3], target=6 → [0,1] ✓\n\nRuntime: 4ms | Memory: 42.1 MB');
      setRunning(false);
    }, 1500);
  };

  const handleSelectProblem = (p: typeof CODING_PROBLEMS[0]) => {
    setSelectedProblem(p);
    setCode(p.starterCode);
    setOutput(null);
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = selectedAnswer;
    setAnswers(newAnswers);
    setShowResult(true);

    if (selectedAnswer === QUIZ_QUESTIONS[currentQ].correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(c => c + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizDone(false);
    setAnswers(new Array(QUIZ_QUESTIONS.length).fill(null));
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden selection:bg-red-500/30">
      <div className="fixed top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-red-500/8 blur-[130px] pointer-events-none z-0" />

      <div className="relative bg-background/60 backdrop-blur-2xl z-50">
        <Navbar />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-white/10 to-transparent opacity-80" />
      </div>

      <main className="flex-1 relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-8">
          <Link href={`/courses/${course.id}`} className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> {course.shortTitle}
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary">Practice</span>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
              {isCoding ? <Code2 className="w-6 h-6 text-white" /> : <BrainCircuit className="w-6 h-6 text-white" />}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                {isCoding ? 'Coding Practice' : 'Quiz & MCQ Practice'}
              </h1>
              <p className="text-sm text-muted-foreground">{course.title}</p>
            </div>
          </div>
        </motion.div>

        {/* CODING MODE */}
        {isCoding && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Problem List */}
            <div className="lg:col-span-3 space-y-2">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Problems</h3>
              {CODING_PROBLEMS.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleSelectProblem(p)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${selectedProblem.id === p.id ? 'bg-primary/5 border-primary/50 shadow-sm' : 'bg-white/60 dark:bg-zinc-900/60 border-border hover:border-primary/30'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-foreground">{p.title}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${diffBadge[p.difficulty]}`}>{p.difficulty}</span>
                </button>
              ))}
            </div>

            {/* Problem + Editor */}
            <div className="lg:col-span-9 space-y-4">
              {/* Problem description */}
              <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-bold">{selectedProblem.title}</h2>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded border ${diffBadge[selectedProblem.difficulty]}`}>{selectedProblem.difficulty}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{selectedProblem.description}</p>
                {selectedProblem.examples.map((ex, i) => (
                  <div key={i} className="bg-secondary/30 rounded-xl p-4 font-mono text-xs">
                    <p className="text-muted-foreground mb-1"><strong className="text-foreground">Input:</strong> {ex.input}</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Output:</strong> {ex.output}</p>
                  </div>
                ))}
              </div>

              {/* Code Editor */}
              <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800">
                <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
                  <span className="text-xs font-mono text-zinc-400">JavaScript</span>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>
                <textarea
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  className="w-full bg-transparent text-green-400 font-mono text-sm p-4 resize-none focus:outline-none min-h-[220px] leading-relaxed"
                  spellCheck={false}
                />
              </div>

              {/* Run button + output */}
              <div className="flex items-center gap-3">
                <button onClick={handleRun} disabled={running} className="h-11 px-6 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm flex items-center gap-2 transition-all disabled:opacity-50 shadow-lg shadow-green-600/20">
                  {running ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  {running ? 'Running...' : 'Run Code'}
                </button>
                <button onClick={() => { setCode(selectedProblem.starterCode); setOutput(null); }} className="h-11 px-5 rounded-xl border border-border bg-secondary/50 hover:bg-secondary font-semibold text-sm transition-all">
                  Reset
                </button>
              </div>

              {output && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-zinc-950 rounded-2xl p-4 border border-zinc-800">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Output</h4>
                  <pre className="text-sm font-mono text-green-400 whitespace-pre-wrap">{output}</pre>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* QUIZ MODE */}
        {!isCoding && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="max-w-2xl mx-auto">
            {!quizDone ? (
              <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-border rounded-2xl p-8">
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-bold text-muted-foreground">Question {currentQ + 1} of {QUIZ_QUESTIONS.length}</span>
                  <span className="text-sm font-bold text-primary flex items-center gap-1"><Trophy className="w-4 h-4" /> Score: {score}</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full mb-8 overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    animate={{ width: `${((currentQ + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <h2 className="text-xl font-bold mb-6">{QUIZ_QUESTIONS[currentQ].question}</h2>

                {/* Options */}
                <div className="space-y-3 mb-8">
                  {QUIZ_QUESTIONS[currentQ].options.map((opt, i) => {
                    let style = 'bg-secondary/30 border-border hover:border-primary/50 hover:bg-primary/5';
                    if (showResult) {
                      if (i === QUIZ_QUESTIONS[currentQ].correct) style = 'bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400';
                      else if (i === selectedAnswer && i !== QUIZ_QUESTIONS[currentQ].correct) style = 'bg-red-500/10 border-red-500/50 text-red-700 dark:text-red-400';
                      else style = 'bg-secondary/20 border-border opacity-50';
                    } else if (selectedAnswer === i) {
                      style = 'bg-primary/10 border-primary/50';
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => !showResult && setSelectedAnswer(i)}
                        disabled={showResult}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${style}`}
                      >
                        <span className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center text-sm font-bold shrink-0">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="text-sm font-medium">{opt}</span>
                        {showResult && i === QUIZ_QUESTIONS[currentQ].correct && <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />}
                        {showResult && i === selectedAnswer && i !== QUIZ_QUESTIONS[currentQ].correct && <XCircle className="w-5 h-5 text-red-500 ml-auto" />}
                      </button>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3">
                  {!showResult ? (
                    <button onClick={handleQuizSubmit} disabled={selectedAnswer === null} className="h-11 px-6 rounded-xl bg-primary text-primary-foreground font-bold text-sm transition-all disabled:opacity-40 hover:bg-primary/90">
                      Submit Answer
                    </button>
                  ) : (
                    <button onClick={handleNext} className="h-11 px-6 rounded-xl bg-primary text-primary-foreground font-bold text-sm transition-all hover:bg-primary/90 flex items-center gap-2">
                      {currentQ < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'See Results'} <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Quiz Results */
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-border rounded-2xl p-8 text-center">
                <Trophy className={`w-16 h-16 mx-auto mb-4 ${score >= QUIZ_QUESTIONS.length * 0.7 ? 'text-amber-500' : 'text-muted-foreground'}`} />
                <h2 className="text-3xl font-extrabold mb-2">
                  {score >= QUIZ_QUESTIONS.length * 0.7 ? '🎉 Great Job!' : 'Keep Practicing!'}
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  You scored <span className="text-primary font-bold">{score}</span> out of <span className="font-bold">{QUIZ_QUESTIONS.length}</span>
                </p>
                <div className="w-full max-w-xs mx-auto h-4 bg-secondary rounded-full mb-8 overflow-hidden">
                  <div className={`h-full rounded-full ${score >= QUIZ_QUESTIONS.length * 0.7 ? 'bg-green-500' : 'bg-amber-500'}`} style={{ width: `${(score / QUIZ_QUESTIONS.length) * 100}%` }} />
                </div>
                <div className="flex justify-center gap-3">
                  <button onClick={resetQuiz} className="h-11 px-6 rounded-xl bg-primary text-primary-foreground font-bold text-sm flex items-center gap-2">
                    <RotateCcw className="w-4 h-4" /> Retry Quiz
                  </button>
                  <Link href={`/courses/${course.id}`}>
                    <button className="h-11 px-6 rounded-xl border border-border bg-secondary/50 font-semibold text-sm">
                      Back to Course
                    </button>
                  </Link>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </main>

      <div className="relative z-50 bg-background border-t border-border">
        <Footer />
      </div>
    </div>
  );
}
