import express from "express";
import db from "./db/db.js";
import routes from "./routes.js"
const app = express();

const PORT = process.env.PORT || 3000;

console.log("Server starting...");
app.use(express.json());

app.use("/api",routes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});