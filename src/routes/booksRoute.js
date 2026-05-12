import {Router} from "express";
import * as booksController from "../controllers/booksController.js";

export const booksRouter = Router();

booksRouter.post("/", booksController.createBook);

booksRouter.get("/", booksController.getBooks);

booksRouter.get("/:id", booksController.getBookById);

booksRouter.put("/:id", booksController.updateBook);

booksRouter.delete("/:id", booksController.deleteBook);