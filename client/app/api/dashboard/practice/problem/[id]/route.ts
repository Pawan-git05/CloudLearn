import { NextResponse } from 'next/server';
import { db } from '../../../../../../lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const problem = await db.codingProblem.findUnique({
      where: { id }
    });
    
    if (!problem) {
      return NextResponse.json({ error: 'Problem not found' }, { status: 404 });
    }

    return NextResponse.json({ problem });
  } catch (error) {
    console.error("Error finding problem:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
