import express from "express";
import { askRoute } from "./routes/ask.js";
import { errorHandler } from "../utils/AppError.js";

const app = express();

app.use(express.json());

app.use("/ask", askRoute);

app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});