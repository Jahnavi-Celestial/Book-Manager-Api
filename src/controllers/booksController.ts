import type {Request, Response} from "express";
import pool from "../config/database.ts";

export async function createBook(req: Request,res: Response){
    try{
        const {book_name, book_detail, author_name, publish_date, price} = req.body;

        if(!book_name || !book_detail || !author_name || !publish_date || !price){
            return res.json({
                message: "Every detail is required"
            })
        }

        const result = await pool.query(
            "INSERT INTO books(book_name, book_detail, author_name, publish_date, price) VALUES($1, $2, $3, $4, $5)",
            [book_name, book_detail, author_name, publish_date, price]
        )

        res.json({
            message: "Book created successfully"
        })
    }
    catch(error: any){
        res.json({
            message: error.message
        })
    }
}

export async function getBooks(req: Request,res: Response){
    try{
        const result = await pool.query(
            "SELECT * from books"
        )

        const books = result.rows 

        res.json({
            message: "Book fetched successfully",
            books: books
        })
    }
    catch(error: any){
        res.json({
            message: error.message
        })
    }
}

export async function getBookById(req: Request,res: Response){
    try{
        const id = req.params.id 

        const result = await pool.query(
            "SELECT * from books WHERE id=$1",
            [id]
        )

        const book = result.rows[0];

        res.json({
            message: "Book fetched successfully",
            book: book
        })
    }
    catch(error: any){
        res.json({
            message: error.message
        })
    }
}

export async function updateBook(req: Request,res: Response){
    try{
        const id = req.params.id

        const {book_name, book_detail, author_name, publish_date, price} = req.body;

        if(!book_name || !book_detail || !author_name || !publish_date || !price){
            return res.json({
                message: "Every detail is required"
            })
        }

        const result = await pool.query(
            "UPDATE books SET book_name = $1, book_detail = $2, author_name = $3, publish_date = $4, price = $5 where id = $6 RETURNING *",
            [book_name, book_detail, author_name, publish_date, price, id]
        )

        const book = result.rows[0];

        res.json({
            message: "Book Updated Successfully",
            book: book
        })
    }
    catch(error: any){
        res.json({
            message: error.message
        })
    }
}

export async function deleteBook(req: Request,res: Response){
    try{
        const id = req.params.id 

        await pool.query(
            "DELETE FROM books WHERE id = $1",
            [id]
        )

        res.json({
            message: "Book Deleted Successfully"
        })
    }
    catch(error: any){
        res.json({
            message: error.message
        })
    }
}