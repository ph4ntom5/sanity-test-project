import { sanityClient } from 'sanity:client';

export async function fetchSanity<T = any>(query: string, params?: Record<string, unknown>): Promise<T | null> {
  try {
    return await sanityClient.fetch<T>(query, params || {});
  } catch {
    return null;
  }
}
