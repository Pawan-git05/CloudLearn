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
import { courses } from "@/lib/programs";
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
            <a href="/courses">Library</a>
            <a href="/#guide">How it works</a>
          </div>
          <aside>
            {process.env.NEXT_PUBLIC_GUEST_PREVIEW === "1" ? (
              <a className="darkBtn" href="/courses">
                Find a subject
              </a>
            ) : data ? (
              <>
                <a href="/dashboard">Library</a>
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
export function FloatingCard({ children }: { children: React.ReactNode }) {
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

export function Catalog() {
  return (
    <div className="tracks">
      {courses.map(({ id, title, summary, count }, i) => {
        const Icon = [Cpu, Layers, Network][i];
        return (
          <FloatingCard key={id}>
            <a href={"/courses/" + id}>
              <Icon />
              <small>{count} semesters</small>
              <h3>{title}</h3>
              <p>{summary}</p>
              <b>
                Open programme <ArrowRight />
              </b>
            </a>
          </FloatingCard>
        );
      })}
    </div>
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
            ? "Create your student sign-in."
            : "Return to the semester library."}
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
