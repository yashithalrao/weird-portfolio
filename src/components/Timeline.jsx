// src/components/Timeline.jsx
import React from "react";
import "../styles/timeline-evolution.css";

export default function TimelineEvolution() {
  const timeline = [
    {
      id: "jee",
      title: "JEE Mains",
      year: "2023",
      caption: "Failed ts cause I decided to be funny w gae group",
      img: "/assets/evolution/jee.png",
      status: "ape",
    },
    {
      id: "ngen",
      title: "Ngen Soft Solution",
      year: "2024",
      caption: "legit begged my mom to help me",
      img: "/assets/evolution/ngen.png",
      status: "developing",
    },
    {
      id: "sansera",
      title: "SANERA Eng.",
      year: "2025",
      caption: "worked in a mech company holy",
      img: "/assets/evolution/sansera.png",
      status: "upright",
    },
    {
      id: "pesuio",
      title: "PESU IO",
      year: "2025",
      caption: "teaching(touching?) kids LLMs",
      img: "/assets/evolution/pesu.png",
      status: "intellectual",
    },
    {
      id: "samsung",
      title: "Upcoming Intern @ Samsung",
      year: "2026",
      caption: "dk how i pulled ts",
      img: "/assets/evolution/samsung.png",
      status: "peak",
    },
    {
      id: "future",
      title: "homeless",
      year: "Future",
      caption: "will be on street cause idk shi",
      img: "/assets/evolution/homeless.png",
      status: "fallen",
    },
  ];

  return (
    <section className="timeline-evolution">
      <h3 className="evolution-title">The lore</h3>
      <div className="evolution-track">
        {timeline.map((stage, i) => (
          <div
            key={stage.id}
            className={`evolution-stage ${stage.status}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="stage-img">
              <img src={stage.img} alt={stage.title} draggable={false} />
            </div>
            <div className="stage-info">
              <h4>{stage.title}</h4>
              <p className="stage-year">{stage.year}</p>
              <p className="stage-caption">{stage.caption}</p>
            </div>
          </div>
        ))}
        <div className="evolution-line"></div>
      </div>
    </section>
  );
}
