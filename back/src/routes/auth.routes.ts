import { Router } from 'express'
import authController from '../controllers/auth.controller'

const router = Router()
router.post('/login', authController.login)
router.get('/setup/:id', authController.setup)
router.post('/verify', authController.verify)

export default router