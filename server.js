const express = require('express');
const cors = require('cors');

// import routes
const authRoutes = require('./routes/auth.route');
const usersRoutes = require('./routes/users.route');

// initialize app
const app = express();
app.use(cors());
app.use(express.json());

// declare routes
app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)

// hello world message at root
app.get('/', (req, res) => {
    res.json({message: 'Hello World from the backend'});
});

// open server to listen on port 5000
app.listen(5000, '0.0.0.0', () => {
    console.log(`Server running on port 5000`);
});
