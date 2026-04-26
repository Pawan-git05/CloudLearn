import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Mock Data for frontend building
const MOCK_COURSES = [
  { id: '1', title: 'Advanced Data Structures', progress: 75, nextLesson: 'Trees & Graphs', instructor: 'Dr. Smith', thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80' },
  { id: '2', title: 'Full Stack with Next.js', progress: 30, nextLesson: 'React Server Components', instructor: 'Sarah J.', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80' },
  { id: '3', title: 'Machine Learning Basics', progress: 0, nextLesson: 'Linear Regression', instructor: 'Andrew N.', thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500&q=80' },
];

const MOCK_ASSIGNMENTS = [
  { id: 'a1', title: 'Build a REST API', course: 'Full Stack with Next.js', deadline: '2026-04-20T23:59:00Z', status: 'PENDING' },
  { id: 'a2', title: 'Implement Dijkstra Algorithm', course: 'Advanced Data Structures', deadline: '2026-04-18T23:59:00Z', status: 'SUBMITTED' },
  { id: 'a3', title: 'Neural Network from Scratch', course: 'Machine Learning Basics', deadline: '2026-04-25T23:59:00Z', status: 'PENDING' },
];

const MOCK_PRACTICE_PROBLEMS = [
  { id: 'p1', title: 'Two Sum', difficulty: 'EASY', tags: ['Array', 'Hash Table'], status: 'SOLVED' },
  { id: 'p2', title: 'Valid Parentheses', difficulty: 'EASY', tags: ['String', 'Stack'], status: 'UNSOLVED' },
  { id: 'p3', title: 'Merge K Sorted Lists', difficulty: 'HARD', tags: ['Linked List', 'Divide and Conquer'], status: 'UNSOLVED' },
  { id: 'p4', title: 'Coin Change', difficulty: 'MEDIUM', tags: ['Dynamic Programming'], status: 'ATTEMPTED' },
];

const MOCK_LECTURES = [
  { id: 'l1', title: 'Introduction to Next.js', course: 'Full Stack with Next.js', duration: '45 mins', completed: true },
  { id: 'l2', title: 'Routing in Next.js', course: 'Full Stack with Next.js', duration: '55 mins', completed: false },
  { id: 'l3', title: 'Graphs and Trees Overview', course: 'Advanced Data Structures', duration: '60 mins', completed: true },
];

const MOCK_NOTES = [
  { id: 'n1', title: 'Graph Traversals Refresher', course: 'Advanced Data Structures', type: 'PDF', size: '1.2 MB', date: '2026-04-10' },
  { id: 'n2', title: 'React Hooks Cheat Sheet', course: 'Full Stack with Next.js', type: 'PDF', size: '0.8 MB', date: '2026-04-12' },
];

const MOCK_STATS = {
  enrolled: 3,
  completed: 12,
  assignmentsDue: 2,
  problemsSolved: 45,
  overallProgress: 68,
  learningHours: 124,
};

// 1. Dashboard Overview
router.get('/student/:userId', (req, res) => {
  res.json({
    stats: MOCK_STATS,
    recentActivity: [
      { id: 1, type: 'assignment', desc: 'Submitted Dijkstra Algorithm', time: '2 hours ago' },
      { id: 2, type: 'course', desc: 'Completed "Introduction to Next.js"', time: '1 day ago' },
      { id: 3, type: 'practice', desc: 'Solved "Two Sum"', time: '2 days ago' },
    ],
    inProgressCourses: MOCK_COURSES.filter(c => c.progress > 0),
  });
});

// 2. Courses
router.get('/courses/:userId', (req, res) => {
  res.json({ courses: MOCK_COURSES });
});

// 3. Assignments
router.get('/assignments/:userId', (req, res) => {
  res.json({ assignments: MOCK_ASSIGNMENTS });
});

// 4. Practice Problems Catalog
router.get('/practice/:userId', async (req, res) => {
  const { difficulty } = req.query;
  const userId = req.params.userId;
  
  try {
    let whereClause = {};
    if (difficulty && difficulty !== 'ALL') {
      whereClause = { difficulty: { equals: String(difficulty), mode: 'insensitive' } };
    }
    
    const problems = await prisma.codingProblem.findMany({
      where: whereClause,
      select: { id: true, title: true, difficulty: true }
    });

    const attempts = await prisma.practiceProblemAttempt.findMany({
      where: { userId }
    });

    const problemsWithStatus = problems.map(p => {
       const userAttempts = attempts.filter((a: any) => a.problemId === p.id);
       const isSolved = userAttempts.some((a: any) => a.status === 'SOLVED');
       const hasAttempted = userAttempts.length > 0;
       
       return {
          ...p,
          status: isSolved ? 'SOLVED' : (hasAttempted ? 'ATTEMPTED' : 'UNSOLVED')
       };
    });

    res.json({ problems: problemsWithStatus });
  } catch(error) {
    res.status(500).json({ error: 'Failed to fetch problems' });
  }
});

// Single Problem Details for Editor
router.get('/practice/problem/:problemId', async (req, res) => {
    try {
        const problem = await prisma.codingProblem.findUnique({
             where: { id: req.params.problemId },
             select: {
                 id: true, title: true, difficulty: true, description: true, constraints: true, examples: true, starterCode: true 
             }
        });
        
        if (!problem) return res.status(404).json({ error: "Not found" });
        res.json({ problem });
    } catch(err) { 
        res.status(500).json({error: "Failed to fetch problem details"}); 
    }
});

// 5. Lectures
router.get('/lectures/:userId', (req, res) => {
  res.json({ lectures: MOCK_LECTURES });
});

// 6. Notes
router.get('/notes/:userId', (req, res) => {
  res.json({ notes: MOCK_NOTES });
});

// 7. Progress Details
router.get('/progress/:userId', (req, res) => {
  res.json({
    completionRate: 68,
    skills: [
      { name: 'JavaScript', value: 85 },
      { name: 'Python', value: 60 },
      { name: 'Data Structures', value: 70 },
      { name: 'React', value: 90 },
    ],
    weeklyActivity: [
      { day: 'Mon', hours: 2 },
      { day: 'Tue', hours: 3 },
      { day: 'Wed', hours: 1 },
      { day: 'Thu', hours: 4 },
      { day: 'Fri', hours: 2 },
      { day: 'Sat', hours: 5 },
      { day: 'Sun', hours: 3 },
    ]
  });
});

export default router;
