import dotenv from 'dotenv';
import * as z from 'zod';

dotenv.config({
  path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env'
});

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  DATABASE_URL: z.string(),

  SESSION_SECRET: z.string().min(32)
});

const result = envSchema.parse(process.env);

export const env = result;
