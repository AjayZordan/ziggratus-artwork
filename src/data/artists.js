const artists = [

  {
    id: 1,
    name: "Priyanka Bardhan",
    slug: "priyanka-bardhan",
    types: ["paintings"],
    location: "New Delhi, India",
    bio: "Contemporary artist blending Indian traditional themes with abstract styles. Explores humanity, spirituality and indigenous artistic expression through distinctive compositions.",
    image: require("../assets/images/artists/priyanka-bardhan.jpg"),
  },

  {
    id: 2,
    name: "Madhushree Pawar",
    slug: "madhushree-pawar",
    types: ["paintings"],
    location: "Ahmedabad, India",
    bio: "Self-taught artist working in watercolor, acrylic and pen sketch. Inspired by nature and spirituality, creating soulful and expressive compositions.",
    image: require("../assets/images/artists/madhushree-pawar.jpg"),
  },

  {
    id: 3,
    name: "Panchu Gharami",
    slug: "panchu-gharami",
    types: ["paintings"],
    location: "Kolkata, India",
    bio: "Fine arts graduate exploring rural life, Indian spirituality and semi-realistic textures. Known for dramatic light, shadow and cultural storytelling.",
    image: require("../assets/images/artists/panchu-gharami.jpg"),
  },

  {
    id: 4,
    name: "Vivek Kisan Vadkar",
    slug: "vivek-kisan-vadkar",
    types: ["paintings"],
    location: "Karjat, India",
    bio: "Professional fine artist with 18+ years of exhibition experience. His works reflect resilience, passion and strong emotional narratives.",
    image: require("../assets/images/artists/vivek-kisan-vadkar.png"),
  },

  {
    id: 5,
    name: "Upasna Tripathi",
    slug: "upasna-tripathi",
    types: ["paintings", "drawings"],
    location: "Lucknow, India",
    bio: "BFA and MFA graduate exploring spirituality and metaphysical themes. Creates reflective works bridging physical and intangible worlds.",
    image: require("../assets/images/artists/upasna-tripathi.jpg"),
  },

  {
    id: 6,
    name: "Sangita Agarwal",
    slug: "sangita-agarwal",
    types: ["paintings"],
    location: "Howrah, India",
    bio: "Self-taught artist inspired by Indian mythology and spirituality. Works with bold palettes and symbolic storytelling blending tradition and modern expression.",
    image: require("../assets/images/artists/sangita-agarwal.jpg"),
  },

  {
    id: 7,
    name: "Prasenjit Nath",
    slug: "prasenjit-nath",
    types: ["paintings", "digital", "drawings"],
    location: "Bongaon, India",
    bio: "Conceptual artist with 21+ years of experience. Works across painting, portraiture and digital art, exhibited nationally and internationally.",
    image: require("../assets/images/artists/prasenjit-nath.jpg"),
  },

  {
    id: 8,
    name: "Richard Anbudurai",
    slug: "richard-anbudurai",
    types: ["paintings", "sculpture", "drawings"],
    location: "Chennai, India",
    bio: "Mixed-media artist transforming fragile materials into textured visual narratives. Creates murals and installations exploring memory and cultural identity.",
    image: require("../assets/images/artists/richard-anbudurai.jpeg"),
  },

  {
    id: 9,
    name: "Sanjana Patel",
    slug: "sanjana-patel",
    types: ["paintings"],
    location: "Mumbai, India",
    bio: "Self-taught contemporary artist inspired by culture, mythology and travel. Uses bold acrylic compositions to express emotion and storytelling.",
    image: require("../assets/images/artists/sanjana-patel.jpg"),
  },

  {
    id: 10,
    name: "Falak Antani",
    slug: "falak-antani",
    types: ["paintings"],
    location: "Ahmedabad, India",
    bio: "Visual arts graduate creating conceptual works influenced by feminism and nature. Blends literature and painting into expressive storytelling.",
    image: require("../assets/images/artists/falak-antani.jpg"),
  },

    {
    id: 11,
    name: "Rutvik Mehta",
    slug: "rutvik-mehta",
    types: ["paintings", "sculpture", "drawings", "photography", "prints"],
    location: "Gujarat, India",
    bio: "Multidisciplinary artist exploring painting, sculpture and photography. Focuses on expressive visual experimentation across mediums.",
    image: require("../assets/images/artists/rutvik-mehta.jpg"),
  },

  {
    id: 12,
    name: "Prasoon Chandra Poddar",
    slug: "prasoon-chandra-poddar",
    types: ["paintings", "sculpture"],
    location: "New Delhi, India",
    bio: "Fine arts graduate exploring imagination, public spaces and the idea of beauty versus waste. Works with layered materials and conceptual surfaces.",
    image: require("../assets/images/artists/prasoon-chandra-poddar.jpg"),
  },

  {
    id: 13,
    name: "Amarnath Sharma",
    slug: "amarnath-sharma",
    types: ["paintings", "sculpture"],
    location: "Vadodara, India",
    bio: "Artist reflecting urban-rural conflict through layered compositions. Incorporates childhood memories, tools and spirituality into symbolic visual narratives.",
    image: require("../assets/images/artists/amarnath-sharma.jpg"),
  },

  {
    id: 14,
    name: "Tarvinder Singh",
    slug: "tarvinder-singh",
    types: ["sculpture"],
    location: "Chandigarh, India",
    bio: "Gold medalist sculptor exploring texture, abstraction and human expression. Creates emotionally resonant sculptural forms inspired by self-reflection.",
    image: require("../assets/images/artists/tarvinder-singh.jpg"),
  },

  {
    id: 15,
    name: "Sudip Chandra",
    slug: "sudip-chandra",
    types: ["sculpture"],
    location: "Hooghly, India",
    bio: "Visual artist inspired by semi-urban life, rituals and spiritual symbolism. Works in bronze, terracotta and layered tonal compositions.",
    image: require("../assets/images/artists/sudip-chandra.jpg"),
  },

  {
    id: 16,
    name: "Yashasvi Handa",
    slug: "yashasvi-handa",
    types: ["paintings", "sculpture", "digital", "drawings", "photography"],
    location: "Indirapuram, India",
    bio: "Concept-driven artist capturing dreams, existential thought and personal emotion. Uses art as a reflection of internal visions and psychological landscapes.",
    image: require("../assets/images/artists/yashasvi-handa.jpeg"),
  },

  {
    id: 17,
    name: "Aryan",
    slug: "aryan",
    types: ["paintings", "sculpture", "digital", "drawings", "photography", "prints"],
    location: "Alaska, United States",
    bio: "Emerging multidisciplinary artist exploring diverse mediums with experimental curiosity and evolving creative direction.",
    image: require("../assets/images/artists/aryan.jpg"),
  },

  {
    id: 18,
    name: "Shahbaz",
    slug: "shahbaz",
    types: ["paintings", "digital", "drawings", "prints"],
    location: "Mumbai, India",
    bio: "Artist trained at Sir JJ School of Art. Works across traditional and digital mediums with contemporary expression.",
    image: require("../assets/images/artists/shahbaz.jpg"),
  },

  {
    id: 19,
    name: "Sonaly Gandhi",
    slug: "sonaly-gandhi",
    types: ["paintings", "digital"],
    location: "Hyderabad, India",
    bio: "Internationally exhibited artist known for vibrant compositions and refined color language. Creates impactful contemporary works.",
    image: require("../assets/images/artists/sonaly-gandhi.jpg"),
  },

  {
    id: 20,
    name: "Sanjay Tomar",
    slug: "sanjay-tomar",
    types: ["digital", "photography", "prints"],
    location: "Surat City, India",
    bio: "Photographer and digital artist focused on documentary storytelling. Creates cinematic visual narratives exploring society and space.",
    image: require("../assets/images/artists/sanjay-tomar.jpeg"),
  },

    {
    id: 21,
    name: "Ruhi Dularey",
    slug: "ruhi-dularey",
    types: ["paintings", "digital", "drawings"],
    location: "Pune, India",
    bio: "Contemporary artist working in abstract and portraiture. Blends traditional Indian forms with modern mixed media and digital experimentation.",
    image: require("../assets/images/artists/ruhi-dularey.jpg"),
  },

  {
    id: 22,
    name: "Ritika",
    slug: "ritika",
    types: ["paintings", "digital"],
    location: "Varanasi, India",
    bio: "Fine arts graduate exploring spirituality, feminine energy and introspection. Uses vibrant colors and symbolic motifs to create meditative visual narratives.",
    image: require("../assets/images/artists/ritika.jpg"),
  },

  {
    id: 23,
    name: "Reena Naik",
    slug: "reena-naik",
    types: ["paintings", "digital", "prints"],
    location: "Mumbai, India",
    bio: "Hyper-realistic oil painter and art entrepreneur. Known for international exhibitions and her distinctive themed series blending tradition and innovation.",
    image: require("../assets/images/artists/reena-naik.jpeg"),
  },

  {
    id: 24,
    name: "Shalender Singh",
    slug: "shalender-singh",
    types: ["paintings", "digital", "drawings"],
    location: "New Delhi, India",
    bio: "Professional still-life and oil painter. Professor at Delhi College of Art and exhibiting member of Bombay Art Society.",
    image: require("../assets/images/artists/shalender-singh.jpg"),
  },

  {
    id: 25,
    name: "Subham Halder",
    slug: "subham-halder",
    types: ["paintings", "drawings"],
    location: "Raghunathganj, India",
    bio: "Contemporary artist reinterpreting classical traditions through modern perspectives. Explores identity and transformation using strong compositional foundations.",
    image: require("../assets/images/artists/subham-halder.jpeg"),
  },

  {
    id: 26,
    name: "Enrica Teclablu Cuccarese",
    slug: "enrica-teclablu-cuccarese",
    types: ["photography"],
    location: "Bologna, Italy",
    bio: "Photographer exploring evocative imagery and cultural narratives. Experiments with double exposures and visual storytelling through contemporary lenses.",
    image: require("../assets/images/artists/enrica-teclablu-cuccarese.jpg"),
  },

  {
    id: 27,
    name: "Ganesh Doddamani",
    slug: "ganesh-doddamani",
    types: ["paintings", "drawings", "photography"],
    location: "Bangalore, India",
    bio: "Abstract artist inspired by nature’s palette. Fine arts graduate known for bold color compositions and national exhibitions.",
    image: require("../assets/images/artists/ganesh-doddamani.jpg"),
  },

  {
    id: 28,
    name: "Shubharanjan Paul",
    slug: "shubharanjan-paul",
    types: ["paintings", "drawings", "photography", "prints"],
    location: "Kolkata, India",
    bio: "BFA and MFA graduate creating multidisciplinary works across painting and photography. Focuses on expressive contemporary themes.",
    image: require("../assets/images/artists/shubharanjan-paul.jpg"),
  },

  {
    id: 29,
    name: "Tanya Narayan",
    slug: "tanya-narayan",
    types: ["photography"],
    location: "Allahabad, India",
    bio: "Wildlife photographer and Samsung creator. Recognized for award-winning visual storytelling and nature-focused imagery.",
    image: require("../assets/images/artists/tanya-narayan.jpeg"),
  },

  {
    id: 30,
    name: "Monalisa Sarkar Mitra",
    slug: "monalisa-sarkar-mitra",
    types: ["paintings", "drawings", "prints"],
    location: "Ranaghat, India",
    bio: "Artist inspired by nature and classical movements. Blends romanticism and storytelling into emotionally rich compositions.",
    image: require("../assets/images/artists/monalisa-sarkar-mitra.jpg"),
  },

  {
    id: 31,
    name: "Collins Osemeke",
    slug: "collins-osemeke",
    types: ["paintings", "digital", "drawings", "photography"],
    location: "New Delhi, India",
    bio: "Mixed-media visual artist addressing themes of unity and humanity. Creates modern, unconventional compositions with global presence.",
    image: require("../assets/images/artists/collins-osemeke.jpeg"),
  }

];

export default artists;