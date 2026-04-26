import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    completionRate: 68,
    weeklyActivity: [
      { day: 'Mon', hours: 2 },
      { day: 'Tue', hours: 3.5 },
      { day: 'Wed', hours: 1 },
      { day: 'Thu', hours: 4 },
      { day: 'Fri', hours: 2.5 },
      { day: 'Sat', hours: 5 },
      { day: 'Sun', hours: 1.5 },
    ],
    skills: [
      { name: 'JavaScript', value: 85 },
      { name: 'React', value: 70 },
      { name: 'Python', value: 60 },
      { name: 'Algorithms', value: 45 },
    ]
  });
}
