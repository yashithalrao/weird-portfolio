// // src/components/InstaPost.jsx
// import React, { useEffect, useRef, useState } from "react";
// import "../styles/instapost.css";

// /**
//  * InstaPost wrapper
//  *
//  * Props:
//  *  - children: the section content (About, Timeline, etc.)
//  *  - handle: string shown as profile handle (default: 'igotextrachromosome')
//  *  - avatar: path to avatar image in /public (optional)
//  *  - time: small timestamp / label for the post (optional)
//  *  - accent: hex color for story ring glow (optional)
//  *
//  * Usage:
//  *  <InstaPost handle="igotextrachromosome" avatar="/assets/crazy-photo.jpg" time="Now" accent="#ff66b3">
//  *    <AboutSection />
//  *  </InstaPost>
//  */
// export default function InstaPost({
//   children,
//   handle = "igotextrachromosome",
//   avatar = "/assets/crazy-photo.jpg",
//   time = "",
//   accent = "#7b6ef0",
// }) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el || !("IntersectionObserver" in window)) {
//       setInView(true);
//       return;
//     }

//     const obs = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           // consider in view when at least 35% visible
//           if (entry.isIntersecting && entry.intersectionRatio > 0.35) {
//             setInView(true);
//             // don't un-set to allow persistent "played" state
//           }
//         });
//       },
//       { threshold: [0.02, 0.35, 0.75] }
//     );

//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);

//   // inline style for story ring accent
//   const ringStyle = { boxShadow: `0 8px 28px ${accent}33, 0 0 18px ${accent}33` };
//   const accentBorder = { borderColor: accent };

//   return (
//     <div className={`insta-post-root ${inView ? "in-view" : ""}`} ref={ref}>
//       <div className="insta-post-card" role="article" aria-live="polite">
//         <div className="insta-topbar">
//           <div className="insta-profile">
//             <div className="insta-ring" style={ringStyle}>
//               {avatar ? (
//                 <img src={avatar} alt={`${handle} avatar`} className="insta-avatar" />
//               ) : (
//                 <div className="insta-avatar fallback" />
//               )}
//             </div>
//             <div className="insta-meta">
//               <div className="insta-handle">{handle}</div>
//               <div className="insta-time">{time}</div>
//             </div>
//           </div>

//           <div className="insta-actions">
//             <button className="insta-action">⋯</button>
//           </div>
//         </div>

//         <div className="insta-content" style={accentBorder}>
//           {/* content area — we add a subtle reveal animation class */}
//           <div className={`insta-content-inner ${inView ? "reveal" : ""}`}>{children}</div>
//         </div>

//         <div className="insta-footer">
//           <div className="insta-footer-left">
//             <button className="react-btn">♡</button>
//             <button className="react-btn">💬</button>
//             <button className="react-btn">↗</button>
//           </div>
//           <div className="insta-footer-right">
//             <div className="insta-caption">— {handle}’s chaotic post</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// src/components/InstaPost.jsx
import React, { useEffect, useRef, useState } from "react";
import "../styles/instapost.css";

/**
 * InstaPost wrapper (with like + double-tap to like)
 *
 * Props:
 *  - children: section content
 *  - handle, avatar, time, accent
 */
export default function InstaPost({
  children,
  handle = "igotextrachromosome",
  avatar = "/assets/crazy-photo.jpg",
  time = "",
  accent = "#7b6ef0",
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  // like states
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false); // show big heart burst on double-tap
  const burstTimeoutRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.35) {
            setInView(true);
          }
        });
      },
      { threshold: [0.02, 0.35, 0.75] }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // cleanup any pending burst timeout
  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    };
  }, []);

  const toggleLike = (value) => {
    setLiked((prev) => (typeof value === "boolean" ? value : !prev));
  };

  // double-click (or double-tap) handler on content area
  const onContentDoubleClick = (e) => {
    // like if not already liked; show burst animation either way
    toggleLike(true);
    triggerBurst();
  };

  const triggerBurst = () => {
    setBurst(true);
    if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    burstTimeoutRef.current = setTimeout(() => setBurst(false), 700);
  };

  const ringStyle = { boxShadow: `0 8px 28px ${accent}33, 0 0 18px ${accent}33` };
  const accentBorder = { borderColor: accent };

  return (
    <div className={`insta-post-root ${inView ? "in-view" : ""}`} ref={ref}>
      <div className="insta-post-card" role="article" aria-live="polite">
        <div className="insta-topbar">
          <div className="insta-profile">
            <div className="insta-ring" style={ringStyle}>
              {avatar ? (
                <img src={avatar} alt={`${handle} avatar`} className="insta-avatar" />
              ) : (
                <div className="insta-avatar fallback" />
              )}
            </div>
            <div className="insta-meta">
              <div className="insta-handle">{handle}</div>
              <div className="insta-time">{time}</div>
            </div>
          </div>

          <div className="insta-actions">
            <button className="insta-action" aria-label="Post options">⋯</button>
          </div>
        </div>

        {/* content area - double-click listener for like */}
        <div
          className="insta-content"
          style={accentBorder}
          onDoubleClick={onContentDoubleClick}
          onTouchStart={(e) => {
            // mobile double-tap detection fallback: use the browser's dblclick event if supported
            // (onTouchStart + onDoubleClick together usually work on mobile browsers)
          }}
        >
          {/* big heart burst overlay */}
          {burst && (
            <div className="heart-burst" aria-hidden>
              <svg viewBox="0 0 24 24" className="heart-burst-svg" width="120" height="120">
                <path
                  d="M12 21s-7.5-4.8-9.3-7.1C.9 11.8 3.1 7.5 7 6.4c2.1-.6 4.1.2 5 1.4.9-1.2 2.9-2 5-1.4 3.9 1.1 6.1 5.4 4.3 7.5C19.5 16.3 12 21 12 21z"
                  fill="#ff2e63"
                />
              </svg>
            </div>
          )}

          {/* wrap inner content to animate reveal */}
          <div className={`insta-content-inner ${inView ? "reveal" : ""}`}>{children}</div>
        </div>

        <div className="insta-footer">
          <div className="insta-footer-left">
            {/* Heart button */}
            <button
              className={`react-btn heart-btn ${liked ? "liked" : ""}`}
              onClick={() => toggleLike()}
              aria-pressed={liked}
              aria-label={liked ? "Unlike" : "Like"}
            >
              {liked ? (
                // filled heart (red)
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 21s-7.5-4.8-9.3-7.1C.9 11.8 3.1 7.5 7 6.4c2.1-.6 4.1.2 5 1.4.9-1.2 2.9-2 5-1.4 3.9 1.1 6.1 5.4 4.3 7.5C19.5 16.3 12 21 12 21z"
                    fill="#ff2e63"
                  />
                </svg>
              ) : (
                // outline heart
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M20.8 4.6a5.6 5.6 0 0 0-7.9 0L12 5.5l-0.9-0.9a5.6 5.6 0 1 0-7.9 7.9L12 22.3l8.8-9.8a5.6 5.6 0 0 0 0-7.9z"
                    fill="none"
                    stroke="#333"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            {/* Comment & share icons (non-interactive by default) */}
            <button className="react-btn" aria-label="Comment">💬</button>
            <button className="react-btn" aria-label="Share">↗</button>
          </div>

          <div className="insta-footer-right">
            <div className="insta-caption">— {handle}’s chaotic post</div>
          </div>
        </div>
      </div>
    </div>
  );
}
