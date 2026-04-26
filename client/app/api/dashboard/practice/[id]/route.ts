import { NextResponse } from 'next/server';
import { db } from '../../../../../lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const url = new URL(request.url);
  const difficulty = url.searchParams.get('difficulty') || 'ALL';
  const search = url.searchParams.get('search') || '';
  const status = url.searchParams.get('status') || 'ALL';

  // Construct Prisma WHERE clause
  const where: any = {};
  if (difficulty !== 'ALL') {
    where.difficulty = difficulty;
  }
  if (search) {
    where.title = { contains: search, mode: 'insensitive' };
  }

  try {
    const rawProblems = await db.codingProblem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        attempts: {
          where: { userId: 'c769a917-010f-444c-b009-e8d16ed72ac0' }, // mock current user
          orderBy: { createdAt: 'desc' },
          take: 1,
        }
      }
    });

    const problems = rawProblems.map((p, index) => {
      let problemStatus = 'UNATTEMPTED';
      if (p.attempts.length > 0) {
        problemStatus = p.attempts[0].status; // e.g. SOLVED
      }
      return {
        id: p.id,
        number: rawProblems.length - index,
        title: p.title,
        difficulty: p.difficulty,
        status: problemStatus,
        tags: [], // Prisma schema does not have tags
        acceptance: 0,
        submissions: p.attempts.length,
      };
    });

    // Optionally filter by status after mapping
    let filteredProblems = problems;
    if (status !== 'ALL') {
      filteredProblems = filteredProblems.filter(p => p.status === status);
    }

    const allProblemsCount = await db.codingProblem.count();
    const stats = {
      total: allProblemsCount,
      easy: await db.codingProblem.count({ where: { difficulty: 'EASY' } }),
      medium: await db.codingProblem.count({ where: { difficulty: 'MEDIUM' } }),
      hard: await db.codingProblem.count({ where: { difficulty: 'HARD' } }),
      solved: problems.filter(p => p.status === 'SOLVED').length,
      attempted: problems.filter(p => p.status === 'ATTEMPTED').length,
    };

    return NextResponse.json({ problems: filteredProblems, stats, tags: [] });
  } catch (error) {
    console.error("DB Error fetching practice problems:", error);
    return NextResponse.json({ problems: [], stats: { total: 0, easy: 0, medium: 0, hard: 0, solved: 0, attempted: 0 }, tags: [] });
  }
}
