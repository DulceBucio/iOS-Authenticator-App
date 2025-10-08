import pool from '../helpers/mysql.config'
import { User } from '../types/user'
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import bcrypt from 'bcrypt'

class UserService {
    private readonly saltRounds = 10
    async createUser(email: string, password: string): Promise<User> {
        const sql = `INSERT INTO Users (email, password) VALUES (?, ?)`
        try {
            const hashedPassword = await bcrypt.hash(password, this.saltRounds)
            const [result] = await pool.promise().execute<ResultSetHeader>(sql, [email, hashedPassword])
            
            const userId = result.insertId
            const newUser: User = {
                userId,
                email
            }

            return newUser
        } catch (error) {
            console.error('Error creating user')
            throw new Error('Could not create new user')
        }
    }
}

export default new UserService()