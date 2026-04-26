import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding coding problems...");

  // Clear existing problems to avoid duplicates on re-run
  await prisma.codingProblem.deleteMany();

  const problems = [
    {
      title: "Two Sum",
      difficulty: "EASY",
      description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly* one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
      constraints: `- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\`
- **Only one valid answer exists.**`,
      starterCode: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Your code here
}`,
      examples: [
        { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
        { input: "nums = [3,2,4], target = 6", output: "[1,2]" }
      ],
      testCases: [
        { code: "twoSum([2,7,11,15], 9)", expected: "[0,1]" },
        { code: "twoSum([3,2,4], 6)", expected: "[1,2]" },
        { code: "twoSum([3,3], 6)", expected: "[0,1]" },
        { code: "twoSum([1,5,9,12,23,45], 28)", expected: "[1,4]" }
      ]
    },
    {
      title: "Valid Parentheses",
      difficulty: "EASY",
      description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
      constraints: `- \`1 <= s.length <= 10^4\`
- \`s\` consists of parentheses only \`'()[]{}'\`.`,
      starterCode: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
    // Your code here
}`,
      examples: [
        { input: "s = \"()\"", output: "true" },
        { input: "s = \"()[]{}\"", output: "true" },
        { input: "s = \"(]\"", output: "false" }
      ],
      testCases: [
        { code: "isValid('()')", expected: "true" },
        { code: "isValid('()[]{}')", expected: "true" },
        { code: "isValid('(]')", expected: "false" },
        { code: "isValid('([)]')", expected: "false" },
        { code: "isValid('{[]}')", expected: "true" },
        { code: "isValid('')", expected: "true" }
      ]
    },
    {
      title: "Fibonacci Number",
      difficulty: "EASY",
      description: `The **Fibonacci numbers**, commonly denoted \`F(n)\` form a sequence, called the **Fibonacci sequence**, such that each number is the sum of the two preceding ones, starting from \`0\` and \`1\`. That is,

\`\`\`
F(0) = 0, F(1) = 1
F(n) = F(n - 1) + F(n - 2), for n > 1.
\`\`\`

Given \`n\`, calculate \`F(n)\`.`,
      constraints: `- \`0 <= n <= 30\``,
      starterCode: `/**
 * @param {number} n
 * @return {number}
 */
function fib(n) {
    // Your code here
}`,
      examples: [
        { input: "n = 2", output: "1" },
        { input: "n = 3", output: "2" },
        { input: "n = 4", output: "3" }
      ],
      testCases: [
        { code: "fib(2)", expected: "1" },
        { code: "fib(3)", expected: "2" },
        { code: "fib(4)", expected: "3" },
        { code: "fib(0)", expected: "0" },
        { code: "fib(10)", expected: "55" },
        { code: "fib(30)", expected: "832040" }
      ]
    }
  ];

  for (const prob of problems) {
    await prisma.codingProblem.create({ data: prob });
  }

  console.log("Seeding complete. Added 3 problems.");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
