// src/components/Hobbies.jsx
import React, { useMemo, useState, useCallback, useEffect } from "react";
import "../styles/hobbies.css";
import { HOBBIES } from "../data/hobbies";

/**
 * Hobbies — chaotic confession wall
 *
 * Usage:
 *   import Hobbies from "../components/Hobbies";
 *   <Hobbies />
 *
 * Notes:
 * - Images should live in /public/assets/ (paths set in data file).
 * - Cards have small random rotations for 'unhinged' vibe.
 */

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export default function Hobbies() {
  // create stable pseudo-random rotation angles per hobby using index + seed
  const rotations = useMemo(() => {
    return HOBBIES.map((_, i) => {
      // deterministic-ish angle between -8 and +8
      const seed = (i * 9973) % 100;
      const angle = (Math.sin(seed * 1.618) * 7) | 0; // -7..7
      return clamp(angle, -9, 9);
    });
  }, []);

  const [modal, setModal] = useState({ open: false, item: null });

  const openModal = useCallback((item) => {
    setModal({ open: true, item });
  }, []);

  const closeModal = useCallback(() => {
    setModal({ open: false, item: null });
  }, []);

  // close on esc
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeModal]);

  return (
    <section className="hobbies-section" aria-labelledby="hobbies-heading">
      <div className="hobbies-inner">
        <div className="hobbies-header">
          <h3 id="hobbies-heading">💀Hobbies</h3>
          
        </div>

        <div className="hobbies-grid">
          {HOBBIES.map((h, idx) => (
            <article
              key={h.id}
              className="hobby-card"
              style={{ transform: `rotate(${rotations[idx]}deg)` }}
            >
              <button
                className="hobby-media"
                onClick={() => openModal(h)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(h);
                  }
                }}
                aria-label={`Open ${h.title}`}
              >
                <img src={h.img} alt={h.alt} draggable={false} />
                <div className="hobby-glitch" aria-hidden />
              </button>

              <div className="hobby-body">
                <h4 className="hobby-title">{h.title}</h4>
                <p className="hobby-caption">{h.caption}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="hobbies-note">Hover cards for glitch. Click to enlarge.</p>

        {/* Modal */}
        {modal.open && modal.item && (
          <div className="hobby-modal" role="dialog" aria-modal="true" aria-label={`${modal.item.title} image`}>
            <div className="hobby-modal-backdrop" onClick={closeModal} />
            <div className="hobby-modal-content" role="document">
              <button className="hobby-modal-close" onClick={closeModal} aria-label="Close">✕</button>
              <div className="hobby-modal-imgwrap">
                <img src={modal.item.img} alt={modal.item.alt} draggable={false} />
              </div>
              <div className="hobby-modal-meta">
                <h3>{modal.item.title}</h3>
                <p>{modal.item.caption}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
