import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    courses: [
      {
        id: '1',
        title: 'Machine Learning Fundamentals',
        thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910auj7?w=400&h=250&fit=crop',
        instructor: 'Dr. Andrew Ng',
        progress: 65,
      },
      {
        id: '2',
        title: 'Full Stack Web Development',
        thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop',
        instructor: 'Sarah Drasner',
        progress: 42,
      },
      {
        id: '3',
        title: 'Data Structures & Algorithms',
        thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop',
        instructor: 'John Doe',
        progress: 10,
      },
      {
        id: '4',
        title: 'React Performance Tuning',
        thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
        instructor: 'Dan Abramov',
        progress: 0,
      }
    ]
  });
}
