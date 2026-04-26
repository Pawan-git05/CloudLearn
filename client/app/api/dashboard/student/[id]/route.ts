import { NextResponse } from 'next/server';

// Mock data for the student dashboard
// TODO: Replace with real database queries when backend is ready
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const dashboardData = {
    stats: {
      enrolled: 5,
      completed: 12,
      assignmentsDue: 3,
      problemsSolved: 47,
    },
    inProgressCourses: [
      {
        id: 'ml-fundamentals',
        title: 'Machine Learning Fundamentals',
        thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910auj7?w=200&h=130&fit=crop',
        nextLesson: 'Neural Networks - Backpropagation',
        progress: 65,
      },
      {
        id: 'web-dev-bootcamp',
        title: 'Full Stack Web Development',
        thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=200&h=130&fit=crop',
        nextLesson: 'REST API Design Patterns',
        progress: 42,
      },
      {
        id: 'dsa-mastery',
        title: 'Data Structures & Algorithms',
        thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=200&h=130&fit=crop',
        nextLesson: 'Dynamic Programming - Memoization',
        progress: 28,
      },
    ],
    recentActivity: [
      {
        type: 'assignment',
        desc: 'Submitted Assignment: React Hooks Deep Dive',
        time: '2 hours ago',
      },
      {
        type: 'course',
        desc: 'Completed Lesson: Introduction to CNNs',
        time: '5 hours ago',
      },
      {
        type: 'practice',
        desc: 'Solved: Two Sum (Easy)',
        time: 'Yesterday',
      },
      {
        type: 'course',
        desc: 'Started: Full Stack Web Development',
        time: '2 days ago',
      },
      {
        type: 'assignment',
        desc: 'Graded: Database Normalization (95%)',
        time: '3 days ago',
      },
      {
        type: 'practice',
        desc: 'Solved: Merge Intervals (Medium)',
        time: '4 days ago',
      },
    ],
  };

  return NextResponse.json(dashboardData, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
