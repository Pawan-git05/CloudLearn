import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    assignments: [
      {
        id: 'a1',
        title: 'React Hooks Deep Dive',
        course: 'Full Stack Web Development',
        deadline: new Date(Date.now() + 86400000 * 2).toISOString(),
        status: 'PENDING',
      },
      {
        id: 'a2',
        title: 'Implement Binary Search Tree',
        course: 'Data Structures & Algorithms',
        deadline: new Date(Date.now() - 86400000 * 1).toISOString(),
        status: 'SUBMITTED',
      },
      {
        id: 'a3',
        title: 'Build a Neural Network from Scratch',
        course: 'Machine Learning Fundamentals',
        deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
        status: 'PENDING',
      }
    ]
  });
}
