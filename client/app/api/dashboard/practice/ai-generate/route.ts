import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json({ success: false, error: "Prompt is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ 
        success: false, 
        error: "GEMINI_API_KEY is missing in your .env.local file. Please add it to use the AI Generator." 
      }, { status: 500 });
    }

    const systemInstruction = `You are a competitive programming problem generator. Given a prompt by the user, return a strictly formatted JSON object representing a coding problem. Do NOT wrap it in markdown blockquotes or json tags. Just raw JSON. 
Structure required:
{
  "title": "Problem Title",
  "difficulty": "EASY|MEDIUM|HARD",
  "tags": ["Array", "Math", "..."],
  "description": "Markdown formatted description",
  "constraints": "Markdown formatted constraints, bullet points",
  "starterCode": {
    "javascript": "/**\\n * @param {number[]} nums\\n * @return {number}\\n */\\nfunction example(nums) {\\n  \\n}",
    "python": "class Solution:\\n    def example(self, nums: List[int]) -> int:\\n        pass",
    "cpp": "class Solution {\\npublic:\\n    int example(vector<int>& nums) {\\n        \\n    }\\n};",
    "java": "class Solution {\\n    public int example(int[] nums) {\\n        \\n    }\\n}",
    "c": "int example(int* nums, int numsSize) {\\n    \\n}"
  },
  "examples": [
    { "input": "...", "output": "...", "explanation": "..." }
  ],
  "testCases": [
    { "input": "...", "expectedOutput": "..." }
  ]
}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
         "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: `Generate a problem based on: ${prompt}` }]
        }],
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        },
        generationConfig: {
          temperature: 0.7,
        }
      })
    });

    if (!response.ok) {
        throw new Error("Failed to communicate with Gemini API");
    }

    const data = await response.json();
    let textOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!textOutput) {
        throw new Error("Invalid response format from Gemini");
    }

    // Attempt to strip any markdown block wrappers if Gemini ignored the instruction
    textOutput = textOutput.replace(/^```json/g, '').replace(/^```/g, '').replace(/```$/g, '').trim();

    const problemJSON = JSON.parse(textOutput);
    return NextResponse.json({ success: true, problem: problemJSON });

  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return NextResponse.json({ success: false, error: error.message || "Failed to generate problem" }, { status: 500 });
  }
}
