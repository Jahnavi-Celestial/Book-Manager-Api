import pool from "../config/database.js";

export async function createBook(req, res){
    try{
        const {book_name, book_detail, author_name, publish_date, price} = req.body 

        if(!book_name || !book_detail || !author_name || !publish_date || !price){
            return res.json({message: "Every Data is required"});
        }

        const result = await pool.query(
            "INSERT INTO books(book_name, book_detail, author_name, publish_date, price) VALUES($1, $2, $3, $4, $5)",
            [book_name, book_detail, author_name, publish_date, price]
        )

        res.json({
            message: "Books created successfully"
        })
    }
    catch(error){
        res.json({
            message: error.message
        })
    }
}

export async function getBooks(req, res){
    try{
        const result = await pool.query(
            "SELECT * from books"
        )

        const books = result.rows

        res.json({
            message: "Books fetched successfully",
            books: books
        })
    }
    catch(error){
        res.json({
            message: error.message
        })
    } 
}

export async function getBookById(req, res){
    try{
        const id = req.params.id

        const result = await pool.query(
            "SELECT * from books where id = $1",
            [id]
        )

        const book = result.rows[0]

        res.json({
            message: "Books fetched successfully",
            books: book
        })
    }
    catch(error){
        res.json({
            message: error.message
        })
    } 
}

export async function updateBook(req, res){
    try{
        const {book_name, book_detail, author_name, publish_date, price} = req.body 

        if(!book_name || !book_detail || !author_name || !publish_date || !price){
            return res.json({message: "Every Data is required"});
        }

        const id = req.params.id

        const result = await pool.query(
            "UPDATE books set book_name = $1, book_detail = $2, author_name = $3, publish_date = $4, price = $5 WHERE id = $6 RETURNING *",
            [book_name, book_detail, author_name, publish_date, price, id]
        )

        res.json({
            message: "Book updated successfully"
        })

    }
    catch(error){
        res.json({
            message: error.message
        })
    }
}

export async function deleteBook(req, res){
    try{
        const id = req.params.id 

        await pool.query(
            "DELETE FROM books WHERE id = $1",
            [id]
        )

        res.json({
            message: "book deleted successfully"
        })
    }
    catch(error){
        res.json({
            message: error.message
        })
    }
}