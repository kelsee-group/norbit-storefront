// norbit-storefront/lib/sanity.ts
import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: 'ky8irjx8', // 請替換成您實際的 ID
  dataset: 'production',
  apiVersion: '2026-06-04', // 使用今天的日期
  useCdn: true, // 如果希望即時看到更新，可以設為 false
});