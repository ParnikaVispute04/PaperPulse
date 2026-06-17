import jwt from 'jsonwebtoken';

export default function authMiddleware(req, res, next) {
  const token = req.cookies.access_token || req.headers.authorization?.split(' ')[1]; // Check both cookie and Authorization header

  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;  // Attach the decoded token (user info) to the request
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
}
