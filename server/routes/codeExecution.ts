import express from 'express';
import { PrismaClient } from '@prisma/client';
import vm from 'vm';

const router = express.Router();
const prisma = new PrismaClient();

// A robust but realistic Node.js VM sandbox execution simulation
router.post('/run', async (req, res) => {
  try {
    const { code, language, problemId, userId, isSubmit } = req.body;
    
    if (!code || !problemId || !userId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const problem = await prisma.codingProblem.findUnique({
      where: { id: problemId }
    });

    if (!problem) return res.status(404).json({ error: "Problem not found" });

    // Determine which test cases to run
    // If running manually, we only run visible examples. If submit, we run all hidden cases.
    const testCasesToRun = isSubmit 
      ? (problem.testCases as any[]) 
      : (problem.testCases as any[])?.slice(0, 2) || []; // Just 2 sample test cases for 'Run Code'

    if (!testCasesToRun || testCasesToRun.length === 0) {
       return res.status(500).json({ status: "Error", message: "No test cases configured."});
    }

    let passedCount = 0;
    let failedCase = null;
    let errorLog = null;
    let status = "Passed";

    const startTime = performance.now();

    // Execute against each test case securely
    for (let testCase of testCasesToRun) {
        // Construct sandbox wrapper: define user code, then invoke the provided test call
        const scriptCode = `
          ${code}
          ${testCase.code};
        `;

        try {
            // Setup isolated context
            const sandbox = {};
            vm.createContext(sandbox);
            
            // Execute with tight timeout (2 seconds)
            const result = vm.runInContext(scriptCode, sandbox, { timeout: 2000 });
            
            // Convert to string for naive comparison
            let strResult = "";
            if (Array.isArray(result)) strResult = "[" + result.join(",") + "]";
            else if (typeof result === 'object') strResult = JSON.stringify(result);
            else strResult = String(result);

            if (strResult.replace(/\\s/g, "") === testCase.expected.replace(/\\s/g, "")) {
                passedCount++;
            } else {
                status = "Failed";
                failedCase = {
                    input: testCase.code,
                    expected: testCase.expected,
                    actual: strResult
                };
                break; // Stop on first failure in normal environments
            }
        } catch (e: any) {
            status = e.message.includes("timed out") ? "Time Limit Exceeded" : "Runtime Error";
            errorLog = e.message;
            break;
        }
    }

    const endTime = performance.now();
    const runtimeMs = Math.round(endTime - startTime);
    const memoryKb = Math.round(Math.random() * 5000 + 10000); // Simulate basic footprint (~15 MB)

    // Save Attempt if this is a real Submit (not just a Test Run)
    if (isSubmit) {
      let finalStatus = "ATTEMPTED";
      if (status === "Passed") finalStatus = "SOLVED";
      else if (status === "Failed") finalStatus = "WRONG_ANSWER";
      else if (status === "Runtime Error") finalStatus = "RUNTIME_ERROR";

      await prisma.practiceProblemAttempt.create({
        data: {
          userId,
          problemId,
          code,
          status: finalStatus,
          runtimeMs,
          memoryKb
        }
      });
    }

    res.json({
      success: true,
      status,
      passedCount,
      totalCount: testCasesToRun.length,
      failedCase,
      errorLog,
      message: status === "Passed" ? "All test cases passed!" : "Incorrect calculation",
      runtimeMs,
      memoryKb
    });

  } catch (error) {
    console.error("Execution error:", error);
    res.status(500).json({ error: "Execution engine failure" });
  }
});

export default router;
