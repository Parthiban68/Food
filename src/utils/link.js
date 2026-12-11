import {
  card1, card2, card3, card4, card5,
  card6, card7, card8, card9, card10,
} from "../assets/image"

export const link = [
  { id: 1, name: "Home", path: "#home" },
  { id: 2, name: "Menu", path: "#menu" },
  { id: 3, name: "Our story", path: "#about" },
  { id: 4, name: "Reviews", path: "#reviews" },
  { id: 5, name: "Contact", path: "#contact" },
]

export const categories = [
  { id: "all", label: "All dishes" },
  { id: "burgers", label: "Burgers" },
  { id: "bowls", label: "Bowls" },
  { id: "pizza", label: "Pizza" },
  { id: "sweets", label: "Sweets" },
  { id: "drinks", label: "Drinks" },
]

export const menu = [
  {
    id: 1,
    name: "Smoky Ember Stack",
    category: "burgers",
    image: card1,
    price: 18,
    rating: 4.9,
    reviews: 214,
    tag: "Bestseller",
    veg: false,
    time: "20 min",
    description: "Twin smash patties, aged cheddar and our signature ember sauce.",
  },
  {
    id: 2,
    name: "Truffle Smash Melt",
    category: "burgers",
    image: card2,
    price: 16,
    rating: 4.8,
    reviews: 182,
    tag: "New",
    veg: false,
    time: "18 min",
    description: "Butter-toasted brioche, black truffle mayo and caramelised onion.",
  },
  {
    id: 3,
    name: "Garden Glow Bowl",
    category: "bowls",
    image: card3,
    price: 14,
    rating: 4.9,
    reviews: 301,
    tag: "Vegan",
    veg: true,
    time: "15 min",
    description: "Charred greens, ancient grains and a bright lemon-tahini drizzle.",
  },
  {
    id: 4,
    name: "Wood-Fired Margherita",
    category: "pizza",
    image: card4,
    price: 19,
    rating: 4.7,
    reviews: 158,
    tag: "Classic",
    veg: true,
    time: "22 min",
    description: "Blistered sourdough base, San Marzano tomato and fresh basil.",
  },
  {
    id: 5,
    name: "Golden Harvest Bowl",
    category: "bowls",
    image: card5,
    price: 13,
    rating: 4.8,
    reviews: 96,
    tag: "Vegan",
    veg: true,
    time: "15 min",
    description: "Roasted squash, crispy chickpeas and a warm smoked paprika glaze.",
  },
  {
    id: 6,
    name: "Berry Cloud Stack",
    category: "sweets",
    image: card6,
    price: 12,
    rating: 4.9,
    reviews: 132,
    tag: "Sweet",
    veg: true,
    time: "10 min",
    description: "Fluffy buttermilk pancakes, macerated berries and maple cream.",
  },
  {
    id: 7,
    name: "Spicy Diavola",
    category: "pizza",
    image: card7,
    price: 20,
    rating: 4.8,
    reviews: 187,
    tag: "Chef's pick",
    veg: false,
    time: "24 min",
    description: "Fiery salami, chilli honey and smoked mozzarella on sourdough.",
  },
  {
    id: 8,
    name: "Citrus Sun Fizz",
    category: "drinks",
    image: card8,
    price: 6,
    rating: 4.6,
    reviews: 74,
    tag: "Fresh",
    veg: true,
    time: "5 min",
    description: "Cold-pressed citrus, sparkling water and a hint of wild honey.",
  },
  {
    id: 9,
    name: "Fire-Grilled Protein Bowl",
    category: "bowls",
    image: card9,
    price: 21,
    rating: 4.9,
    reviews: 245,
    tag: "High protein",
    veg: false,
    time: "20 min",
    description: "Flame-kissed chicken, herbed quinoa and charred seasonal veg.",
  },
  {
    id: 10,
    name: "Burnt Honey Cheesecake",
    category: "sweets",
    image: card10,
    price: 9,
    rating: 4.9,
    reviews: 168,
    tag: "Signature",
    veg: true,
    time: "8 min",
    description: "Silky baked cheesecake with a smoked honey and sea-salt finish.",
  },
]

export const features = [
  {
    id: 1,
    icon: "leaf",
    title: "Farm-fresh, always",
    description:
      "Produce picked within 24 hours from growers we know by name — never frozen, never grey.",
    accent: "bg-forest text-cream",
  },
  {
    id: 2,
    icon: "zap",
    title: "Hot in 30 minutes",
    description:
      "Insulated delivery and optimised routes keep every plate oven-warm when it reaches you.",
    accent: "bg-ember text-cream",
  },
  {
    id: 3,
    icon: "chef",
    title: "Chef-crafted daily",
    description:
      "Real kitchens, real fire, real chefs. Nothing is pre-packed or reheated — ever.",
    accent: "bg-mustard text-ink",
  },
  {
    id: 4,
    icon: "shield",
    title: "Sealed for freshness",
    description:
      "Tamper-proof, fully recyclable packaging that keeps food hot and the planet cool.",
    accent: "bg-sand text-ink",
  },
]

export const testimonials = [
  {
    id: 1,
    quote:
      "Ember has completely changed my weeknights. The food arrives hot, the portions are generous, and it genuinely tastes like a restaurant plate.",
    name: "Amelia Hart",
    role: "Regular since 2022",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The Garden Glow Bowl is my daily ritual. Fresh, vibrant and somehow still perfect after delivery. I've stopped cooking entirely.",
    name: "Marcus Lee",
    role: "Food writer",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "Late-night cravings, solved. Ordered at 11pm and had a wood-fired pizza at my door in 22 minutes. The packaging alone feels premium.",
    name: "Priya Nair",
    role: "Design lead",
    rating: 5,
  },
]

// kept for backwards compatibility
export const card = menu.map((item) => ({
  id: item.id,
  title: item.name,
  content: item.description,
  image: item.image,
}))
