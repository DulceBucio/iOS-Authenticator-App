import speakeasy from 'speakeasy'
import { TOTP } from '../types/totp'
import { RowDataPacket } from 'mysql2'
import pool from '../helpers/mysql.config'
import qrcode from 'qrcode'

class GenerateService {
    async setupTOTP(userId: number): Promise<string | null> {
        const sql = `SELECT * FROM Totp WHERE userId = ?`
        const [rows] = await pool.promise().execute<RowDataPacket[]>(sql, [userId])
        if (rows[0].secret === null) {
            const secret = speakeasy.generateSecret({ length: 20, 
                name: 'Dultez App'
            })

            const update = `UPDATE Totp SET secret = ? WHERE userId = ?`
            await pool.promise().execute(update, [secret.base32, userId])
            const dataUrl = await qrcode.toDataURL(secret.otpauth_url!)
            return dataUrl
        } else {
            return null
        }

    }
}

export default new GenerateService()