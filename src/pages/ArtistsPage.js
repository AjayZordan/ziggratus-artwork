import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState, useCallback } from "react";

import artistsData from "../data/artists";

import Logo from "../assets/images/Logo.png";

export default function ArtistsPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

   const artists = useMemo(() => {
  if (!type) return [];

  return artistsData.filter((artist) =>
    artist.types &&
    artist.types.includes(type.toLowerCase())
  );
}, [type]);

  const nextArtist = useCallback(() => {
  setActiveIndex((prev) =>
    Math.min(prev + 1, artists.length - 1)
  );
}, [artists.length]);

const prevArtist = useCallback(() => {
  setActiveIndex((prev) =>
    Math.max(prev - 1, 0)
  );
}, []);



  // ----------------------------
  // 🖱️ Mouse Scroll Handling
  // ----------------------------
  useEffect(() => {
  if (!artists.length) return;

  const onWheel = (e) => {
    if (e.deltaY > 0) nextArtist();
    else prevArtist();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") nextArtist();
    if (e.key === "ArrowLeft") prevArtist();
  };

  window.addEventListener("wheel", onWheel);
  window.addEventListener("keydown", onKeyDown);

  return () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKeyDown);
  };
}, [artists, nextArtist, prevArtist]);

  // ----------------------------
  // 📱 Touch Swipe Handling
  // ----------------------------
  const [touchStartY, setTouchStartY] = useState(null);

  const handleTouchStart = (e) => {
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e) => {
    if (!touchStartY) return;

    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY - touchEndY;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setActiveIndex((prev) =>
          Math.min(prev + 1, artists.length - 1)
        );
      } else {
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }
    }

    setTouchStartY(null);
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [type]);

  if (!artists.length) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        No artists added for this category.
      </div>
    );
  }

  const activeArtist = artists[activeIndex];

const bullets = activeArtist?.bio
  ? activeArtist.bio
      .split(".")
      .map((b) => b.trim())
      .filter(Boolean)
      .slice(0, 7)
  : [];

  return (
    <div
      className="relative w-screen h-screen overflow-hidden text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >

      {/* Background */}
<img
  src={activeArtist.image}
  alt="background"
  className="absolute inset-0 w-full h-full object-cover z-0"
/>
      
      {/* Stronger Right Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/80 z-10" />

      {/* Logo */}
      <div className="absolute top-6 left-6 z-20">
        <img src={Logo} alt="Ziggratts" className="w-20 opacity-90" />
      </div>

      {/* Artist Counter + Arrows */}
<div className="absolute top-6 right-10 z-30 flex flex-col items-end gap-3">

  {/* Counter */}
  <div className="text-sm text-gray-300 tracking-widest">
    {String(activeIndex + 1).padStart(2, "0")} / {String(artists.length).padStart(2, "0")}
  </div>

  {/* Arrows */}
  <div className="flex gap-3">

    <button
      onClick={prevArtist}
      disabled={activeIndex === 0}
      className="w-8 h-8 flex items-center justify-center border border-white/40 rounded-full text-white hover:bg-white hover:text-black transition disabled:opacity-30 disabled:cursor-not-allowed"
    >
      ←
    </button>

    <button
      onClick={nextArtist}
      disabled={activeIndex === artists.length - 1}
      className="w-8 h-8 flex items-center justify-center border border-white/40 rounded-full text-white hover:bg-white hover:text-black transition disabled:opacity-30 disabled:cursor-not-allowed"
    >
      →
    </button>

  </div>

</div>

      {/* Layout */}
      <div className="relative z-20 h-full 
  flex flex-col 
  lg:grid lg:grid-cols-[1fr_2fr_1fr] 
  px-6 lg:px-14">

        {/* LEFT */}
        <div className="flex flex-col justify-center gap-3 
  text-center lg:text-left 
  mt-20 lg:mt-0">
          <h1 className="text-3xl font-semibold transition-all duration-500">
            {activeArtist.name}
          </h1>
          <p className="text-sm text-gray-300 capitalize">
            {type}
          </p>
          <p className="text-sm text-gray-400">
            {activeArtist.location}
          </p>
        </div>

        {/* CENTER */}
        <div className="
  relative 
  flex items-end justify-center 
  mt-auto mb-16
  lg:items-center lg:justify-center 
  lg:mt-0 lg:mb-0
">
          {artists.map((artist, index) => {
            const offset = index - activeIndex;
            const isActive = offset === 0;

            return (
              <div
                key={artist.id}
                onClick={() =>
                  isActive && navigate(`/collections/${artist.slug}`)
                }
                className="absolute transition-all duration-700 ease-out cursor-pointer"
                style={{
                  transform: `
                    translateX(${offset * 140}px)
                    translateY(${Math.abs(offset) * 30}px)
                    scale(${isActive ? 1 : 0.75})
                  `,
                  opacity: Math.abs(offset) > 2 ? 0 : 1,
                  zIndex: isActive ? 20 : 10,
                }}
              >
                <div
                  className={`w-28 h-28 rounded-full overflow-hidden border transition-all duration-500 ${
                    isActive
                      ? "ring-4 ring-yellow-400 shadow-yellow-400/40"
                      : "border-white/40"
                  }`}
                >
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-center text-xs mt-2">
                  {artist.name}
                </p>
              </div>
            );
          })}
        </div>

        {/* RIGHT */}
        <div className="
  flex flex-col 
  justify-center 
  gap-4 
  text-sm 
  text-gray-200 
  transition-all duration-500
  text-center lg:text-right
  mt-10 lg:mt-0
">
          <h3 className="text-lg font-medium mb-2">
            About the Artist
          </h3>
          <ul className="space-y-2 list-disc list-inside">
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}