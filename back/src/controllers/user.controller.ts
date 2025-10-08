import { Request, Response } from 'express'
import userService from '../services/user.service'

class UserController {
    createUser = async(req: Request, res: Response): Promise<undefined> => {
        try {
            const user = req.body
            const response = await userService.createUser(user.email, user.password)

            res.status(200).json(response)
        } catch (error) {
            res.status(500).json({
                message: 'Failed to create a new user',
                error: error instanceof Error ? error.message : 'Unknown Error'
            })
        }
    }
}

export default new UserController()