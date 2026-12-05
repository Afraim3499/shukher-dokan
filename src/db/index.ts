import 'dotenv/config';
import { attachDatabasePool } from '@vercel/functions';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool, type PoolConfig } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

const isVercel = Boolean(process.env.VERCEL);

function buildPoolConfig(): PoolConfig {
  const connectionString = process.env.DATABASE_URL || process.env.DIRECT_URL;
  const host = process.env.SQL_HOST || '';

  const isSupabase =
    Boolean(connectionString && /supabase\.(com|co)/i.test(connectionString)) ||
    /supabase\.(com|co)/i.test(host);

  const useSsl =
    isSupabase ||
    process.env.SQL_SSL === 'true' ||
    process.env.NODE_ENV === 'production';

  const defaultMax = isVercel ? 3 : 10;

  const baseConfig: PoolConfig = {
    max: Number(process.env.SQL_POOL_MAX || defaultMax),
    idleTimeoutMillis: isVercel ? 5000 : 20000,
    connectionTimeoutMillis: 10000,
    allowExitOnIdle: true,
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  };

  if (connectionString) {
    return {
      ...baseConfig,
      connectionString,
    };
  }

  return {
    ...baseConfig,
    host: process.env.SQL_HOST,
    port: process.env.SQL_PORT ? Number(process.env.SQL_PORT) : 5432,
    user: process.env.SQL_USER,
    password: process.env.SQL_PASSWORD,
    database: process.env.SQL_DB_NAME || 'postgres',
  };
}

export const createPool = (): Pool => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool(buildPoolConfig());

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle PostgreSQL pool client:', err);
    });

    // Vercel Fluid Compute lifecycle hook: gracefully drains idle clients before instance freeze
    if (isVercel) {
      attachDatabasePool(global._postgresPool);
    }
  }
  return global._postgresPool;
};

export const pool = createPool();

export const db = drizzle(pool, { schema });

export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

export async function closeDatabasePool(): Promise<void> {
  if (global._postgresPool) {
    await global._postgresPool.end();
    global._postgresPool = undefined;
  }
}
