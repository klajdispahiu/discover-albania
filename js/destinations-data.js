/**
 * Structured dataset of 15 Albanian travel destinations for Discover Albania.
 * Consumed by index.html, explore.html, destination.html, planner.html, and favorites.html.
 */
window.DESTINATIONS = [
  {
    id: "ksamil",
    name: "Ksamil Islands",
    region: "Sarandë, Southern Riviera",
    category: "Beaches",
    pricePerNight: 75,
    rating: 4.9,
    featured: true,
    coverImage: "images/ksamil.webp",
    galleryImages: ["images/ksamil.webp", "images/dhermi.webp", "images/himare.webp"],
    description: "White-sand coves and four emerald islets facing Corfu, ideal for swimming, paddleboarding, and sunset seafood dining.",
    activities: [
      { id: "ksamil-boat", name: "Boat Tour to Twin Islands", price: 25 },
      { id: "ksamil-kayak", name: "Full-Day Sea Kayak Rental", price: 15 },
      { id: "ksamil-butrint", name: "Guided Butrint Ruins Excursion", price: 30 }
    ]
  },
  {
    id: "theth",
    name: "Theth National Park",
    region: "Shkodër, Albanian Alps",
    category: "Mountains",
    pricePerNight: 55,
    rating: 4.9,
    featured: true,
    coverImage: "images/theth.webp",
    galleryImages: ["images/theth.webp", "images/valbona.webp", "images/koman.webp"],
    description: "Remote stone-built alpine village surrounded by jagged limestone peaks, Grunas Waterfall, and the historic Lock-in Tower.",
    activities: [
      { id: "theth-blue-eye", name: "Guided Hike to Blue Eye of Theth", price: 20 },
      { id: "theth-tower", name: "Lock-in Tower & Waterfall Tour", price: 12 },
      { id: "theth-dinner", name: "Traditional Alpine Guesthouse Feast", price: 18 }
    ]
  },
  {
    id: "gjirokaster",
    name: "Gjirokastër Old Town",
    region: "Drino Valley, Southern Albania",
    category: "Historic Cities",
    pricePerNight: 50,
    rating: 4.8,
    featured: true,
    coverImage: "images/gjirokaster.webp",
    galleryImages: ["images/gjirokaster.webp", "images/berat.webp", "images/kruje.webp"],
    description: "UNESCO-listed 'City of Stone' featuring slate-roofed Ottoman tower houses, a hilltop fortress, and lively artisan bazaars.",
    activities: [
      { id: "gjir-castle", name: "Gjirokastër Fortress & Museum Entry", price: 10 },
      { id: "gjir-cooking", name: "Qifqi & Traditional Cooking Class", price: 35 },
      { id: "gjir-bazaar", name: "Artisan Stone & Wood Carving Workshop", price: 22 }
    ]
  },
  {
    id: "berat",
    name: "Berat Castle & Mangalem",
    region: "Central Albania",
    category: "Historic Cities",
    pricePerNight: 48,
    rating: 4.8,
    featured: false,
    coverImage: "images/berat.webp",
    galleryImages: ["images/berat.webp", "images/gjirokaster.webp", "images/tirana.webp"],
    description: "Known as the 'Town of a Thousand Windows', famed for white Ottoman houses climbing up to a still-inhabited medieval citadel.",
    activities: [
      { id: "berat-wine", name: "Family Vineyard Wine Tasting", price: 28 },
      { id: "berat-walk", name: "Mangalem & Gorica Heritage Walk", price: 15 }
    ]
  },
  {
    id: "dhermi",
    name: "Dhërmi & Gjipe Canyon",
    region: "Himarë, Albanian Riviera",
    category: "Beaches",
    pricePerNight: 85,
    rating: 4.8,
    featured: false,
    coverImage: "images/dhermi.webp",
    galleryImages: ["images/dhermi.webp", "images/ksamil.webp", "images/himare.webp"],
    description: "Crystal-clear pebble beaches backed by olive groves and dramatic coastal cliffs leading to secluded Gjipe Canyon.",
    activities: [
      { id: "dhermi-gjipe", name: "Speedboat Trip to Pirate Cave & Gjipe", price: 30 },
      { id: "dhermi-climb", name: "Gjipe Canyon Beginner Rock Climbing", price: 45 }
    ]
  },
  {
    id: "valbona",
    name: "Valbona Valley",
    region: "Tropojë, Albanian Alps",
    category: "Mountains",
    pricePerNight: 52,
    rating: 4.9,
    featured: false,
    coverImage: "images/valbona.webp",
    galleryImages: ["images/valbona.webp", "images/theth.webp", "images/koman.webp"],
    description: "Wide glacial valley framed by Mount Jezerca, serving as the eastern trailhead for the iconic Valbona-to-Theth mountain pass.",
    activities: [
      { id: "valbona-pass", name: "Valbona Pass Guided Trek", price: 35 },
      { id: "valbona-horse", name: "Alpine Meadow Horseback Ride", price: 25 }
    ]
  },
  {
    id: "koman",
    name: "Lake Koman & Shala River",
    region: "Northern Albania",
    category: "Adventure",
    pricePerNight: 60,
    rating: 4.9,
    featured: false,
    coverImage: "images/koman.webp",
    galleryImages: ["images/koman.webp", "images/valbona.webp", "images/theth.webp"],
    description: "Fiord-like emerald reservoir winding through towering canyon walls to the crystal-cold waters of the Shala River.",
    activities: [
      { id: "koman-ferry", name: "Shala River Longtail Boat Safari", price: 32 },
      { id: "koman-zipline", name: "Canyon Zipline & Canoe Pass", price: 24 }
    ]
  },
  {
    id: "himare",
    name: "Himarë & Livadhi Bay",
    region: "Albanian Riviera",
    category: "Beaches",
    pricePerNight: 68,
    rating: 4.7,
    featured: false,
    coverImage: "images/himare.webp",
    galleryImages: ["images/himare.webp", "images/dhermi.webp", "images/ksamil.webp"],
    description: "Laid-back coastal town blending Greek-Albanian Mediterranean culture, hilltop castle ruins, and wide crescent bays.",
    activities: [
      { id: "himare-snorkel", name: "Aquarium Bay Snorkeling Excursion", price: 22 },
      { id: "himare-castle", name: "Sunset Walk to Old Himarë Castle", price: 10 }
    ]
  },
  {
    id: "tirana",
    name: "Tirana & Mount Dajti",
    region: "Central Albania",
    category: "Historic Cities",
    pricePerNight: 62,
    rating: 4.6,
    featured: false,
    coverImage: "images/tirana.webp",
    galleryImages: ["images/tirana.webp", "images/kruje.webp", "images/berat.webp"],
    description: "Albania's colorful capital combining Skanderbeg Square, Blloku cafes, Cold War Bunk'Art museums, and Dajti mountain views.",
    activities: [
      { id: "tirana-cable", name: "Dajti Ekspres Cable Car Ticket", price: 14 },
      { id: "tirana-food", name: "New Bazaar Street Food & Raki Tour", price: 26 }
    ]
  },
  {
    id: "kruje",
    name: "Krujë & Skanderbeg Fortress",
    region: "Durrës County",
    category: "Historic Cities",
    pricePerNight: 45,
    rating: 4.7,
    featured: false,
    coverImage: "images/kruje.webp",
    galleryImages: ["images/kruje.webp", "images/tirana.webp", "images/shkoder.webp"],
    description: "Historic mountain stronghold overlooking the Adriatic plain, celebrated for its medieval castle and wooden Old Bazaar.",
    activities: [
      { id: "kruje-museum", name: "Skanderbeg & Ethnographic Museum Pass", price: 10 },
      { id: "kruje-qeleshe", name: "Traditional Felt Hat Making Demo", price: 15 }
    ]
  },
  {
    id: "blue-eye",
    name: "Syri i Kaltër (Blue Eye)",
    region: "Sarandë / Delvinë",
    category: "Adventure",
    pricePerNight: 55,
    rating: 4.8,
    featured: false,
    coverImage: "images/blue-eye.webp",
    galleryImages: ["images/blue-eye.webp", "images/ksamil.webp", "images/gjirokaster.webp"],
    description: "Mesmerizing 50-meter-deep karst spring surrounded by lush oak and sycamore forest where sapphire water bubbles up year-round.",
    activities: [
      { id: "blue-eye-bike", name: "E-Bike Forest Trail to Blue Eye", price: 25 },
      { id: "blue-eye-picnic", name: "Riverside Organic Picnic Basket", price: 16 }
    ]
  },
  {
    id: "permet",
    name: "Përmet & Benja Thermal Baths",
    region: "Vjosa Valley, Southern Albania",
    category: "Adventure",
    pricePerNight: 46,
    rating: 4.8,
    featured: false,
    coverImage: "images/permet.webp",
    galleryImages: ["images/permet.webp", "images/gjirokaster.webp", "images/berat.webp"],
    description: "The 'City of Roses' along Europe's first Wild River National Park (Vjosa), famous for stone bridges and natural sulfur pools.",
    activities: [
      { id: "permet-rafting", name: "Vjosa River Class III Whitewater Rafting", price: 42 },
      { id: "permet-canyon", name: "Lengarica Canyon & Thermal Springs Walk", price: 12 }
    ]
  },
  {
    id: "shkoder",
    name: "Shkodër & Rozafa Castle",
    region: "Lake Skadar, Northern Albania",
    category: "Historic Cities",
    pricePerNight: 44,
    rating: 4.7,
    featured: false,
    coverImage: "images/shkoder.webp",
    galleryImages: ["images/shkoder.webp", "images/theth.webp", "images/koman.webp"],
    description: "Albania's cycling and cultural capital beside Lake Skadar, crowned by legendary Rozafa Fortress and Venetian mask workshops.",
    activities: [
      { id: "shkoder-bike", name: "Lake Skadar & Shiroka Bicycle Tour", price: 14 },
      { id: "shkoder-mask", name: "Venetian Art Mask Factory Visit", price: 12 }
    ]
  },
  {
    id: "korce",
    name: "Korçë & Voskopojë Highlands",
    region: "Southeastern Albania",
    category: "Mountains",
    pricePerNight: 47,
    rating: 4.7,
    featured: false,
    coverImage: "images/korce.webp",
    galleryImages: ["images/korce.webp", "images/berat.webp", "images/permet.webp"],
    description: "Cobbled serenades, historic breweries, and pine-forested highland villages ideal for crisp mountain air and hearty cuisine.",
    activities: [
      { id: "korce-icon", name: "Medieval Art Museum & Old Bazaar Tour", price: 12 },
      { id: "korce-hike", name: "Voskopojë Pine Forest & Church Hike", price: 18 }
    ]
  },
  {
    id: "llogara",
    name: "Llogara Pass & Karaburun",
    region: "Vlorë, Ceraunian Mountains",
    category: "Adventure",
    pricePerNight: 70,
    rating: 4.8,
    featured: false,
    coverImage: "images/llogara.webp",
    galleryImages: ["images/llogara.webp", "images/dhermi.webp", "images/himare.webp"],
    description: "1,027-meter mountain pass plunging directly toward the Ionian Sea, offering world-class paragliding and wild peninsula coves.",
    activities: [
      { id: "llogara-para", name: "Tandem Paragliding Over Dhërmi Coast", price: 85 },
      { id: "llogara-boat", name: "Karaburun Peninsula & Sazan Boat Tour", price: 35 }
    ]
  }
];