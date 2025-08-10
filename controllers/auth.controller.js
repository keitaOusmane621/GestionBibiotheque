const jwt = require('jsonwebtoken');

// stock temporaire users (normalement DB)
const users = [
  { id: 1, username: 'admin', password: 'admin' }, // jamais en clair en prod !!
];

exports.login = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.status(401).json({ message: 'Identifiants invalides' });

  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });

  res.json({ token });
};