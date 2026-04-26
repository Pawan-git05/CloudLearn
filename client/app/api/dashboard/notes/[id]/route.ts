import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    notes: [
      {
        id: 'n1',
        title: 'Cheat Sheet: Big O Notation',
        course: 'Data Structures & Algorithms',
        type: 'PDF',
        size: '1.2 MB',
      },
      {
        id: 'n2',
        title: 'React Hooks Lifecycle',
        course: 'Full Stack Web Development',
        type: 'PNG',
        size: '500 KB',
      },
      {
        id: 'n3',
        title: 'Neural Networks Architecture Slides',
        course: 'Machine Learning Fundamentals',
        type: 'PPTX',
        size: '5.6 MB',
      }
    ]
  });
}
