"use client";
import { useEffect, useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import {
  SceneMotion,
  useSceneMotion,
  useMotionPreference,
} from "./SceneMotion";
import {
  Play,
  Pause,
  Layers,
  Rocket,
  Network,
  Cpu,
  GitBranch,
  Globe,
  Boxes,
  ChartNoAxesCombined,
  FileCheck2,
  Workflow,
  Search,
  Copy,
  BookOpen,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Cloud,
  ArrowRight,
  Braces,
  Database,
  Terminal,
  Check,
} from "lucide-react";
import { courses } from "@/lib/coursesData";
import "./study.css";
import "./library.css";

export function Frame({
  children,
  home = false,
}: {
  children: React.ReactNode;
  home?: boolean;
}) {
  const { data } = useSession();
  const [enabled, toggle] = useMotionPreference();
  return (
    <SceneMotion.Provider value={enabled}>
      <div
        className={
          "study " +
          (home ? "home " : "") +
          (enabled ? "motion-on" : "motion-off")
        }
      >
        {!home && (
          <div className="weather" aria-hidden="true">
            <span />
            <span />
          </div>
        )}
        <nav>
          <a className="brand" href="/">
            <Cloud />
            CloudLearn
          </a>
          <div>
            <a href="/courses">Courses</a>
            <a href="/#guide">How it works</a>
          </div>
          <aside>
            {process.env.NEXT_PUBLIC_GUEST_PREVIEW === "1" ? (
              <a className="darkBtn" href="/courses">
                Start learning
              </a>
            ) : data ? (
              <>
                <a href="/dashboard">My learning</a>
                <button onClick={() => signOut({ callbackUrl: "/" })}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <a href="/login">Sign in</a>
                <a className="darkBtn" href="/register">
                  Get started
                </a>
              </>
            )}
          </aside>
        </nav>
        {home && (
          <button
            className="motion-control"
            onClick={toggle}
            aria-pressed={enabled}
            aria-label="Scene motion"
          >
            {enabled ? <Pause size={14} /> : <Play size={14} />}{" "}
            {enabled ? "Pause motion" : "Play motion"}
          </button>
        )}
        {children}
      </div>
    </SceneMotion.Provider>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = !useSceneMotion();
  return (
    <motion.section
      initial={false}
      whileInView={reduce ? {} : { y: [28, 0], opacity: [0.2, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.section>
  );
}
function FloatingCard({ children }: { children: React.ReactNode }) {
  const reduce = !useSceneMotion();
  const [phase, setPhase] = useState("");
  useEffect(() => {
    if ("IntersectionObserver" in window)
      setPhase((previous) => previous || "pending");
  }, []);
  return (
    <motion.div
      className={"card-stage " + phase}
      onFocus={() => setPhase("ready")}
      initial={false}
      onViewportEnter={() =>
        setPhase((previous) => (previous === "ready" ? "ready" : "entered"))
      }
      onViewportLeave={() => setPhase("pending")}
      viewport={{ amount: 0.08 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const stage = e.currentTarget;
        const rect = stage.getBoundingClientRect();
        const x = Math.min(
          1,
          Math.max(0, (e.clientX - rect.left) / rect.width),
        );
        const y = Math.min(
          1,
          Math.max(0, (e.clientY - rect.top) / rect.height),
        );
        stage.style.setProperty("--pitch", (0.5 - y) * 16 + "deg");
        stage.style.setProperty("--yaw", (x - 0.5) * 18 + "deg");
        stage.style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
      }}
    >
      <div className="card-float">{children}</div>
    </motion.div>
  );
}

export function Catalog({
  done = [],
  animated = false,
  featured = false,
  searchable = false,
}: {
  done?: string[];
  animated?: boolean;
  featured?: boolean;
  searchable?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const groups = ["All", ...new Set(courses.map((c) => c.category))];
  const visible = featured
    ? courses.slice(0, 3)
    : courses.filter(
        (c) =>
          (filter === "All" || filter === c.category) &&
          [c.title, c.summary, ...c.lessons.map((l) => l.title)]
            .join(" ")
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      );
  const icons = [
    Cloud,
    Layers,
    Rocket,
    GitBranch,
    Network,
    Cpu,
    Database,
    Globe,
    Workflow,
    ChartNoAxesCombined,
    Boxes,
    FileCheck2,
    Braces,
    Database,
    Terminal,
  ];
  return (
    <>
      {searchable && (
        <div className="filters">
          <label>
            <Search size={19} />
            <input
              type="search"
              aria-label="Search courses"
              placeholder="Search courses and lessons"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div>
            {groups.map((g) => (
              <button
                key={g}
                aria-pressed={filter === g}
                onClick={() => setFilter(g)}
              >
                {g}
              </button>
            ))}
          </div>
          <small role="status">{visible.length} courses</small>
        </div>
      )}
      {!visible.length && (
        <p>
          No courses match.{" "}
          <button
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
      <div className="tracks">
        {visible.map((course) => {
          const { id, title, summary, lessons } = course;
          const i = courses.indexOf(course);
          const Icon = icons[i] || BookOpen;
          const next = lessons.findIndex((_, j) => !done.includes(id + j));
          const count = lessons.filter((_, j) => done.includes(id + j)).length;
          const card = (
            <a key={id} href={"/courses/" + id + "?step=" + Math.max(0, next)}>
              <Icon />
              <small>
                {featured
                  ? ["01 / Learn", "02 / Build", "03 / Deploy"][i]
                  : course.category}
              </small>
              <h3>{title}</h3>
              <p>{summary}</p>
              <b>
                {next < 0
                  ? "Review course"
                  : count
                    ? count + " of " + lessons.length + " complete"
                    : lessons.length + " lessons"}{" "}
                <ArrowRight />
              </b>
            </a>
          );
          return animated ? <FloatingCard key={id}>{card}</FloatingCard> : card;
        })}
      </div>
    </>
  );
}
export function Account({ register = false }: { register?: boolean }) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <Frame>
      <form
        className="account"
        onSubmit={async (e) => {
          e.preventDefault();
          const fields = Object.fromEntries(new FormData(e.currentTarget));
          setBusy(true);
          setError("");
          try {
            if (register) {
              const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(fields),
              });
              if (!res.ok) {
                setError((await res.json()).message);
                return;
              }
            }
            const result = await signIn("credentials", {
              ...fields,
              redirect: false,
            });
            if (result?.ok && !result.error) location.assign("/dashboard");
            else setError("Sign-in failed. Check your email and password.");
          } catch {
            setError("Unable to connect. Please try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <h2>{register ? "Create account" : "Welcome back"}</h2>
        <p>
          {register
            ? "Save your progress across devices."
            : "Continue your next lesson."}
        </p>
        {register && (
          <label>
            Name
            <input name="name" required maxLength={80} autoComplete="name" />
          </label>
        )}
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete={register ? "new-password" : "current-password"}
            required
            minLength={register ? 10 : 1}
            placeholder={register ? "At least 10 characters" : ""}
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="cta" disabled={busy}>
          {busy ? "Please wait…" : register ? "Create account" : "Sign in"}{" "}
          <ArrowRight />
        </button>
        <a href={register ? "/login" : "/register"}>
          {register ? "Already registered? Sign in" : "Create an account"}
        </a>
        {!register && process.env.NEXT_PUBLIC_API_URL && (
          <a href="/staff">Staff access</a>
        )}
      </form>
    </Frame>
  );
}
export function Exercise({
  course,
  step,
  passed,
}: {
  course: (typeof courses)[number];
  step: number;
  passed: boolean;
}) {
  const lesson = course.lessons[step];
  const [copied, setCopied] = useState("");
  const [feedback, setFeedback] = useState(passed ? "Completed" : "");
  const [ok, setOk] = useState(passed),
    [busy, setBusy] = useState(false);
  return (
    <Frame>
      <main className="workshop">
        <div className="crumbs">
          <a href="/courses">← Course library</a>
          <span>{course.category}</span>
        </div>
        <h2>
          {course.title}
          <em>.</em>
        </h2>
        <p>{course.summary}</p>
        <div className="lesson">
          <aside>
            <small>
              Lesson {step + 1} of {course.lessons.length}
            </small>
            <div className="steps">
              {course.lessons.map((item, j) => (
                <span key={item.title} className={j <= step ? "current" : ""} />
              ))}
            </div>
            {course.lessons.map((l, i) => (
              <a
                key={i}
                aria-current={i === step ? "step" : undefined}
                href={"?step=" + i}
              >
                {i + 1}. {l.title}
              </a>
            ))}
            {["javascript", "sql", "python", "ml"].includes(course.id) && (
              <>
                <a href="/iris.csv" download>
                  Download iris.csv ↓
                </a>
                <a href="https://doi.org/10.24432/C56C76">
                  UCI Iris · R. Fisher · CC BY 4.0 ↗
                </a>
              </>
            )}
            {course.id === "aws" && (
              <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">
                AWS S3 guide ↗
              </a>
            )}
            {course.id === "cloud" && (
              <a href="https://aws.amazon.com/what-is-cloud-computing/">
                Cloud overview ↗
              </a>
            )}
          </aside>
          <article>
            <h3>{lesson.title}</h3>
            <p>{lesson.body}</p>
            <div className="sample">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(lesson.code);
                    setCopied("Copied");
                  } catch {
                    setCopied("Select text to copy");
                  }
                }}
              >
                <Copy size={14} />
                {copied || "Copy"}
              </button>
              <pre>{lesson.code}</pre>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const res = await fetch("/api/study", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      lesson: course.id + step,
                      answer: Number(
                        new FormData(e.currentTarget).get("answer"),
                      ),
                    }),
                  });
                  if (!res.ok) throw Error();
                  const r = await res.json();
                  setOk(r.correct);
                  setFeedback(
                    r.correct
                      ? r.saved
                        ? "Correct. Progress saved."
                        : process.env.NEXT_PUBLIC_GUEST_PREVIEW === "1"
                          ? "Correct. You can continue to the next lesson."
                          : "Correct. Sign in and submit again to save."
                      : lesson.hint,
                  );
                } catch {
                  setFeedback("Could not check your answer. Please retry.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <label>
                {lesson.question}
                <input
                  required
                  name="answer"
                  type="number"
                  step="any"
                  placeholder="Your answer"
                />
              </label>
              <button className="cta" disabled={busy}>
                Check answer
              </button>
            </form>
            <p role="status" className={ok ? "passed" : ""}>
              {ok && <Check />}
              {feedback}
            </p>
            {ok && (
              <a
                href={
                  step + 1 < course.lessons.length
                    ? "?step=" + (step + 1)
                    : "/courses"
                }
              >
                {step + 1 < course.lessons.length
                  ? "Next lesson"
                  : "Explore more courses"}{" "}
                →
              </a>
            )}
          </article>
        </div>
      </main>
    </Frame>
  );
}
