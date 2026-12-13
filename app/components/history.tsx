interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
}

const events: TimelineEvent[] = [
  {
    year: "17th–18th centuries",
    title: "West African Roots",
    desc: "Origins trace back to enslaved West Africans who were granted three days off during Christmas. They celebrated by masking and dancing with whatever materials were available, retaining cultural memory in a new land.",
  },
  {
    year: "1834",
    title: "Post-Emancipation",
    desc: "After slavery was abolished Junkanoo persisted as a powerful symbol of freedom and resistance. Costumes evolved from simple sea-sponges, fabric, and leaves to more structured paper designs.",
  },
  {
    year: "1950s–present",
    title: "Junkanoo Today",
    desc: "Junkanoo transformed into a highly organized and competitive show of music and dance. The introduction of cardboard and crepe paper allowed for the intricate, towering costumes seen on Bay Street and Shirley Street.",
  },
];

export default function History() {
  return (
    <section id="history" className="festival">
      <div className="spread">
        <p className="label">02 / Through the years</p>
        <h2>Junkanoo history</h2>
        <ol className="eras">
          {events.map(event => (
            <li key={event.year}>
              <span className="label">{event.year}</span>
              <h3>{event.title}</h3>
              <p>{event.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
