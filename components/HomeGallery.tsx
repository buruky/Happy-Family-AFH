"use client";

import { useState } from "react";
import { Carousel } from "@/components/Carousel";
import { Photo } from "@/components/Photo";
import { homes, photos } from "@/content/site";

/** "Life inside our homes" gallery with a switch between homes. Same rooms, same layout for each. */
export function HomeGallery() {
  const [slug, setSlug] = useState(homes[0].slug);
  const home = homes.find((h) => h.slug === slug)!;

  return (
    <>
      <div className="chip-options gallery-switch" role="radiogroup" aria-label="Choose a home">
        {homes.map((h) => (
          <label key={h.slug} className="chip-option">
            <input type="radio" name="gallery-home" value={h.slug} checked={h.slug === slug} onChange={() => setSlug(h.slug)} />
            <span>{h.name}</span>
          </label>
        ))}
      </div>
      {/* key resets the carousel to the first photo when the home changes */}
      <Carousel key={slug} label={`Photos inside our ${home.name} home`} itemName="photo" variant="gallery">
        {photos.inside(slug).map((p) => (
          <figure key={p.src}>
            <Photo src={p.src} alt={`${home.name}: ${p.alt}`} label={`${home.name} ${p.label.toLowerCase()}`} shape="square" />
            <figcaption>{p.label}</figcaption>
          </figure>
        ))}
      </Carousel>
    </>
  );
}
