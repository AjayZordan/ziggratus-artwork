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
      "Digital artists create modern visual experiences using innovative technology.",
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

  {
  label: "Photography",
  slug: "photography",
  image: require("../assets/images/artist-types/photography.jpg"),
  description:
    "Photography captures reality, emotion and perspective through the lens, transforming moments into timeless visual stories.",
},

{
  label: "Prints",
  slug: "prints",
  image: require("../assets/images/artist-types/prints.webp"),
  description:
    "Printmakers transform original artworks into refined collectible editions.",
},
];

export default function ArtistTypeScrollPage() {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const nextArtist = () => {
  setActiveIndex((i) => Math.min(i + 1, artistTypes.length - 1));
};

const prevArtist = () => {
  setActiveIndex((i) => Math.max(i - 1, 0));
};

const handleTouchStart = (e) => {
  setTouchStartX(e.touches[0].clientX);
};

const handleTouchEnd = (e) => {
  if (!touchStartX) return;

  const touchEndX = e.changedTouches[0].clientX;
  const diff = touchStartX - touchEndX;

  // Swipe threshold
  if (Math.abs(diff) > 70) {
    if (diff > 0) {
      nextArtist();   // swipe left → next
    } else {
      prevArtist();   // swipe right → previous
    }
  }

  setTouchStartX(null);
};

  useEffect(() => {
  const onWheel = (e) => {
    if (e.deltaY > 0) {
      setActiveIndex((i) =>
        Math.min(i + 1, artistTypes.length - 1)
      );
    } else {
      setActiveIndex((i) =>
        Math.max(i - 1, 0)
      );
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      setActiveIndex((i) =>
        Math.min(i + 1, artistTypes.length - 1)
      );
    }

    if (e.key === "ArrowLeft") {
      setActiveIndex((i) =>
        Math.max(i - 1, 0)
      );
    }
  };

  window.addEventListener("wheel", onWheel);
  window.addEventListener("keydown", onKeyDown);

  return () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKeyDown);
  };
}, []);

  return (
    <div
  className="relative w-screen h-screen overflow-hidden bg-black text-white"
  onTouchStart={handleTouchStart}
  onTouchEnd={handleTouchEnd}
>

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={artistTypes[activeIndex].image}
          alt="background"
          className="w-full h-full object-cover transition-transform duration-[8000ms] ease-in-out scale-105"
        />
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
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
        <div className="
  relative 
  flex items-end justify-center 
  mt-auto mb-16
  lg:items-center lg:justify-center 
  lg:mt-0 lg:mb-0
">
          <div className="relative w-full h-[500px]">
            {artistTypes.map((type, index) => {
              const offset = index - activeIndex;
              const x = offset * 190;
              const y = Math.abs(offset) * 80;
              const scale = offset === 0 ? 1 : 0.7;
              const opacity = Math.abs(offset) > 2 ? 0 : 1;
              const isActive = offset === 0;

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
                  <div
                    className={`w-28 h-28 rounded-full overflow-hidden shadow-xl transition-all duration-500 ${
                      isActive
                        ? "ring-4 ring-yellow-400 shadow-yellow-400/40"
                        : ""
                    }`}
                  >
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
    <div className="
flex flex-col 
justify-start lg:justify-center
gap-4 
text-left lg:text-right 
mt-16 lg:mt-0
px-8 lg:px-0
w-full
items-start
">
          <h2 className="text-3xl font-bold tracking-wide">
            {artistTypes[activeIndex].label}
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed w-full">
  {artistTypes[activeIndex].description}
</p>
        </div>

      </div>

      {/* COUNTER + ARROWS */}
<div className="absolute bottom-10 right-10 z-50 flex flex-col items-center gap-3">

  {/* Number */}
  <div className="text-sm tracking-widest text-white">
    {String(activeIndex + 1).padStart(2, "0")} / {String(artistTypes.length).padStart(2, "0")}
  </div>

  {/* Arrows */}
  <div className="flex gap-4">

    <button
      onClick={prevArtist}
      disabled={activeIndex === 0}
      className="w-9 h-9 flex items-center justify-center border border-white/40 rounded-full text-white hover:bg-white hover:text-black transition disabled:opacity-30 disabled:cursor-not-allowed"
    >
      ←
    </button>

    <button
      onClick={nextArtist}
      disabled={activeIndex === artistTypes.length - 1}
      className="w-9 h-9 flex items-center justify-center border border-white/40 rounded-full text-white hover:bg-white hover:text-black transition disabled:opacity-30 disabled:cursor-not-allowed"
    >
      →
    </button>

  </div>

</div>

    </div>
  );
}