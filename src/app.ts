import express from "express";
import { booksRouter } from "./routes/booksRoutes.ts";
import { authRouter } from "./routes/authRoutes.ts";

const app = express();

app.use(express.json());

app.use("",authRouter)
app.use("/books", booksRouter)

export default app;