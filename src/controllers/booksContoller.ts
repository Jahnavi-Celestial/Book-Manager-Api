import pool from '../config/database.ts'
import type {Request, Response} from "express";

interface Book{
    book_name: string, 
    book_detail: string, 
    author_name: string, 
    publish_date: string, 
    price: Number
}

export async function createBook(req: Request,res: Response){
    const {book_name, book_detail, author_name, publish_date, price}: Book = req.body 

    const user_id:string = req.user.id

    try{
        const result = await pool.query(
            "INSERT INTO books(book_name, book_detail, author_name, publish_date, price, user_id) VALUES($1, $2, $3, $4, $5, $6)",
            [book_name, book_detail, author_name, publish_date, price, user_id]
        )

        res.json({
            message: "Book created successfully",
        });
    }
    catch(error: any){
        res.json({
            message: error.message,
        });
    }
}

export async function getBooks(req: Request,res: Response){
    try{
        const user_id:string = req.user.id;

        const result = await pool.query(
            "SELECT * from books WHERE user_id = $1",
            [user_id]
        )

        const books: Book[] = result.rows;

        res.status(200).json({
            message: "All books fetched successfully",
            books: books
        })
    }
    catch(error: any){
        res.json({
            message: error.message,
        });
    }
}

export async function getBookById(req: Request,res: Response){
    try{
        const id: string|string[]|undefined = req.params.id;
        const user_id = req.user.id;

        const result = await pool.query(
            "SELECT * from books WHERE id = $1 AND user_id = $2",
            [id, user_id]
        )

        if(result.rows.length == 0){
            return res.json({
                message: "Invalid User"
            })
        }

        const book: Book = result.rows[0]

        res.json({
            message: "Book fetched successfully",
            book: book
        })
    }
    catch(error: any){
        res.json({
            message: error.message,
        });
    }
}

export async function updateBook(req: Request,res: Response){
    try{
        const id: string|string[]|undefined = req.params.id
        const user_id: string = req.user.id;
        const {book_name, book_detail, author_name, publish_date, price} = req.body  

        const result = await pool.query(
            "UPDATE books SET book_name = $1, book_detail = $2, author_name = $3, publish_date = $4, price = $5 WHERE id = $6 AND user_id = $7",
            [book_name, book_detail, author_name, publish_date, price, id, user_id]
        )

        if(result.rows.length == 0){
            return res.json({
                message: "Invalid User"
            })
        }

        const book: Book = result.rows[0]

        res.json({
            message: "Books updated successfully",
            book: book
        })
    }
    catch(error: any){
        res.json({
            message: error.message,
        });
    }
}

export async function deleteBook(req: Request,res: Response){
    try{
        const id: string|string[]|undefined = req.params.id

        const user_id: string = req.user.id;

        await pool.query(
            "DELETE FROM books WHERE id = $1 AND user_id = $2",
            [id, user_id]
        );
        
        res.json({
            message: "book deleted successfully"
        })
    }
    catch(error: any){
        res.json({
            message: error.message,
        });
    }
}