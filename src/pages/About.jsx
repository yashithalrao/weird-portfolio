
// // src/pages/About.jsx
// import React from "react";
// import { motion } from "framer-motion";
// import "../styles/about.css";
// import "../styles/instapost.css"; // the insta-post wrapper styles
// import Timeline from "../components/Timeline";
// import Awards from "../components/Awards";
// import Hobbies from "../components/Hobbies";
// import SkillsRunnerReveal from "../components/SkillsRunnerReveal";
// import InstaPost from "../components/InstaPost";

// export default function About() {
//   return (
//     // `insta-feed` enables scroll-snap for posts

//     // inside src/pages/About.jsx — replace existing return block's outer structure with this


//     <main className="about-page insta-feed">
//       {/* Hero as its own InstaPost */}
//       <InstaPost
//         handle="igotextrachromosome"
//         avatar="/assets/crazy-photo.jpeg"
//         time="Now"
//         accent="#7b6ef0"
//       >
//         <motion.section
//           className="about-hero"
//           initial={{ opacity: 0, y: 8 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           aria-labelledby="about-heading"
//         >
//           <div className="hero-inner">
//             {/* PHOTO */}
//             <motion.div
//               className="hero-photo-wrap"
//               initial={{ rotate: 0 }}
//               whileHover={{ rotate: -1, scale: 1.02 }}
//               transition={{ type: "spring", stiffness: 220, damping: 18 }}
//               aria-hidden
//             >
//               <motion.img
//                 src="/assets/crazy-photo.jpeg"
//                 alt="Yashitha — chaotic portrait"
//                 className="hero-photo"
//                 initial={{ filter: "grayscale(8%) contrast(1)" }}
//                 whileHover={{ filter: "saturate(1.08) contrast(1.03)" }}
//                 transition={{ duration: 0.25 }}
//                 draggable={false}
//               />
//               <div className="photo-glitch" aria-hidden />
//             </motion.div>

//             {/* TEXT */}
//             <div className="hero-text">
//               <h1 id="about-heading" className="hero-name">
//                 igotextrachromosome
//               </h1>
//               <p className="hero-one-liner">Tall [6'2] | Nonchalant | Competitive reel liker</p>

//               <p className="hero-desc">
//                 i like building (home w u 😉), sleeping and playing chess.
//                 im cool like that. pls hire me.
//               </p>

//               <div className="hero-ctas">
//                 <a
//                   className="btn primary"
//                   href="https://youtu.be/dQw4w9WgXcQ?si=9-6ncptSz-vTQNAa"
//                   rel="noreferrer"
//                 >
//                   Contact Me!
//                 </a>
//               </div>
//             </div>
//           </div>
//         </motion.section>
//       </InstaPost>

//       {/* Timeline wrapped as a post */}
//       <InstaPost handle="the_lore" avatar="/assets/evolution/jee.png" time="The lore" accent="#b38bff">
//         <div style={{ paddingTop: 6 }}>
//           <h2 style={{ textAlign: "center", margin: "6px 0 18px", fontSize: 20, fontWeight: 900 }}>
//             THE LORE
//           </h2>
//           <Timeline mode="questline" />
//         </div>
//       </InstaPost>

//       {/* Awards post */}
//       <InstaPost handle="awards" avatar="/assets/medal.png" time="Bragging rights" accent="#ffd24a">
//         <Awards />
//       </InstaPost>

//       {/* Skills game / runner as a playable post */}
//       <InstaPost handle="games" avatar="/assets/use.png" time="Play now" accent="#6a5dea">
//         <div style={{ paddingTop: 6 }}>
//           <SkillsRunnerReveal playerImg="/assets/use.png" />
//         </div>
//       </InstaPost>

//       {/* Hobbies / confession wall */}
//       <InstaPost handle="confessions" avatar="/assets/joe-goldberg.png" time="Today" accent="#ff7ccf">
//         <Hobbies />
//       </InstaPost>
//       <p>More shit post coming!</p>
//     </main>
//   );
// }

// src/pages/About.jsx
import React from "react";
import { motion } from "framer-motion";
import "../styles/about.css";
import "../styles/instapost.css"; // insta-post wrapper styles
import Timeline from "../components/Timeline";
import Awards from "../components/Awards";
import Hobbies from "../components/Hobbies";
import SkillsRunnerReveal from "../components/SkillsRunnerReveal";
import InstaPost from "../components/InstaPost";

export default function About() {
  return (
    <>
      {/* full-bleed feed band that stretches to viewport edges */}
      <div className="insta-feed-band">
        <main className="about-page insta-feed">
          {/* Hero as its own InstaPost */}
          <InstaPost
            handle="igotextrachromosome"
            avatar="/assets/crazy-photo.jpeg"
            time="Now"
            accent="#7b6ef0"
          >
            <motion.section
              className="about-hero"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              aria-labelledby="about-heading"
            >
              <div className="hero-inner">
                {/* PHOTO */}
                <motion.div
                  className="hero-photo-wrap"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: -1, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  aria-hidden
                >
                  <motion.img
                    src="/assets/crazy-photo.jpeg"
                    alt="Yashitha — chaotic portrait"
                    className="hero-photo"
                    initial={{ filter: "grayscale(8%) contrast(1)" }}
                    whileHover={{ filter: "saturate(1.08) contrast(1.03)" }}
                    transition={{ duration: 0.25 }}
                    draggable={false}
                  />
                  <div className="photo-glitch" aria-hidden />
                </motion.div>

                {/* TEXT */}
                <div className="hero-text">
                  <h1 id="about-heading" className="hero-name">
                    igotextrachromosome
                  </h1>
                  <p className="hero-one-liner">Tall [6'2] | Nonchalant | Competitive reel liker</p>

                  <p className="hero-desc">
                    i like building (home w u 😉), sleeping and playing chess.
                    im cool like that. pls hire me.
                  </p>

                  <div className="hero-ctas">
                    <a
                      className="btn primary"
                      href="https://youtu.be/dQw4w9WgXcQ?si=9-6ncptSz-vTQNAa"
                      rel="noreferrer"
                    >
                      Contact Me!
                    </a>
                  </div>
                </div>
              </div>
            </motion.section>
          </InstaPost>

          {/* Timeline wrapped as a post */}
          <InstaPost handle="the_lore" avatar="/assets/evolution/jee.png" time="The lore" accent="#b38bff">
            <div style={{ paddingTop: 6 }}>
              <h2 style={{ textAlign: "center", margin: "6px 0 18px", fontSize: 20, fontWeight: 900 }}>
                THE LORE
              </h2>
              <Timeline mode="questline" />
            </div>
          </InstaPost>

          {/* Awards post */}
          <InstaPost handle="awards" avatar="/assets/medal.png" time="Bragging rights" accent="#ffd24a">
            <Awards />
          </InstaPost>

          {/* Skills game / runner as a playable post */}
          <InstaPost handle="games" avatar="/assets/use.png" time="Play now" accent="#6a5dea">
            <div style={{ paddingTop: 6 }}>
              <SkillsRunnerReveal playerImg="/assets/use.png" />
            </div>
          </InstaPost>

          {/* Hobbies / confession wall */}
          <InstaPost handle="confessions" avatar="/assets/joe-goldberg.png" time="Today" accent="#ff7ccf">
            <Hobbies />
          </InstaPost>

          <p style={{ textAlign: "center", color: "#6b7280", marginTop: 18 }}>More shit posts coming!</p>
        </main>
      </div>
    </>
  );
}
