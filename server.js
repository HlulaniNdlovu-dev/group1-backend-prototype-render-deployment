const express = require('express');
const cors = require('cors');

import authRoutes from './routes/auth.routes.js';
import usersRoutes from './routes/users.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
