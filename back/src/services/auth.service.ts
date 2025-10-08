import pool from '../helpers/mysql.config'
import { RowDataPacket } from 'mysql2'
import bcrypt from 'bcrypt'
import speakeasy from 'speakeasy'

class AuthService {
    async verifyUser(email: string, password: string): Promise<number> {
        const sql = `SELECT password, userId FROM Users WHERE email = ?`
        const [rows] = await pool.promise().execute<RowDataPacket[]>(sql, [email])

        if (rows.length === 0) return -1

        const hashedPassword = rows[0].password
        const result = await bcrypt.compare(password, hashedPassword)
        return result ? rows[0].userId : -1
    }

    async verifyOTP(userId: number, token: string, otpAuth: boolean): Promise<boolean> {
        const sql = `SELECT secret FROM Totp WHERE userId = ?`
        const [rows] = await pool.promise().execute<RowDataPacket[]>(sql, [userId])
        if (rows.length == 0) {
            return false
        }

        const secret = rows[0].secret
        const expectedToken = speakeasy.totp({ secret, encoding: "base32" });
        const verified = speakeasy.totp.verify({
            secret,
            encoding: "base32",
            token: String(token).trim(),
            window: 1
        })

        if (verified) {
            if (!otpAuth) {
                const updateState = `UPDATE Totp SET totpEnabled = TRUE WHERE userId = ?`
                const [rowsUpdate]  = await pool.promise().execute<RowDataPacket[]>(updateState, [userId])
            }
            return true
        } 

        return false
    }

    async totpEnabled(userId: number): Promise<boolean> {
        const sql = `SELECT totpEnabled FROM Totp WHERE userId = ?`
        const [rows] = await pool.promise().execute<RowDataPacket[]>(sql, [userId])

        if (rows.length === 0) return false
        return rows[0].totpEnabled === 1
    }
}

export default new AuthService()