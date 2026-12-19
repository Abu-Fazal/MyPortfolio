import serverless from "serverless-http";
import app from "./app/app.js";
import { config } from "./app/config/env.js";

// Local development server listener (skipped in test & production)
if (!config.isProduction && !config.isTest) {
  app.listen(config.port, () => {
    console.log(`[Backend] Server running on http://localhost:${config.port}`);
  });
}

// Export app and serverless handler for Vercel
export default app;
export const handler = serverless(app);
