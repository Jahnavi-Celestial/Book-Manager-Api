import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const {Pool} = pg
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

try{
    await pool.connect()
    console.log("Connected to DataBase");
}
catch(err){
    console.log("Error connecting to database");
}

export default pool;