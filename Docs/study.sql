CREATE TABLE IF NOT EXISTS "StudyCheck" (
    "userId" TEXT NOT NULL,
    "lesson" TEXT NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY ("userId", "lesson")
);