import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

import digitalArtists from "../data/digitalArtists";
import drawingArtists from "../data/drawingArtists";
import paintingArtists from "../data/paintingArtists";
import sculptureArtists from "../data/sculptureArtists";

import Logo from "../assets/images/Logo.png";

export default function ArtistsPage() {
  const { type } = useParams(); // ← this is the slug
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  // ✅ MATCH SLUGS CORRECTLY
  const artists = useMemo(() => {
    switch (type) {
      case "digital":
        return digitalArtists;
      case "drawings":
        return drawingArtists;
      case "paintings":
        return paintingArtists;
      case "sculpture":
        return sculptureArtists;
      default:
        return [];
    }
  }, [type]);

  // Scroll handling
  useEffect(() => {
    if (!artists.length) return;

    const onWheel = (e) => {
      if (e.deltaY > 0) {
        setActiveIndex((prev) =>
          Math.min(prev + 1, artists.length - 1)
        );
      } else {
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [artists]);

  // Reset when category changes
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

  const bullets = activeArtist.bio
    .split(".")
    .map((b) => b.trim())
    .filter(Boolean)
    .slice(0, 7);

  return (
    <div className="relative w-screen h-screen overflow-hidden text-white">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${activeArtist.image})` }}
      />
      <div className="absolute inset-0 bg-black/70" />

      {/* Logo */}
      <div className="absolute top-6 left-6 z-20">
        <img src={Logo} alt="Ziggratts" className="w-20 opacity-90" />
      </div>

      {/* Layout */}
      <div className="relative z-10 h-full grid grid-cols-[1fr_2fr_1fr] px-14">

        {/* LEFT */}
        <div className="flex flex-col justify-center gap-3">
          <h1 className="text-3xl font-semibold">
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
        <div className="relative flex items-center justify-center">
          {artists.map((artist, index) => {
            const offset = index - activeIndex;
            const isActive = offset === 0;

            return (
              <div
                key={artist.id}
                onClick={() =>
                  isActive && navigate(`/collections/${artist.id}`)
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
                <div className="w-28 h-28 rounded-full overflow-hidden border border-white/40">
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
        <div className="flex flex-col justify-center gap-4 text-sm text-gray-200">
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
