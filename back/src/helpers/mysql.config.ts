import mysql from 'mysql2'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'db',
    user: process.env.MYSQL_USER || 'dultez',
    password: process.env.MYSQL_PASSWORD || 'pass',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    database: process.env.MYSQL_DATABASE || 'authenticator',
})

pool.getConnection((err, connection) => {
    if (err) {
        throw err
    }
    console.log('DB connected')
    connection.release()
})

export default pool