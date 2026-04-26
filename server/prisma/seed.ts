// Demo Seed Script  
// Placement: server/prisma/seed.ts
// Run with: npx ts-node prisma/seed.ts   OR   npx prisma db seed

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding demo data...');

  // 1. Create demo students
  const student1 = await prisma.user.upsert({
    where: { email: 'alice@demo.com' },
    update: {},
    create: {
      email: 'alice@demo.com',
      hashedPassword: null,
      role: 'STUDENT',
      name: 'Alice Johnson',
      xp: 350,
      streak: 7,
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: 'bob@demo.com' },
    update: {},
    create: {
      email: 'bob@demo.com',
      hashedPassword: null,
      role: 'STUDENT',
      name: 'Bob Smith',
      xp: 120,
      streak: 3,
    },
  });

  // 2. Create demo faculty
  const faculty = await prisma.user.upsert({
    where: { email: 'prof@demo.com' },
    update: {},
    create: {
      email: 'prof@demo.com',
      hashedPassword: null,
      role: 'INSTRUCTOR',
      name: 'Dr. Ravi Mehta',
      xp: 0,
      streak: 0,
    },
  });

  // 3. Create demo courses
  const course1 = await prisma.course.upsert({
    where: { id: 'demo-course-dsa' },
    update: {},
    create: {
      id: 'demo-course-dsa',
      title: 'Data Structures & Algorithms',
      description: 'Master DSA from scratch to advanced level for FAANG interviews.',
      instructorId: faculty.id,
      published: true,
      degreePath: 'BTech',
      skillPath: 'DSA',
      averageRating: 4.8,
    },
  });

  const course2 = await prisma.course.upsert({
    where: { id: 'demo-course-reactjs' },
    update: {},
    create: {
      id: 'demo-course-reactjs',
      title: 'Full Stack React + Next.js',
      description: 'Build production-grade apps with React, Next.js, and Node.js.',
      instructorId: faculty.id,
      published: true,
      degreePath: 'BCA',
      skillPath: 'Fullstack',
      averageRating: 4.9,
    },
  });

  // 4. Enroll students
  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: student1.id, courseId: course1.id } },
    update: {},
    create: { userId: student1.id, courseId: course1.id, progress: 65 },
  });

  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: student2.id, courseId: course2.id } },
    update: {},
    create: { userId: student2.id, courseId: course2.id, progress: 30 },
  });

  // 5. Create coding problems
  await prisma.codingProblem.upsert({
    where: { id: 'prob-1' },
    update: {},
    create: {
      id: 'prob-1',
      title: 'Two Sum',
      description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      constraints: '2 <= nums.length <= 10^4, -10^9 <= nums[i] <= 10^9',
      examples: [{ input: '[2,7,11,15], target=9', output: '[0,1]' }],
      difficulty: 'EASY',
    },
  });

  await prisma.codingProblem.upsert({
    where: { id: 'prob-2' },
    update: {},
    create: {
      id: 'prob-2',
      title: 'Reverse a Linked List',
      description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
      constraints: 'The number of nodes is in the range [0, 5000]',
      examples: [{ input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }],
      difficulty: 'EASY',
    },
  });

  await prisma.codingProblem.upsert({
    where: { id: 'prob-3' },
    update: {},
    create: {
      id: 'prob-3',
      title: 'Longest Substring Without Repeating Characters',
      description: 'Given a string s, find the length of the longest substring without repeating characters.',
      constraints: '0 <= s.length <= 5 * 10^4',
      examples: [{ input: 's = "abcabcbb"', output: '3' }],
      difficulty: 'MEDIUM',
    },
  });

  console.log('✅ Seed complete!');
  console.log(`  Faculty: ${faculty.name} (${faculty.email})`);
  console.log(`  Student 1: ${student1.name}`);
  console.log(`  Student 2: ${student2.name}`);
  console.log(`  Courses: ${course1.title}, ${course2.title}`);
  console.log(`  Coding Problems: 3 added`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
