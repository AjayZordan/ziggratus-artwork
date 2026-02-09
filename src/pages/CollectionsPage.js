import { useParams, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

// Load all images inside collections
const allCollectionsContext = require.context(
  "../assets/images/collections",
  true,
  /\.(jpg|jpeg|png)$/i
);

function CollectionsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(null);

  // 🔑 Normalize slug (VERY IMPORTANT)
  const normalizedSlug = slug.trim().toLowerCase();

  // ✅ Safely resolve images
  const images = useMemo(() => {
    return allCollectionsContext
      .keys()
      .filter((path) => {
        // path example: "./prasoon-chandra-poddar/Closing eye - ₹118300.jpg"
        const folder = path.split("/")[1];
        return folder === normalizedSlug;
      })
      .map((path) => {
        const fileName = path.split("/").pop();
        return {
          src: allCollectionsContext(path),
          name: fileName.replace(/\.(jpg|jpeg|png)$/i, ""),
        };
      });
  }, [normalizedSlug]);

  return (
    <div className="min-h-screen bg-black text-white px-10 py-8 relative">
      
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-gray-400 hover:text-white"
      >
        ← Back
      </button>

      {/* Title */}
      <h1 className="text-3xl font-semibold mb-10 capitalize">
        {normalizedSlug.replace(/-/g, " ")}
      </h1>

      {/* Empty state */}
      {images.length === 0 && (
        <p className="text-gray-400">
          No artworks found for this artist.
        </p>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {images.map((img, index) => (
          <div
            key={index}
            className="cursor-pointer group"
            onClick={() => setActiveImage(img)}
          >
            <img
              src={img.src}
              alt={img.name}
              className="w-full h-64 object-cover rounded-xl group-hover:opacity-80 transition"
            />
            <p className="mt-3 text-sm text-gray-300">
              {img.name}
            </p>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {activeImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="max-w-4xl w-full px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="text-gray-400 mb-4 hover:text-white"
              onClick={() => setActiveImage(null)}
            >
              ✕ Close
            </button>

            <img
              src={activeImage.src}
              alt={activeImage.name}
              className="w-full max-h-[80vh] object-contain"
            />

            <p className="mt-4 text-center text-gray-300">
              {activeImage.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default CollectionsPage;
