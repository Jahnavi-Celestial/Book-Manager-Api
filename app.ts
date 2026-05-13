import express from "express";
import dotenv from "dotenv";
import { booksRouter } from "./src/routes/booksRoute.ts";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/books", booksRouter);

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`Server running at port http://localhost:${PORT}`)
})