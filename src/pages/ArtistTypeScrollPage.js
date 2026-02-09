import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/images/Logo.png";

import digitalImg from "../assets/images/artist-types/digital.jpg";
import drawingImg from "../assets/images/artist-types/drawings.jpg";
import paintingImg from "../assets/images/artist-types/paintings.jpg";
import sculptureImg from "../assets/images/artist-types/sculpture.jpg";

const artistTypes = [
  {
    label: "Digital Artist",
    slug: "digital",
    image: digitalImg,
    description:
      "Digital artists use modern tools and technology to create expressive artworks that blend imagination with innovation.",
  },
  {
    label: "Drawings",
    slug: "drawings",
    image: drawingImg,
    description:
      "Drawings capture raw emotion and thought through hand-drawn lines, sketches, and traditional techniques.",
  },
  {
    label: "Paintings",
    slug: "paintings",
    image: paintingImg,
    description:
      "Paintings bring stories to life through color, texture, and brush strokes on canvas.",
  },
  {
    label: "Sculpture",
    slug: "sculpture",
    image: sculptureImg,
    description:
      "Sculptures transform materials into powerful three-dimensional art forms that occupy real space.",
  },
];

export default function ArtistTypeScrollPage() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onWheel = (e) => {
      if (e.deltaY > 0) {
        setActiveIndex((i) => Math.min(i + 1, artistTypes.length - 1));
      } else {
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src={artistTypes[activeIndex].image}
          alt="background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* LOGO – TOP LEFT */}
      <div className="absolute top-6 left-6 z-20">
        <img src={logo} alt="Ziggratts" className="w-28 opacity-90" />
      </div>

      {/* LAYOUT */}
      <div className="relative z-10 h-full grid grid-cols-[1fr_2fr_1fr] px-10">

        {/* LEFT PANEL – MINIMAL */}
        <div className="flex flex-col justify-center items-start">
          <div className="text-xs tracking-[0.35em] text-gray-400 rotate-90 origin-left">
            CURATED ART COLLECTION
          </div>
        </div>

        {/* CENTER – CIRCLES */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-full h-[500px]">
            {artistTypes.map((type, index) => {
              const offset = index - activeIndex;
              const x = offset * 190;
              const y = Math.abs(offset) * 80;
              const scale = offset === 0 ? 1 : 0.7;
              const opacity = Math.abs(offset) > 2 ? 0 : 1;

              return (
                <div
                  key={type.label}
                  onClick={() =>
                    offset === 0 && navigate(`/artists/${type.slug}`)
                  }
                  className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out cursor-pointer"
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                    zIndex: 10 - Math.abs(offset),
                  }}
                >
                  <div className="w-28 h-28 rounded-full overflow-hidden shadow-xl hover:scale-110 transition-transform">
                    <img
                      src={type.image}
                      alt={type.label}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="mt-2 text-center text-sm drop-shadow-lg">
                    {type.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col justify-center gap-4 text-right">
          <h2 className="text-2xl font-semibold">
            {artistTypes[activeIndex].label}
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            {artistTypes[activeIndex].description}
          </p>
        </div>

      </div>
    </div>
  );
}
