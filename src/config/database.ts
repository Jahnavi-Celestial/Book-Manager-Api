import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const {Pool} = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

try{
    await pool.connect();
    console.log("Connected to Database");
}
catch(error:any){
    console.log("Error in connecting to Database", error.messsage);
}

export default pool;