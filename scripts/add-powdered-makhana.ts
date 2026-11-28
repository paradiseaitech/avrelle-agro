import { config } from "dotenv";
config({ path: ".env.local" });
config();

import { getDb, schema } from "../src/db";
import { eq } from "drizzle-orm";

async function main() {
  const db = getDb();
  console.log("Checking for Powdered Makhana product...");

  const existing = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.slug, "powdered-makhana-100g"));

  let productId: string;

  if (existing.length === 0) {
    console.log("Adding Powdered Makhana product...");
    const [inserted] = await db
      .insert(schema.products)
      .values({
        slug: "powdered-makhana-100g",
        name: "AVRELLE Pure Makhana Powder — 100g Pack",
        tagline: "100% pure micro-milled fox nut powder for health, bakery & wellness.",
        description:
          "Made from 100% natural, roasted Mithila fox nuts finely micro-milled into pure, preservative-free makhana powder. Ideal for smoothies, baby food, health shakes, gluten-free baking, and traditional kheer or desserts.",
        storageInstructions:
          "Store in a cool, dry place in an airtight container. Keep away from moisture and strong odours.",
        ingredients: "100% Pure Makhana (fox nuts / lotus seeds powder). No additives or preservatives.",
        images: ["/brand/100g.png"],
        status: "published",
        featured: true,
        retailAvailable: true,
        usesSamplePrices: false,
      })
      .returning();
    productId = inserted.id;
    console.log("Created product with ID:", productId);
  } else {
    productId = existing[0].id;
    console.log("Product already exists with ID:", productId);
    await db
      .update(schema.products)
      .set({
        name: "AVRELLE Pure Makhana Powder — 100g Pack",
        retailAvailable: true,
        status: "published",
      })
      .where(eq(schema.products.id, productId));
  }

  // Check or upsert variant
  const sku = "AVG-PWD-100G";
  const existingVariant = await db
    .select()
    .from(schema.productVariants)
    .where(eq(schema.productVariants.sku, sku));

  if (existingVariant.length === 0) {
    console.log("Inserting 100g variant at ₹129 (12900 paise)...");
    await db.insert(schema.productVariants).values({
      productId,
      label: "100 g",
      weightG: 100,
      pricePaise: 12900,
      compareAtPricePaise: 16900,
      stock: 100,
      sku,
      active: true,
      sortOrder: 0,
    });
    console.log("Inserted variant successfully!");
  } else {
    console.log("Updating existing variant to ₹129 (12900 paise)...");
    await db
      .update(schema.productVariants)
      .set({
        pricePaise: 12900,
        compareAtPricePaise: 16900,
        label: "100 g",
        weightG: 100,
        active: true,
      })
      .where(eq(schema.productVariants.id, existingVariant[0].id));
    console.log("Updated variant successfully!");
  }

  console.log("Powdered Makhana product is ready!");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Error adding powdered makhana:", err);
    process.exit(1);
  });

