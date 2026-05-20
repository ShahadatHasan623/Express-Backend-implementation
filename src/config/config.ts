import dotenv from "dotenv"

dotenv.config({quiet:true})

const config={
    port :process.env.PORT,
    database_connection :process.env.DATABASE_CONNECTION_SECRET as string
}

export default config