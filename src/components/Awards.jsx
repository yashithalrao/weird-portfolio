// src/components/Awards.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/awards.css";
import { AWARDS } from "../data/awards";

/**
 * Awards grid with hover "fake certificate" reveal.
 * Drop <Awards /> into About.jsx where you want it.
 */
export default function Awards() {
  // the name shown on the fake certificate — change if you want
  const certificateName = "Yashitha";

  return (
    <section className="awards-section" aria-labelledby="awards-heading">
      <div className="awards-inner">
        <h3 id="awards-heading" className="awards-title">
          🏅 Awards & Honors
          <span className="awards-sub"> — bragging rights</span>
        </h3>

        <div className="awards-grid">
          {AWARDS.map((a, i) => (
            <motion.article
              className="award-card"
              key={a.id}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <div className="award-left">
                <div className="award-emoji" aria-hidden>
                  {a.emoji}
                </div>
              </div>

              <div className="award-main">
                <div className="award-head">
                  <div className="award-title">{a.title}</div>
                </div>
                <div className="award-desc">{a.desc}</div>
              </div>

              {/* certificate that appears on hover (CSS handles show/hide) */}
              <div className="award-certificate" aria-hidden>
                <div className="certificate-paper">
                  <div className="certificate-header">Certificate of Achievement</div>
                  <div className="certificate-body">
                    <div className="certificate-name">{certificateName}</div>
                    <div className="certificate-sub">For excessive brainrot & accomplishments</div>
                    <div className="certificate-seal">🏅</div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
