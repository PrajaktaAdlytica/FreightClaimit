import React from "react";
import "./team.css";

const people = [
  {
    "name": "Zora Hrivnáková",
    "role": "Claims Workflow Lead",
    "bio": "Maps the handoff from reporting damage or loss to preparing a claim for human review.",
    "image": "/team-portraits/zora-hrivnakova.jpg"
  },
  {
    "name": "Vojtech Kmeť",
    "role": "Freight Evidence Lead",
    "bio": "Defines how shipping records, inspection notes, and outstanding evidence requests stay attached to a claim.",
    "image": "/team-portraits/vojtech-kmet.jpg"
  },
  {
    "name": "Tamara Biháriová",
    "role": "Product Designer",
    "bio": "Designs the claims workspace around case owners, missing records, and the next review step.",
    "image": "/team-portraits/tamara-bihariova.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-freightclaimkit" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Bratislava, Slovakia</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the FreightClaimKit team</Heading>
          <p>The perspectives behind FreightClaimKit’s work on reconstructing freight claims from a usable record.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
