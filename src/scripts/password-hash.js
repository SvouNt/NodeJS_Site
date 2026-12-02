const bcrypt = require('bcryptjs');
const password = process.argv[2];

if (!password) {
  console.error('Использование: npm run db:hash-password -- <пароль>');
  console.error('Хеш положить в .env → ADMIN_PASSWORD_HASH');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
console.log(hash);