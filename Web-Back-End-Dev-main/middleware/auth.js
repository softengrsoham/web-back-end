// server/middleware/auth.js
// Two gatekeepers that run BEFORE the controller on protected routes:
//   - protect: only lets logged-in users through (any role)
//   - admin:   only lets admins through (used after protect)
// They read the login token off the request, check it's real, and
// attach the matching user to req.user so the controller knows who's calling.
// Concept: docs/concepts.md → "Authorization: protecting routes"

import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

// Lets the request through only if it carries a valid login token.
// The client must send the token in this header shape:
//   Authorization: Bearer <token>
export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;

  // Missing or wrong shape → reject right away.
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401); // 401 = "you haven't proven who you are"
    throw new Error('Not authorized, no token provided');
  }

  // The header looks like "Bearer eyJhbGc..." — we only want the token part.
  const token = header.split(' ')[1];

  // Check the token is real and not expired. Throws if it has been
  // tampered with or has timed out.
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // Find the user the token belongs to. We leave out the password
  // field so it never accidentally appears in any response.
  const user = await User.findById(decoded.id).select('-password');
  if (!user) {
    res.status(401);
    throw new Error('Not authorized, user no longer exists');
  }

  // Attach the user to the request so the controller can read req.user.
  req.user = user;
  next();
});

// Lets the request through only if this user's role is admin.
// Must run AFTER protect so req.user is already set.
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  // 403 = "we know who you are, but you're not allowed to do this".
  res.status(403);
  throw new Error('Admin access required');
};
