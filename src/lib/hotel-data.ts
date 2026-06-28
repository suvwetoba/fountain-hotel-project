// DELETE ALL THE IMPORT LINES AT THE TOP OF THE FILE
// (e.g., import deluxeImg from "@/assets/room-deluxe.jpg";)

export const heroImage = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2000";
export const diningImage = "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000";
export const spaImage = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2000";
export const entranceImage = "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000";

export const rooms = [
  {
    id: "deluxe",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000",
    title: "Deluxe King Room",
    desc: "A refined urban retreat with a pillow-top king bed, marble bath, and sweeping skyline views.",
    price: "$395/night",
    highlights: ["King bed with premium linens", "Marble bathroom with rain shower", "City skyline views", "24-hour concierge"],
  },

  
  {
    id: "executive",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000",
    title: "Executive Ocean Suite",
    desc: "Spacious one-bedroom suite with separate living area, private balcony, and golden sunset views over the ocean.",
    price: "$720/night",
    highlights: ["Separate living & dining area", "Private ocean-view balcony", "Complimentary lounge access", "Butler service"],
  },
  {
    id: "presidential",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000",
    title: "Presidential Suite",
    desc: "The pinnacle of grandeur with a canopy bed, private terrace, and a dedicated infinity pool overlooking the bay.",
    price: "$1,850/night",
    highlights: ["Private terrace with infinity pool", "Chauffeur airport transfer", "Personal chef on request", "Opulent four-poster bed"],
  },
  {
    id: "garden",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000",
    title: "Garden Villa",
    desc: "A secluded tropical haven surrounded by lush gardens, featuring an open-air living space and private plunge pool.",
    price: "$950/night",
    highlights: ["Private plunge pool & garden", "Outdoor rain shower", "Tropical open-air living", "In-villa dining experience"],
  },
];

export const features = [
  { title: "Luxury Rooms", desc: "Spacious suites with handcrafted furnishings and panoramic views." },
  { title: "Fine Dining", desc: "Michelin-inspired cuisine prepared by world-renowned chefs." },
  { title: "Spa & Wellness", desc: "Restorative treatments in our award-winning sanctuary spa." },
  { title: "High-Speed Wi-Fi", desc: "Complimentary ultra-fast connectivity throughout the property." },
];

export const galleryImages = [
  { src: entranceImage, alt: "Fountain Hotel grand entrance at twilight" },
  { src: heroImage, alt: "Fountain Hotel infinity pool at sunset" },
  { src: diningImage, alt: "Fine dining restaurant" },
  { src: spaImage, alt: "Spa and wellness sanctuary" },
  { src: rooms[0].image, alt: "Deluxe King Room" },
  { src: rooms[1].image, alt: "Executive Ocean Suite" },
  { src: rooms[2].image, alt: "Presidential Suite" },
  { src: rooms[3].image, alt: "Garden Villa" },
];