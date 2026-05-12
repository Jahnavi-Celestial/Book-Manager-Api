import {Router} from "express";
import * as booksController from "../controllers/booksContoller.ts";
import { verifyUser } from "../middleware/authMiddleware.ts";

export const booksRouter = Router();

booksRouter.post("/", verifyUser, booksController.createBook);

booksRouter.get("/", verifyUser, booksController.getBooks);

booksRouter.get("/:id", verifyUser, booksController.getBookById);

booksRouter.put("/:id", verifyUser, booksController.updateBook);

booksRouter.delete("/:id", verifyUser, booksController.deleteBook);

