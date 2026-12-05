import { createApp } from '../src/server/app.ts';

// Vercel Serverless / Fluid Compute entry point (static assets served directly from Vercel Edge CDN)
const app = createApp({
  enableStatic: false,
  enableSsrHtml: true,
});

export default app;
