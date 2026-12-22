"use client";
import { useEffect, useRef } from "react";
import { useSceneMotion } from "./SceneMotion";
import "./sky.css";
import { useRouter } from "next/navigation";
import { courses } from "@/lib/coursesData";

function CourseFace({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const { id } = courses[index];
  const title = ["Learn", "Build", "Deploy"][index];
  const href = "/courses/" + id + "?step=0";
  const router = useRouter();
  const enabled = useSceneMotion();
  const labelWidth = index === 2 ? 220 : 188;
  return (
    <a
      className="course-face"
      href={href}
      aria-label={title + " · " + courses[index].title}
      onPointerEnter={() => router.prefetch(href)}
      onClick={async (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0)
          return;
        e.preventDefault();
        const stack = e.currentTarget.closest(".code-stack")!;
        if (stack.hasAttribute("data-touch-preview") && e.detail !== 0) {
          stack.removeAttribute("data-touch-preview");
          return;
        }
        if (!enabled) {
          router.push(href);
          return;
        }
        const face = e.currentTarget;
        const source = face.closest("svg")!;
        const rect = source.getBoundingClientRect();
        const target =
          index === 0
            ? new DOMRect(
                rect.x + rect.width * 0.525,
                rect.y + rect.height * 0.17,
                rect.width * 0.355,
                rect.height * 0.385,
              )
            : face.getBoundingClientRect();
        const cx = target.left + target.width / 2,
          cy = target.top + target.height / 2;
        const portal = document.createElement("div");
        portal.className = "course-portal";
        portal.setAttribute("aria-hidden", "true");
        // Freeze the selected plate in screen coordinates, independent of hover.
        const copy = source.cloneNode(true) as SVGSVGElement;
        const prefix = "opening-" + id;
        copy.querySelectorAll("[id]").forEach((el) => (el.id = prefix + el.id));
        copy.querySelectorAll("[fill],[clip-path]").forEach((el) => {
          for (const attr of ["fill", "clip-path"]) {
            const v = el.getAttribute(attr);
            if (v?.startsWith("url(#"))
              el.setAttribute(attr, v.replace("url(#", "url(#" + prefix));
          }
        });
        copy.querySelector("a")?.removeAttribute("href");
        Object.assign(copy.style, {
          position: "absolute",
          left: rect.left + "px",
          top: rect.top + "px",
          width: rect.width + "px",
          height: rect.height + "px",
          transform: "none",
          transformOrigin: cx - rect.left + "px " + (cy - rect.top) + "px",
        });
        portal.append(copy);
        document.body.append(portal);
        const scale =
          Math.max(innerWidth / target.width, innerHeight / target.height) *
          2.6;
        portal.animate(
          [{ background: "transparent" }, { background: "#aed8ff" }],
          { duration: 520, fill: "forwards" },
        );
        const zoom = copy.animate(
          [
            { transform: "scale(1)" },
            {
              transform:
                "translate(" +
                (innerWidth / 2 - cx) +
                "px," +
                (innerHeight / 2 - cy) +
                "px) scale(" +
                scale +
                ")",
            },
          ],
          {
            duration: 710,
            easing: "cubic-bezier(.67,.02,.22,1)",
            fill: "both",
          },
        );
        copy
          .querySelector(".plate-label")
          ?.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 340,
            fill: "forwards",
          });
        await zoom.finished;
        const clear = () => {
          observer.disconnect();
          clearTimeout(timeout);
          portal
            .animate([{ opacity: 1 }, { opacity: 0 }], {
              duration: 390,
              fill: "forwards",
            })
            .finished.then(() => portal.remove());
        };
        const observer = new MutationObserver(() => {
          if (document.querySelector(".lesson")) clear();
        });
        const timeout = setTimeout(clear, 3000);
        observer.observe(document.body, { childList: true, subtree: true });
        router.push(href);
      }}
    >
      {children}
      <g
        className="plate-label"
        transform={"translate(1163 " + (index === 0 ? 426 : 516) + ")"}
      >
        <rect
          x={-labelWidth / 2}
          y="-39"
          width={labelWidth}
          height="78"
          rx="39"
          fill="#073580"
          fillOpacity=".94"
          stroke="#d6efff"
          strokeWidth="3"
        />
        <text
          y="15"
          fill="white"
          textAnchor="middle"
          fontSize="46"
          fontWeight="600"
          fontFamily="Arial,sans-serif"
        >
          {title}
        </text>
      </g>
    </a>
  );
}

// Normalized positions, edge lengths and phase offsets in the hero.
const cubes = [
  [51, 24, 3.9, 1.3],
  [92, 35, 2.7, 4.2],
  [48, 69, 2.4, 5.8],
  [86, 76, 4.7, 2.7],
  [84, 19, 1.7, 6.7],
  [37, 86, 2, 8.9],
];
const faces = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(270deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];
const topPlate =
  "M879 350 Q879 327 913 304 L1118 177 Q1168 148 1230 172 L1436 260 Q1472 275 1470 303 L1469 331 Q1469 348 1445 361 L1211 506 Q1168 533 1106 513 L905 414 Q879 404 879 384 Z";

// Complete the occluded glass surfaces so no part of another plate moves with them.
function GlassPlate({ id, clear }: { id: string; clear: boolean }) {
  const surface =
    "M897 463 L1115 332 Q1162 306 1222 328 L1425 434 Q1470 457 1422 484 L1212 601 Q1162 630 1105 609 L901 527 Q852 503 897 463Z";
  const rim =
    "M878 493 Q878 516 901 527 L1105 609 Q1162 630 1212 601 L1422 484 Q1447 469 1447 454 L1447 492 Q1447 511 1422 526 L1212 644 Q1162 672 1105 650 L901 568 Q878 557 878 534Z";
  return (
    <svg
      viewBox="0 0 1672 941"
      preserveAspectRatio="none"
      style={{ transformOrigin: clear ? "70% 66%" : "70% 52%" }}
    >
      <defs>
        <linearGradient id={id + "-edge"}>
          {[
            "#376dd0",
            "#f5ffff",
            "#75afff",
            "#e4f4ff",
            "#548ff0",
            "#d8faff",
            "#ffffff",
            "#79b8ff",
            "#4189ee",
          ].map((color, i) => (
            <stop key={i} offset={i / 8} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={id + "-face"} x1="30%" y1="0%" x2="60%" y2="100%">
          <stop stopColor={clear ? "#7fbaff" : "#3689ff"} />
          <stop offset=".42" stopColor={clear ? "#bbdcff" : "#65afff"} />
          <stop offset=".69" stopColor={clear ? "#edf7ff" : "#94ceff"} />
          <stop offset=".71" stopColor={clear ? "#fff" : "#d3f4ff"} />
          <stop offset=".73" stopColor={clear ? "#eaf5ff" : "#96ceff"} />
          <stop offset="1" stopColor={clear ? "#c4dbff" : "#79baff"} />
        </linearGradient>
      </defs>
      <g
        transform={
          clear ? "translate(74 153) scale(.94 .96)" : "translate(0 0)"
        }
        opacity={clear ? 0.78 : 0.96}
      >
        <CourseFace index={clear ? 2 : 1}>
          {" "}
          <path
            d={rim}
            fill={"url(#" + id + "-edge)"}
            stroke="#eafaff"
            strokeWidth="2"
          />
          <path
            d={surface}
            fill={"url(#" + id + "-face)"}
            stroke="white"
            strokeWidth="5"
          />
          <path
            d={surface}
            fill="none"
            stroke="#367de9"
            strokeOpacity=".42"
            strokeWidth="2"
          />
        </CourseFace>{" "}
      </g>
    </svg>
  );
}
export default function Sky() {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useSceneMotion();
  useEffect(() => {
    const sky = ref.current!;
    const header = sky.closest("header")!;
    const stack = sky.querySelector<HTMLElement>(".code-stack")!;
    const plates = Array.from(stack.querySelectorAll("svg"));
    let spread = 0,
      pitch = 0,
      yaw = 0;
    let pinned = false,
      keyboard = false;
    let over = false,
      aimX = 0,
      aimY = 0;
    const nodes = Array.from(sky.querySelectorAll("button"));
    const solids = nodes.map((node) => node.querySelector("span")!);
    const winds = Array.from(sky.querySelectorAll<HTMLElement>(".wind"));
    const sizes = nodes.map(() => ({ x: 0, y: 0 }));
    let width = 0,
      height = 0;
    function measure() {
      width = sky.clientWidth;
      height = sky.clientHeight;
      sizes.forEach((s, i) => {
        s.x = nodes[i].offsetLeft;
        s.y = nodes[i].offsetTop;
      });
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(sky);
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    let px = 0,
      py = 0,
      gap = 0,
      target = 0,
      x = 0,
      y = 0;
    let release: ReturnType<typeof setTimeout>;
    function track(e: PointerEvent) {
      if (!e.isPrimary) return;
      clearTimeout(release);
      const box = sky.getBoundingClientRect();
      px = e.clientX - box.left;
      py = e.clientY - box.top;
      if (e.pointerType === "touch" && e.type === "pointerdown") {
        const hit = !!(e.target as Element).closest(".course-face");
        stack.toggleAttribute("data-touch-preview", hit && !pinned && enabled);
        pinned = hit;
      } else if (e.pointerType === "mouse") {
        pinned = false;
        stack.removeAttribute("data-touch-preview");
      }
      // Use a stable hit area across the gaps between moving plates.
      const artWidth = stack.offsetWidth;
      aimX = (px - width + artWidth * 0.3) / (artWidth * 0.18);
      aimY = (py - height * 0.5) / (height * 0.33);
      over =
        !(e.target as Element).closest(".crystal") &&
        Math.abs(aimX) < 1.02 &&
        Math.abs(aimY) < (over ? 1.32 : 1.03);
      if (gap < 1) {
        x = px;
        y = py;
      }
      target = Math.min(175, width * 0.19) * (e.buttons ? 1.45 : 1);
      if (!enabled) mask(px, py, target);
    }
    function leave() {
      over = false;
      target = 0;
      if (!enabled) mask(px, py, 0);
    }
    function mask(a: number, b: number, r: number) {
      sky.style.setProperty("--cx", a + "px");
      sky.style.setProperty("--cy", b + "px");
      sky.style.setProperty("--gap", r + "px");
    }
    stack.addEventListener(
      "focusin",
      (e) => {
        keyboard = (e.target as Element).matches(":focus-visible");
      },
      options,
    );
    stack.addEventListener(
      "focusout",
      () => {
        keyboard = false;
      },
      options,
    );
    header.addEventListener("pointermove", track, options);
    header.addEventListener("pointerdown", track, options);
    header.addEventListener(
      "pointerleave",
      (e) => {
        if (e.pointerType === "mouse") leave();
      },
      options,
    );
    header.addEventListener(
      "pointerup",
      (e) => {
        if (e.pointerType === "mouse") track(e);
        else release = setTimeout(leave, 280);
      },
      options,
    );
    header.addEventListener("pointercancel", leave, options);
    window.addEventListener("blur", leave, options);
    window.addEventListener(
      "scroll",
      () => {
        pinned = false;
        leave();
      },
      options,
    );

    let frame = 0,
      last = 0,
      time = 0,
      visible = false;
    const { sin, cos } = Math;
    function render(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      const ease = 1 - Math.exp(-dt * 9);
      if (
        Math.abs(target - gap) > 0.05 ||
        (target && Math.abs(x - px) + Math.abs(y - py) > 0.2)
      ) {
        x += (px - x) * ease;
        y += (py - y) * ease;
        gap += (target - gap) * ease;
        mask(x, y, gap);
      }
      const strength = gap / Math.max(175, gap);
      const dx = (x / width - 0.5) * strength,
        dy = (y / height - 0.5) * strength;
      const scale = Math.min(1, width / 1050);
      stack.style.transform =
        "translate3d(" +
        -dx * 20 +
        "px," +
        (scale * sin(time * 1.32) * 15 - dy * 19) +
        "px,0)";
      const open = over || keyboard || pinned;
      stack.classList.toggle("expanded", open);
      if (open || spread > 0.0001) {
        const blend = 1 - Math.exp(-dt * (open ? 8 : 6));
        spread += ((open ? 1 : 0) - spread) * blend;
        pitch += ((over ? -aimY * 10 : 0) - pitch) * blend;
        yaw += ((over ? aimX * 13 : 0) - yaw) * blend;
        if (spread <= 0.0001) spread = pitch = yaw = 0;
        plates.forEach((plate, i) => {
          const depth = i - 1;
          const weight = 1 + depth * 0.17;
          plate.style.transform =
            "perspective(1050px) translate3d(" +
            yaw * depth * scale * 0.95 +
            "px," +
            -depth * spread * height * 0.092 +
            "px,0) rotateX(" +
            pitch * weight +
            "deg) rotateY(" +
            yaw * weight +
            "deg)";
        });
      }
      winds.forEach((layer, i) => {
        const speed = [0.13, 0.19, 0.24, 0.155][i];
        const offset = sin(time * speed + i * 3) * width * 0.075;
        layer.style.transform =
          "translate3d(" +
          (offset - dx * 12 * (i + 1)) +
          "px," +
          (cos(time * 0.33 + i) * 10 - dy * (8 + i * 7)) +
          "px,0)";
      });
      nodes.forEach((node, i) => {
        const seed = cubes[i][3],
          t = time * (0.68 + 0.045 * i);
        const s = sizes[i];
        if (!s.x) return;
        const near =
          Math.max(0, 1 - Math.hypot(x - s.x, y - s.y) / 190) * strength;
        const u =
          scale * (22 * sin(t + seed) + 12 * cos(t * 1.79 + 2 * seed)) -
          dx * (14 + i * 5) +
          (s.x - x) * near * 0.15;
        const vertical =
          scale * (24 * cos(t * 1.21 + seed) + 10 * sin(t * 0.59 + seed)) -
          dy * 23 +
          (s.y - y) * near * 0.15;
        const v = i === 4 ? vertical * 0.35 : vertical;
        node.style.transform =
          "translate(-50%,-50%) translate3d(" + u + "px," + v + "px,0)";
        const z = 1 + 0.09 * sin(t * 0.81 + seed) + 0.12 * near;
        solids[i].style.transform =
          "scale3d(" +
          z +
          "," +
          z +
          "," +
          z +
          ") rotateX(" +
          (seed + t * 0.51) +
          "rad) rotateY(" +
          (seed * 3 + t * 0.68) +
          "rad) rotateZ(" +
          (seed - t * 0.32) +
          "rad)";
      });
      if (visible && enabled) frame = requestAnimationFrame(render);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      sky.classList.toggle("out-of-view", !visible);
      if (visible && enabled) {
        last = performance.now();
        frame = requestAnimationFrame(render);
      }
    });
    observer.observe(sky);
    mask(0, 0, 0);
    return () => {
      cancelAnimationFrame(frame);
      plates.forEach((plate) => plate.style.removeProperty("transform"));
      stack.classList.remove("expanded");
      stack.removeAttribute("data-touch-preview");
      events.abort();
      resize.disconnect();
      observer.disconnect();
      clearTimeout(release);
    };
  }, [enabled]);

  function pop(node: HTMLButtonElement) {
    const body = node.querySelector("b")!;
    const halo = node.querySelector("em")!;
    [body, halo].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    if (enabled)
      body.animate(
        [
          {
            easing: "cubic-bezier(.26,.02,.25,1)",
            transform: "translateY(0) scale(1)",
          },
          {
            easing: "cubic-bezier(.26,.02,.25,1)",
            transform: "translateY(-85%) scale(1.19)",
            offset: 0.24,
          },
          {
            easing: "cubic-bezier(.26,.02,.25,1)",
            transform: "translateY(11%) scale(.99)",
            offset: 0.58,
          },
          {
            easing: "cubic-bezier(.26,.02,.25,1)",
            transform: "translateY(-5%) scale(1.015)",
            offset: 0.78,
          },
          {
            easing: "cubic-bezier(.26,.02,.25,1)",
            transform: "translateY(0) scale(1)",
          },
        ],
        { duration: 950, easing: "linear", composite: "replace" },
      );
    halo.animate(
      [
        { opacity: 1, transform: "scale(.65)" },
        { opacity: 0, transform: enabled ? "scale(2.9)" : "scale(.95)" },
      ],
      { duration: 730, easing: "ease-out" },
    );
  }
  return (
    <span ref={ref} className="sky">
      <span className="mist" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span className="wind" key={i} />
        ))}
      </span>
      <span className="code-stack">
        <GlassPlate id="lower" clear />
        <GlassPlate id="middle" clear={false} />
        <svg
          viewBox="0 0 1672 941"
          preserveAspectRatio="none"
          style={{ transformOrigin: "70% 36%" }}
        >
          <defs>
            <clipPath id="stack-shape">
              <path d={topPlate} />
            </clipPath>
          </defs>
          <CourseFace index={0}>
            <image
              href="/sky.png"
              width="1672"
              height="941"
              clipPath="url(#stack-shape)"
            />
          </CourseFace>
        </svg>
      </span>
      {cubes.map(([x, y, size], i) => (
        <button
          key={i}
          type="button"
          aria-label={"Pop glass cube " + (i + 1)}
          className="crystal"
          style={{
            left: x + "%",
            top: y + "%",
            width: "clamp(33px," + size + "vw,96px)",
          }}
          onClick={(e) => pop(e.currentTarget)}
        >
          <em aria-hidden="true" />
          <b>
            <span>
              {faces.map((angle) => (
                <i
                  key={angle}
                  style={{ transform: angle + " translateZ(var(--half))" }}
                />
              ))}
            </span>
          </b>
        </button>
      ))}
    </span>
  );
}
