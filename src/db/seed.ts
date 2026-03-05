import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { products } from "./schema";

async function seed() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  console.log("🌱 Seeding database...");

  await db.insert(products).values([
    {
      name: "Dragon Figurine",
      description:
        "A highly detailed 3D-printed dragon figurine with intricate scales and wings. Perfect for tabletop gaming or display.",
      price: 29.99,
      imageUrl: "/images/dragon.jpg",
      modelUrl: "/models/dragon.glb",
      category: "Figurines",
    },
    {
      name: "Geometric Planter",
      description:
        "Modern geometric planter with a low-poly design. 3D printed in eco-friendly PLA material. Great for succulents.",
      price: 19.99,
      imageUrl: "/images/planter.jpg",
      modelUrl: "/models/planter.glb",
      category: "Home & Garden",
    },
    {
      name: "Articulated Robot",
      description:
        "Fully articulated robot toy with movable joints. Printed in multiple colors using multi-material 3D printing.",
      price: 34.99,
      imageUrl: "/images/robot.jpg",
      modelUrl: "/models/robot.glb",
      category: "Toys",
    },
    {
      name: "Phone Stand",
      description:
        "Minimalist phone stand with cable management. Compatible with all phone sizes. Printed in durable PETG.",
      price: 12.99,
      imageUrl: "/images/phone-stand.jpg",
      modelUrl: "/models/phone-stand.glb",
      category: "Accessories",
    },
    {
      name: "Castle Dice Tower",
      description:
        "Medieval castle-themed dice tower for tabletop RPGs. Features multiple levels for satisfying dice rolls.",
      price: 39.99,
      imageUrl: "/images/dice-tower.jpg",
      modelUrl: "/models/dice-tower.glb",
      category: "Gaming",
    },
    {
      name: "Lithophane Moon Lamp",
      description:
        "Stunning moon lamp created using lithophane 3D printing technique. Emits a warm glow when illuminated.",
      price: 44.99,
      imageUrl: "/images/moon-lamp.jpg",
      modelUrl: "/models/moon-lamp.glb",
      category: "Lighting",
    },
    {
      name: "Flexi Rex",
      description:
        "Print-in-place flexible T-Rex toy. No assembly required! A crowd favorite that demonstrates 3D printing magic.",
      price: 14.99,
      imageUrl: "/images/flexi-rex.jpg",
      modelUrl: "/models/flexi-rex.glb",
      category: "Toys",
    },
    {
      name: "Desk Organizer",
      description:
        "Modular desk organizer with slots for pens, cards, and small items. Honeycomb pattern design.",
      price: 24.99,
      imageUrl: "/images/desk-organizer.jpg",
      modelUrl: "/models/desk-organizer.glb",
      category: "Office",
    },
  ]);

  console.log("✅ Seeding complete!");
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
