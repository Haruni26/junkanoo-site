const groups = [
  {
    name: "The Valley Boys",
    history:
      'Founded in 1958 by Winston "Gus" Cooper. The Valley Boys are one of the most iconic Junkanoo groups, known for bold colors, massive pieces, and high-energy performances. Who are we? The Valley',
  },
  {
    name: "The Saxons",
    history:
      "Founded in 1965, The Saxons are famous for their disciplined formations and traditional approach to Junkanoo.",
  },
  {
    name: "One Family",
    history:
      "One Family emphasizes unity and storytelling, blending modern techniques with cultural roots. When you hear hallelujah, you know it's One Family.",
  },
  {
    name: "Roots",
    history:
      "Roots focuses on cultural preservation, highlighting African heritage and traditional Junkanoo rhythms.",
  },
];

export default function GroupsSection() {
  return (
    <section id="groups" className="festival">
      <div className="spread directory">
        <div>
          <p className="label">01 / On parade</p>
          <h2>The groups</h2>
          <svg className="plumes" viewBox="-180 -178 360 180" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <g key={i} transform={`rotate(${(i-7)*12})`}>
                <path fill={["#ff7961","#ffcb36","#51dac3","#ff99c1","#fff2d8"][i%5]}
                  d="M0 -34 L-11 -100 L-5 -94 L-14 -123 L-6 -115 L-16 -145 L0 -175 L16 -145 L6 -115 L14 -123 L5 -94 L11 -100 Z"/>
                <path fill="#073d3b" d="M0 -156 L3 -119 L0 -55 L-3 -119Z"/>
                <path fill="#ffcb36" d="M0 -69 L5 -38 L0 -25 L-5 -38Z"/>
              </g>
            ))}
            <circle r="23" fill="#ff7961" />
          </svg>
        </div>
        <div>
          {groups.map((group, i) => (
            <details name="group" key={group.name} open={i === 0}>
              <summary>{group.name}</summary>
              <p>{group.history}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
