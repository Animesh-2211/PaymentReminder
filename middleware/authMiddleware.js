import jwt from 'jsonwebtoken';

const protect = (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  // Check if authorization header exists and is a string starting with 'Bearer'
  if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    try {
      token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    return res.status(401).json({ message: 'Not authorized, no token or invalid format' });
  }
};

export { protect };
