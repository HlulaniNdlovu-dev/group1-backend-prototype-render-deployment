import pool  from './db/db.js';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.route.js';
import usersRoutes from './routes/users.route.js';

const app = express();

app.use(cors());
app.use(express.json()); // lets Express read JSON from req.body

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
