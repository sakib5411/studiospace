export const CATEGORIES = [
  {
    name: "Photo Studio",
    short: "Photo Studios",
    description: "Cyc walls, strobes and seamless backdrops",
    image:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Film Stage",
    short: "Sound Stages",
    description: "Blackout stages, grids and green screens",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Podcast Lounge",
    short: "Podcast Rooms",
    description: "Treated booths ready for recording",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Music Suite",
    short: "Music Suites",
    description: "Vocal booths, consoles and outboard gear",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Art Workshop",
    short: "Art Workshops",
    description: "Natural light studios for making things",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
  },
] as const;

export const AMENITIES = [
  "Cyc Wall",
  "Softbox Lights",
  "Strobe Kit",
  "Green Screen",
  "Lighting Grid",
  "Acoustic Treatment",
  "Microphones",
  "Mixing Desk",
  "Vocal Booth",
  "Studio Monitors",
  "WiFi",
  "Kitchenette",
  "Wardrobe Rack",
  "Makeup Station",
  "Free Parking",
  "Load-in Dock",
  "Props Collection",
  "Kiln Access",
] as const;

export const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "THE CREATOR MARKETPLACE",
    title: "Book the space. Make the thing.",
    description:
      "Discover production-ready studios near you, check live availability and reserve by the hour — no phone calls, no guesswork.",
    primary: { label: "Explore Studios", href: "/studios" },
    secondary: { label: "Host Your Space", href: "/add-studio" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "SOUND STAGES & PODCAST ROOMS",
    title: "Your next shoot starts here.",
    description:
      "From podcast lounges to cinema sound stages, find a space that fits your crew, your gear and your budget.",
    primary: { label: "Explore Studios", href: "/studios" },
    secondary: { label: "Host Your Space", href: "/add-studio" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "BUILT FOR CREATORS",
    title: "Turn your empty room into income.",
    description:
      "List your creative space in minutes, manage bookings in one place and get paid for the hours you already own.",
    primary: { label: "Host Your Space", href: "/add-studio" },
    secondary: { label: "Explore Studios", href: "/studios" },
  },
] as const;

export const HOW_STEPS = [
  { number: "01", title: "Discover Spaces", text: "Browse verified studios, filter by category and find the right fit." },
  { number: "02", title: "Select Shoot Hours", text: "Check availability, pick your date and choose the exact hours you need." },
  { number: "03", title: "Book Instantly", text: "Reserve with transparent hourly pricing and a clear, upfront total." },
  { number: "04", title: "Create & Produce", text: "Show up, set up and make something great. We handle the rest." },
] as const;

export const GUARANTEES = [
  { title: "Liability protection", text: "Every listing is covered so hosts and creators can work with confidence." },
  { title: "Verified profiles", text: "Hosts and guests are verified, keeping the community safe and accountable." },
  { title: "Equipment safety", text: "Listed gear is inspected and described accurately before a booking goes live." },
  { title: "24/7 host support", text: "Real humans are available around the clock if a booking needs attention." },
] as const;

export const BOOKING_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"] as const;
