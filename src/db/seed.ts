import 'dotenv/config';
import { closeDatabasePool } from './index.ts';
import { ensureSeeded, getStoreSettings, listProducts } from './repository.ts';

async function main() {
  console.log('Connecting to Supabase PostgreSQL and seeding Shukher Dokan...');
  await ensureSeeded();
  const [allProducts, settings] = await Promise.all([
    listProducts(true),
    getStoreSettings(),
  ]);
  console.log(`Seed complete: ${allProducts.length} products active in Supabase.`);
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
