const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const usersRoutes = require('./routes/users.routes');

const app = express();

app.use(cors());
app.use(express.json()); // lets Express read JSON from req.body

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
