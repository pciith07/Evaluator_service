import type { Express } from "express";
import express from "express";

const app: Express = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server started at *:${PORT}`);
});
