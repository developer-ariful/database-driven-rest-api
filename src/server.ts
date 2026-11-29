import "dotenv/config";
import app from "./app.js";
import { env } from "./config/env.js";


app.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`)
  console.log(`Health route is http://localhost:5000/api/v1/health`);
});
