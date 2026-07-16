const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'tokaido.proxy.rlwy.net',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'oaFExlipBexBLdhFiPGCUtVDwChWhyvj',
  database: process.env.DB_NAME || 'team1_db',
  //waitForConnections: true,
  //connectionLimit: 10,
  timezone: '+02:00',
  //dateStrings: true
});

module.exports = pool.promise();
