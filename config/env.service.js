import dotenv from 'dotenv'
import path from 'path'

dotenv.config({path:path.resolve('./config/.env')})

const port=process.env.port
const databaseurl=process.env.databaseurl
const jwt_key=process.env.jwt_key

export const env={
    port,
    databaseurl,
    jwt_key
} 