const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { sub: 'testuser', email: 'test@example.com' },
  'changeme_secret', // Mets la même clé que dans ton fichier .env (JWT_SECRET)
  { expiresIn: '7d' }
);

console.log(token);
