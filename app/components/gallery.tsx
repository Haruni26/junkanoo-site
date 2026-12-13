import Image from "next/image";

const photos = [
  ["cowboyFloat.jpeg", "A cowboy float and horses under the streetlights"],
  ["costumes.jpeg", "Dancers in blue and yellow feathered costumes"],
  ["brass.JPG", "The brass section in green and gold"],
  ["sunset.jpeg", "An orange sky above the parade crowd"],
];

export default function Gallery() {
  return (
    <section id="gallery" className="festival">
      <div className="spread">
        <p className="label">03 / Photo gallery</p>
        <h2>On Bay Street</h2>
        <div className="photos">
          {photos.map(([file, alt]) => (
            <figure key={file}>
              <Image src={`/images/${file}`} alt={alt} width={750} height={1000}
                sizes="(min-width: 1200px) 275px, (min-width: 768px) 24vw, 46vw" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
