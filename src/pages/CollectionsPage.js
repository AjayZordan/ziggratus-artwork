import artworkMeta from "../data/artworkMeta";
import { useParams, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

// Load all images inside collections
const allCollectionsContext = require.context(
  "../assets/images/collections",
  true,
   /\.(jpg|jpeg|png|webp)$/i
);

function CollectionsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(null);


const images = useMemo(() => {
  if (!slug) return [];

  return allCollectionsContext
    .keys()
    .filter((path) => {
      const folder = path.split("/")[1];
      return folder === slug;
    })
    .map((path) => {
      const fileName = path.split("/").pop();
      const rawName = fileName.replace(/\.(jpg|jpeg|png)$/i, "");

const isSold = rawName.endsWith("-sold");

let titlePart = rawName;
let pricePart = "";

if (isSold) {
  titlePart = rawName.replace("-sold", "");
} else {
  const parts = rawName.split("-₹");
  titlePart = parts[0];
  pricePart = parts[1] ? `₹${parts[1]}` : "";
}

return {
  src: allCollectionsContext(path),
  title: titlePart.replace(/-/g, " "),
  price: pricePart,
  sold: isSold,
};
    });
}, [slug]);
  

  return (
    <div className="min-h-screen bg-black text-white px-10 py-8 relative">

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-gray-400 hover:text-white transition"
      >
        ← Back
      </button>

      {/* Title */}
      <h1 className="text-3xl font-semibold mb-10 capitalize">
  {slug.replace(/-/g, " ")}
</h1>

      {/* Empty state */}
      {images.length === 0 && (
        <p className="text-gray-400">
          No artworks found for this artist.
        </p>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {images.map((img, index) => (
          <div
            key={index}
            className="cursor-pointer group transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40 opacity-0 animate-fadeIn"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
            onClick={() => setActiveImage(img)}
          >
            <div className="overflow-hidden rounded-xl">
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-64 object-cover rounded-xl transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            <div className="mt-4 text-center">
  <h3 className="text-sm text-gray-200 font-medium tracking-wide capitalize">
    {img.title}
  </h3>

  {img.sold ? (
  <p className="text-yellow-400 font-bold uppercase tracking-wider mt-1">
    Sold
  </p>
) : (
  <p className="text-yellow-400 font-semibold mt-1">
    {img.price}
  </p>
)}
</div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {activeImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 backdrop-blur-sm"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="max-w-4xl w-full px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
  className="absolute top-6 left-6 text-gray-300 hover:text-white transition text-lg font-medium"
  onClick={() => setActiveImage(null)}
>
  ✕ Close
</button>

            <img
              src={activeImage.src}
              alt={activeImage.title}
              className="w-full max-h-[80vh] object-contain transition-all duration-500"
            />

            <div className="mt-6 text-center">
  <h2 className="text-xl font-semibold capitalize">
    {activeImage.title}
  </h2>

  {activeImage.sold ? (
  <p className="text-yellow-400 font-bold uppercase tracking-wider mt-2">
    Sold
  </p>
) : (
  <p className="text-yellow-400 font-semibold mt-2">
    {activeImage.price}
  </p>
)}

  <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
    {artworkMeta[slug]?.[
      activeImage.title.toLowerCase().replace(/ /g, "-")
    ]}
  </p>
</div>
          </div>
        </div>
      )}

      {/* Fade In Animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-fadeIn {
            animation: fadeIn 0.8s ease forwards;
          }
        `}
      </style>

    </div>
  );
}

export default CollectionsPage;