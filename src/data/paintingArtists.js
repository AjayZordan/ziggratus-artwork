// src/data/paintingArtists.js

import PanchuImg from "../assets/images/artists/paintings/panchu-gharami.jpg";
import SangitaImg from "../assets/images/artists/paintings/sangita-agarwal.jpg";
import VivekImg from "../assets/images/artists/paintings/vivek-vadkar.jpg";

const paintingArtists = [
  {
    id: "panchu-gharami",
    name: "Panchu Gharami",
    type: "Painting Artist",
    location: "Kolkata, India",
    image: PanchuImg,
    bio: `Freelance painter from West Bengal known for semi-realistic textures, spiritual themes, rural life, Indian mythology, and dramatic light-shadow compositions. Graduate from Government College of Art & Craft, Calcutta.`,
  },
  {
    id: "sangita-agarwal",
    name: "Sangita Agarwal",
    type: "Painting Artist",
    location: "Howrah, India",
    image: SangitaImg,
    bio: `Self-taught artist inspired by Indian mythology and spirituality. Works primarily with acrylics and watercolors, blending traditional themes with contemporary expression.`,
  },
  {
    id: "vivek-vadkar",
    name: "Vivek Kisan Vadkar",
    type: "Painting Artist",
    location: "Karjat, India",
    image: VivekImg,
    bio: `Fine artist from Maharashtra with 18+ years of experience. Known for expressive paintings, national and international exhibitions, and a strong belief in art as a life message.`,
  },
];

export default paintingArtists;
