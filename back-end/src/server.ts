// src/app.ts
import express from "express";
import cors from "cors";
import routes from "./routes";

import dotenv from "dotenv";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);

dotenv.config();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
