import {neon} from "@neondatabase/serverless"
import config from "../config/config";

const sql = neon(config.database_connection);

const initDB =async()=>{
    await sql `
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(75) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    age INT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `

    await sql `
    CREATE TABLE IF NOT EXISTS orders(
    id SERIAL PRIMARY KEY,
    customersId INT NOT NULL REFERENCES users(id),
    quantity INT NOT NULL CHECK (quantity > 0),
    food TEXT NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `
    console.log("Database connected successfully");
}

export default initDB