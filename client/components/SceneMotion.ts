"use client";
import { createContext, useContext, useEffect, useState } from "react";

export const SceneMotion = createContext(false);
export const useSceneMotion = () => useContext(SceneMotion);

export function useMotionPreference() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const system = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let preference = null;
      try {
        preference = localStorage.getItem("cloudlearn.motion");
      } catch {}
      setEnabled(preference === null ? !system.matches : preference === "on");
    }
    sync();
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, []);
  function toggle() {
    setEnabled(!enabled);
    try {
      localStorage.setItem("cloudlearn.motion", enabled ? "off" : "on");
    } catch {}
  }
  return [enabled, toggle] as const;
}
