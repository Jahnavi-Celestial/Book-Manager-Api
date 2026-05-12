import dotenv from "dotenv";

dotenv.config();

if(!process.env.DB_PASSWORD){
    throw new Error("DataBase Passwod is not defined in environment variables");
}

if(!process.env.DB_HOST){
    throw new Error("DataBase Host is not defined in environment variables");
}

if(!process.env.DB_PORT){
    throw new Error("DataBase Port is not defined in environment variables");
}

if(!process.env.DB_USER){
    throw new Error("DataBase User is not defined in environment variables");
}

if(!process.env.JWT_SECRET){
    throw new Error("JWT Secret is not defined in environemnt variables");
}

interface Config{
    DB_PASSWORD: string,
    DB_HOST: string,
    DB_PORT: string,
    DB_USER: string,
    JWT_SECRET: string
}

const config: Config = {
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_HOST: process.env.DB_HOST,
    DB_PORT: process.env.DB_PORT,
    DB_USER: process.env.DB_USER,
    JWT_SECRET: process.env.JWT_SECRET,
}

export default config;