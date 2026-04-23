const jwt = require('jsonwebtoken');
const JWT_SECRET = 'Hello Exim'
const authenticateToken = (req, res, next) => {
  const token = req.header('token');
  console.log("token",token)
  if (!token) {
    return res.status(401).json({ message: 'Access denied, token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;  // Attach the user to the request object
    next();  // Proceed to the next middleware or route handler
  });
};

module.exports = authenticateToken;
