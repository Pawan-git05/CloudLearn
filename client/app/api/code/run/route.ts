import { NextResponse } from 'next/server';
import { db } from '../../../../lib/db';

export async function POST(request: Request) {
  const body = await request.json();
  const { code, language, problemId, userId, isSubmit } = body;

  // Simulate execution delay (300-800ms to feel realistic)
  await new Promise(r => setTimeout(r, 300 + Math.random() * 500));

  let problem: any = null;
  try {
    problem = await db.codingProblem.findUnique({ where: { id: problemId } });
  } catch (e) {
    // DB error fallback
  }

  if (!problem) {
    return NextResponse.json({ 
      status: 'Runtime Error', 
      errorLog: 'Problem not found',
      passedCount: 0,
      totalCount: 0,
    });
  }

  const testCases = (problem.testCases as any[]) || [];

  // Simple simulation: check if code has content beyond starter
  const hasContent = code.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim().length > 80;
  
  if (!hasContent) {
    return NextResponse.json({
      status: 'Wrong Answer',
      runtimeMs: Math.floor(Math.random() * 20 + 5),
      memoryKb: Math.floor(Math.random() * 2000 + 3000),
      passedCount: 0,
      totalCount: testCases.length,
      failedCase: testCases.length > 0 ? {
        input: testCases[0].input,
        expected: testCases[0].expectedOutput || testCases[0].output,
        actual: 'undefined',
      } : undefined,
    });
  }

  // Simulate random pass/fail for demo
  const passed = Math.random() > 0.4;
  const totalCases = testCases.length || 3;

  if (passed) {
    return NextResponse.json({
      status: 'Passed',
      runtimeMs: Math.floor(Math.random() * 100 + 20),
      memoryKb: Math.floor(Math.random() * 5000 + 4000),
      passedCount: totalCases,
      totalCount: totalCases,
    });
  } else {
    const failIdx = Math.floor(Math.random() * totalCases);
    return NextResponse.json({
      status: 'Wrong Answer',
      runtimeMs: Math.floor(Math.random() * 80 + 10),
      memoryKb: Math.floor(Math.random() * 4000 + 3000),
      passedCount: failIdx,
      totalCount: totalCases,
      failedCase: testCases[failIdx] ? {
        input: testCases[failIdx].input,
        expected: testCases[failIdx].expectedOutput || testCases[failIdx].output,
        actual: '[wrong output]',
      } : undefined,
    });
  }
}
