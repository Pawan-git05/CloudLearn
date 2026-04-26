import { Prisma } from "@prisma/client";

// Type definitions matching the existing quiz structure
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
}

export interface GeneratedQuiz {
  questions: QuizQuestion[];
}

/**
 * Extracts meaningful keywords from lesson content using deterministic logic
 * @param content - The lesson content to analyze
 * @returns Array of extracted keywords
 */
function extractKeywords(content: string): string[] {
  // Remove common stop words and punctuation
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by',
    'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did',
    'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that',
    'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'
  ]);

  // Extract words, convert to lowercase, filter out stop words and short words
  const words = content
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 3 && !stopWords.has(word));

  // Count word frequencies
  const wordCount: Record<string, number> = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });

  // Return top 10 most frequent words
  return Object.entries(wordCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);
}

/**
 * Generates a single mock quiz question based on content keywords
 * @param keywords - Extracted keywords from the content
 * @param questionIndex - Index of the question for variation
 * @returns A structured quiz question
 */
function generateQuestion(keywords: string[], questionIndex: number): QuizQuestion {
  // Use keywords to create contextually relevant questions
  const primaryKeyword = keywords[questionIndex % keywords.length] || "topic";
  const secondaryKeyword = keywords[(questionIndex + 1) % keywords.length] || "concept";

  // Deterministic question templates based on keywords
  const questionTemplates = [
    `What is the primary purpose of ${primaryKeyword} in this context?`,
    `Which statement best describes ${primaryKeyword}?`,
    `How does ${primaryKeyword} relate to ${secondaryKeyword}?`,
    `What is a key characteristic of ${primaryKeyword}?`,
    `Which factor most influences ${primaryKeyword}?`,
    `What role does ${primaryKeyword} play in this domain?`,
    `How is ${primaryKeyword} typically implemented?`,
    `What distinguishes ${primaryKeyword} from similar concepts?`,
    `Which approach is most effective for ${primaryKeyword}?`,
    `What outcome is expected when applying ${primaryKeyword}?`
  ];

  const question = questionTemplates[questionIndex % questionTemplates.length];

  // Generate deterministic options based on the keyword
  const options = [
    `The main function of ${primaryKeyword} is to provide foundational support`,
    `${primaryKeyword} primarily serves as a method for implementing ${secondaryKeyword}`,
    `The core principle of ${primaryKeyword} involves systematic analysis and evaluation`,
    `${primaryKeyword} represents an advanced technique for optimizing performance`
  ];

  // Deterministically select correct answer (always first option for consistency)
  const correctAnswer = 0;

  return {
    question,
    options,
    correctAnswer
  };
}

/**
 * Mock AI quiz generator that creates deterministic quizzes from lesson content
 * @param content - The lesson content to generate quiz from
 * @param questionCount - Number of questions to generate (1-10)
 * @returns Generated quiz with structured questions
 */
export function generateQuizFromLesson(
  content: string,
  questionCount: number
): GeneratedQuiz {
  // Validate inputs
  if (!content || content.trim().length === 0) {
    throw new Error("Content cannot be empty");
  }

  if (questionCount < 1 || questionCount > 10) {
    throw new Error("Question count must be between 1 and 10");
  }

  // Extract keywords from content
  const keywords = extractKeywords(content);
  
  // Ensure we have enough keywords for question generation
  if (keywords.length === 0) {
    // Fallback keywords if content analysis yields nothing
    keywords.push("learning", "education", "knowledge", "understanding");
  }

  // Generate questions
  const questions: QuizQuestion[] = [];
  
  for (let i = 0; i < questionCount; i++) {
    questions.push(generateQuestion(keywords, i));
  }

  return {
    questions
  };
}