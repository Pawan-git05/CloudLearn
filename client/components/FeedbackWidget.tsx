"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";

interface FeedbackWidgetProps {
  role: "STUDENT" | "INSTRUCTOR";
  targetUserId?: string;
}

export default function FeedbackWidget({ role, targetUserId }: FeedbackWidgetProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user?.id || !content.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/features/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: session.user.id,
          receiverId: targetUserId || "demo-target-id",
          content,
          rating,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setContent("");
        setRating(5);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg w-full">
      <p className="text-sm text-muted-foreground mb-4">
        {role === "STUDENT"
          ? "Share feedback about your instructor or course experience."
          : "Provide feedback to a student to help them improve."}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star Rating */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium mr-2">Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`text-2xl transition-transform hover:scale-110 ${
                star <= rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"
              }`}
            >
              ★
            </button>
          ))}
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          placeholder="Write your feedback here..."
          className="w-full p-4 text-sm border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          required
        />

        <button
          type="submit"
          disabled={status === "loading"}
          className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-md"
        >
          {status === "loading" ? "Submitting..." : "Submit Feedback"}
        </button>

        {status === "success" && (
          <p className="text-sm text-green-600 dark:text-green-400 font-medium">✅ Feedback submitted successfully!</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-600 dark:text-red-400 font-medium">❌ Failed to submit. Please try again.</p>
        )}
      </form>
    </div>
  );
}
