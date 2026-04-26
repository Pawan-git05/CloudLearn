import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // We expect body.starterCode to be an object: { javascript: "", python: "", cpp: "", java: "", c: "" }
    // If it's a string, we adapt it for backwards compatibility
    let stringifiedStarterCode = "";
    if (typeof body.starterCode === "object") {
      stringifiedStarterCode = JSON.stringify(body.starterCode);
    } else {
      stringifiedStarterCode = JSON.stringify({ javascript: body.starterCode || '' });
    }

    const newProblem = await db.codingProblem.create({
      data: {
        title: body.title,
        difficulty: body.difficulty,
        description: body.description,
        constraints: body.constraints || '',
        starterCode: stringifiedStarterCode,
        examples: body.examples || [],
        testCases: body.testCases || [],
      }
    });

    return NextResponse.json({ success: true, problem: newProblem });
  } catch (error: any) {
    console.error("Failed to create problem:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
