const bcrypt = require('bcrypt');
const db = require('../db/db.js');

// POST /api/auth/login
async function login(req, res) {
  const { id, password } = req.body;

  try {
    // 1. Look up the user by government ID
    const [rows] = await db.query(
      'SELECT * FROM users WHERE gov_id = ? OR bus_card_number = ?',
      [id, id]
    );

    if (rows.length === 0) {
      return res.json({
        valid: false,
        reason: 'ID or Bus Card number not found.',
      });
    }

    const user = rows[0];

    // 2. Compare entered password with hashed password in DB
    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.json({
        valid: false,
        reason: 'Password is incorrect.',
      });
    }

    // 3. Success — send back the gov_id so the frontend can use it on future requests
    return res.json({
      valid: true,
      gov_id: user.gov_id,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ valid: false, reason: 'Server error.' });
  }
}

// POST /api/auth/register
async function register(req, res) {
  const {
    gov_id,
    card_number,
    first_name,
    last_name,
    physical_address,
    phone_number,
    email,
    password,
  } = req.body;

  try {
    // 1. Check that this card number exists in Tshwane Bus Service's records
    const [cardRows] = await db.query(
      'SELECT * FROM bus_card WHERE card_number = ?',
      [card_number]
    );

    if (cardRows.length === 0) {
      return res.json({
        success: false,
        reason: 'Card number not found in system.',
      });
    }

    // 2. Check the gov_id matches the one linked to that card
    const linkedCard = cardRows[0];
    const [[user]] = await db.query(
      'SELECT * FROM user WHERE user.id = ?',
      [linkedCard.user_id]
    );
    if (linkedCard.user_id !== gov_id) {
      return res.json({
        success: false,
        reason: "The ID entered doesn't match the linked card number.",
      });
    }

    // 3. Hash the password before storing it
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Insert the new user
    await db.query(
      `INSERT INTO users 
        (gov_id, card_number, first_name, last_name, street_address, city, postal_code, phone_number, email, password) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [gov_id, card_number, first_name, last_name, physical_address, phone_number, email, hashedPassword]
    );

    return res.json({ success: true });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, reason: 'Server error.' });
  }
}

module.exports = { login, register };
