import express from 'express';
import cors from 'cors';
import userRoutes from './routes/user.routes'
import authRoutes from './routes/auth.routes'

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes)
app.use('/auth', authRoutes)

app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});