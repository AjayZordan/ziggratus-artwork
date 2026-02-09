// src/data/drawingArtists.js

import DevikaImg from "../assets/images/artists/drawings/devika-pal.jpg";
import UpasnaImg from "../assets/images/artists/drawings/upasna-tripathi.jpg";
import MeenuImg from "../assets/images/artists/drawings/meenu-goyal.jpg";

const drawingArtists = [
  {
    id: "devika-pal",
    name: "Devika Pal",
    location: "Delhi, India",
    image: DevikaImg,
    bio: `Contemporary painter working primarily with oils and acrylics.
Inspired by nature, flowers, trees, and scenic landscapes.
Her work reflects confinement, freedom, and the healing power of nature.
Exhibited in multiple group shows including AIFACS and Stainless Gallery.`,
  },
  {
    id: "upasna-tripathi",
    name: "Upasna Tripathi",
    location: "Lucknow, India",
    image: UpasnaImg,
    bio: `BFA and MFA from Arts & Craft College, Lucknow University.
Her work bridges spirituality and the metaphysical.
Art invites reflection, contemplation, and connection beyond the physical.`,
  },
  {
    id: "meenu-goyal",
    name: "Meenu Goyal",
    location: "New Delhi, India",
    image: MeenuImg,
    bio: `Painting since the age of 17.
Known for vivid colors, intricate textures, and meditative calmness.
Her work celebrates nature, conservation, and emotional depth.`,
  },
];

export default drawingArtists;
