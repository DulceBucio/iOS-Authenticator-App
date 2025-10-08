import { Request, Response } from 'express'
import authService from '../services/auth.service'
import generateService from '../services/generate.service'

class AuthController {
    login = async(req: Request, res: Response): Promise<undefined> => {
        try {
            const user = req.body

            const userId = await authService.verifyUser(user.email, user.password)
            if (userId === -1) {
                res.status(401).json({
                    message: 'Invalid credentials',
                    error: 'Invalid credentials'
                })
            } else {
                const otpAuth = await authService.totpEnabled(userId)
                res.json({
                    userId, 
                    otpAuth
                })
            }

        } catch(error) {
            res.status(500).json({
                message: 'Failed to verify credentials',
                error: error instanceof Error ? error.message : 'Unknown Error'
            })
        }
    }

    setup = async(req: Request, res: Response): Promise<undefined> => {
        try {
            const { id } = req.params
            const userId = Number(id)
            if (isNaN(userId)) {
                res.status(400).json({ message: 'Invalid user id'})
                return
            }
            const qrCodeUrl = await generateService.setupTOTP(userId)

            res.json({ qrCodeUrl })
        } catch (error) {
            res.status(500).json({
                message: 'Failed to setup Two Factor Authentication',
                error: error instanceof Error ? error.message : 'Unknown Error'
            })
        }
    }

    verify = async(req: Request, res: Response): Promise<undefined> => {
        try {
            const { userId, token, otpAuth } = req.body
            const numericId = Number(userId)

            if (isNaN(numericId)) {
                res.status(400).json({ message: 'Invalid user id'})
                return
            }

            const valid = await authService.verifyOTP(numericId, token, otpAuth)
            console.log(valid)

            if (!valid) {
                res.status(401).json({
                    message: 'Invalid OTP'
                })
                return
            }

            res.status(200).json({ userId })
        } catch(error) {
            res.status(500).json({
                message: 'Failed to verify TOTP',
                error: error instanceof Error ? error.message : 'Unknown Error'
            })
        }
    }
}

export default new AuthController()