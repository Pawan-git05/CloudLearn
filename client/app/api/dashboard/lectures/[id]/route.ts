import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    lectures: [
      {
        id: 'l1',
        title: 'Introduction to Convolutional Neural Networks',
        course: 'Machine Learning Fundamentals',
        duration: '45:20',
        completed: true,
      },
      {
        id: 'l2',
        title: 'Understanding React Server Components',
        course: 'Full Stack Web Development',
        duration: '32:15',
        completed: false,
      },
      {
        id: 'l3',
        title: 'Dynamic Programming Patterns',
        course: 'Data Structures & Algorithms',
        duration: '1:15:00',
        completed: false,
      }
    ]
  });
}
