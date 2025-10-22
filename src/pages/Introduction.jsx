import React, { useEffect, Suspense, lazy } from "react";
import { useOutletContext } from "react-router-dom";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import "../styles/globals.css";
import "../styles/animations.css";

// lazy-load the 3D scene
const LabubuScene = lazy(() => import("../components/3D/LabubuScene"));

export default function Introduction() {
  // grab props from <App /> outlet context
  const { introRevealed, onIntroComplete } = useOutletContext();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    // if motion is reduced, skip the animation entirely
    if (prefersReduced) {
      const timer = setTimeout(() => onIntroComplete(), 1000);
      return () => clearTimeout(timer);
    }
  }, [prefersReduced, onIntroComplete]);

  return (
    <div
      className={`intro-root ${introRevealed ? "intro-hidden" : ""}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, rgba(123,110,240,0.9) 0%, rgba(42,29,122,1) 100%)",
        color: "#fff",
        overflow: "hidden",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* 3D Labubu model */}
      <Suspense fallback={<div className="intro-fallback">Loading Labubu…</div>}>
        <LabubuScene
          modelUrl="/optional-3d/labubu.glb" // adjust path to your .glb file
          prefersReducedMotion={prefersReduced}
          onAwaken={() => {
            // triggered when Labubu is clicked
            document.body.style.cursor = "wait";
            // give particle burst time to finish
            setTimeout(() => {
              document.body.style.cursor = "default";
              onIntroComplete(); // call App’s reveal handler
            }, 700);
          }}
        />
      </Suspense>

      {/* On-screen caption */}
      <div
        className="intro-caption"
        style={{
          position: "absolute",
          bottom: "80px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <div
          className="click-text"
          style={{
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1px",
            animation: "wiggle 1.6s ease-in-out infinite",
          }}
        >
          click to awaken
        </div>
        <div
          className="loading-line"
          style={{ opacity: 0.85, fontSize: "13px" }}
        >
          Loading delusions of grandeur…
        </div>
      </div>
    </div>
  );
}
