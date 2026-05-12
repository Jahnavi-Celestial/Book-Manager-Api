import pg from "pg";
import config from "./config.ts";

const {Pool} = pg;

const pool = new Pool({
    host: config.DB_HOST,
    port: Number(config.DB_PORT),
    user: config.DB_USER,
    database: 'BookDB',
    password: config.DB_PASSWORD
})

pool.connect()
  .then(() => console.log("PostgreSQL connected"))
  .catch(err => console.log(err));

export default pool
