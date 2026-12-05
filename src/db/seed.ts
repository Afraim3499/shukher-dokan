import 'dotenv/config';
import { notInArray } from 'drizzle-orm';
import { closeDatabasePool, db, pool } from './index.ts';
import { products } from './schema.ts';
import { ensureSeeded, getStoreSettings, listProducts } from './repository.ts';
import { SEED_PRODUCTS } from './seedData.ts';

async function main() {
  console.log('Connecting to Supabase PostgreSQL and syncing Shukher Dokan branded catalog...');
  await ensureSeeded();

  const activeSlugs = SEED_PRODUCTS.map((p) => p.slug);

  // Upsert every branded launch product with latest Shukher Dokan copy, price & WebP photography
  for (const item of SEED_PRODUCTS) {
    await db
      .insert(products)
      .values(item)
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          name: item.name,
          category: item.category,
          price: item.price,
          compareAtPrice: item.compareAtPrice,
          stock: item.stock,
          imageUrl: item.imageUrl,
          moodTagEn: item.moodTagEn,
          moodTagBn: item.moodTagBn,
          subtitleEn: item.subtitleEn,
          subtitleBn: item.subtitleBn,
          highlightsEn: item.highlightsEn,
          highlightsBn: item.highlightsBn,
          descriptionEn: item.descriptionEn,
          descriptionBn: item.descriptionBn,
          ingredientsEn: item.ingredientsEn,
          ingredientsBn: item.ingredientsBn,
          usageEn: item.usageEn,
          usageBn: item.usageBn,
          isFeatured: item.isFeatured,
          isActive: true,
          updatedAt: new Date(),
        },
      });
  }

  // Safely retire old generic catalog products: delete unreferenced ones, deactivate any tied to historical orders
  const legacyRows = await db
    .select({ id: products.id, slug: products.slug })
    .from(products)
    .where(notInArray(products.slug, activeSlugs));

  let deletedCount = 0;
  let archivedCount = 0;
  for (const row of legacyRows) {
    const refCheck = await pool.query(
      `SELECT COUNT(*)::int AS cnt FROM order_items WHERE product_id = $1`,
      [row.id]
    );
    const refs = refCheck.rows[0]?.cnt ?? 0;
    if (refs === 0) {
      await pool.query(`DELETE FROM products WHERE id = $1`, [row.id]);
      deletedCount += 1;
    } else {
      await pool.query(
        `UPDATE products SET is_active = false, is_featured = false, updated_at = NOW() WHERE id = $1`,
        [row.id]
      );
      archivedCount += 1;
    }
  }

  if (deletedCount > 0 || archivedCount > 0) {
    console.log(
      `Cleaned legacy generic products: ${deletedCount} deleted, ${archivedCount} archived (order history preserved).`
    );
  }

  const [allActive, settings] = await Promise.all([
    listProducts(false),
    getStoreSettings(),
  ]);
  console.log(`Seed complete: ${allActive.length} branded Shukher Dokan products active in Supabase:`);
  for (const p of allActive) {
    console.log(`  - [${p.category}] ${p.name} (৳${p.price}) -> ${p.slug}`);
  }
  console.log(
    `Store settings synced (Free delivery threshold: ৳${settings.freeDeliveryThreshold}, Dhaka fee: ৳${settings.dhakaDeliveryFee}).`
  );
  await closeDatabasePool();
}

main().catch(async (err) => {
  console.error('Supabase seed failed:', err);
  await closeDatabasePool();
  process.exit(1);
});
