import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// 1. Role Switching
router.post('/role/switch', async (req, res) => {
  try {
    const { userId, newRole } = req.body;
    
    if (!['STUDENT', 'INSTRUCTOR'].includes(newRole)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role: newRole }
    });

    res.json({ success: true, role: updatedUser.role });
  } catch (error) {
    res.status(500).json({ error: 'Failed to switch role' });
  }
});

// 2. Dashboard Data (Student)
router.get('/dashboard/student/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const enrollments = await prisma.enrollment.findMany({ where: { userId }, include: { course: true } });
    const available = await prisma.course.findMany({ where: { published: true }, take: 5 });
    const completedQuizzes = await prisma.quizAttempt.count({ where: { userId } });
    const certificates = await prisma.certificate.findMany({ where: { userId } });

    res.json({ enrollments, available, completedQuizzes, certificates });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch student dashboard' });
  }
});

// 3. Dashboard Data (Faculty)
router.get('/dashboard/faculty/:id', async (req, res) => {
  try {
    const instructorId = req.params.id;
    const courses = await prisma.course.findMany({ where: { instructorId }, include: { enrollments: true } });
    let totalStudents = courses.reduce((acc, curr) => acc + curr.enrollments.length, 0);

    res.json({ courses, totalStudents });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch faculty dashboard' });
  }
});

// 4. Code Execution Platform (Dummy)
router.post('/code/run', async (req, res) => {
  const { code, language, problemId } = req.body;
  if (!code) return res.status(400).json({ error: "Code is required" });

  const isPassed = Math.random() > 0.3; // 70% chance to pass

  setTimeout(() => {
    res.json({
      success: true,
      status: isPassed ? 'Passed' : 'Failed',
      expectedOutput: "Hello World",
      actualOutput: isPassed ? "Hello World" : "Runtime Error / Log",
      message: isPassed ? "All test cases passed!" : "Failed on Test Case 2"
    });
  }, 1000);
});

// 5. AI Generation (Dummy)
router.post('/ai/generate', async (req, res) => {
  const { type, topic } = req.body; // type: 'quiz' | 'assignment' | 'outline'

  const content = type === 'quiz' ? {
    title: `${topic} Assessment`,
    questions: [
      { q: `What is the primary function of ${topic}?`, options: ["A", "B", "C", "D"], answer: "A" }
    ]
  } : {
    title: `AI Generated ${type} for ${topic}`,
    content: "Generated content goes here..."
  };

  setTimeout(() => res.json({ success: true, data: content }), 1500);
});

// 6. Feedback System
router.post('/feedback', async (req, res) => {
  try {
    const { senderId, receiverId, content, rating } = req.body;
    const feedback = await prisma.feedback.create({
      data: { senderId, receiverId, content, rating }
    });
    res.json({ success: true, feedback });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

export default router;
