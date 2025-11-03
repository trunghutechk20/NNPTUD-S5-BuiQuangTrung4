// Fake auth middleware for quick testing.
// Change req.user.role to 'USER' | 'MOD' | 'ADMIN' to simulate different roles.
module.exports.authenticate = (req, res, next) => {
  // default role for testing
  req.user = { username: 'demo', role: 'ADMIN' }; // change role here
  next();
};

// authorize middleware: pass array of allowed roles
module.exports.authorize = (allowedRoles = []) => {
  return (req, res, next) => {
    const role = req.user && req.user.role;
    if (!role) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    if (allowedRoles.includes(role)) return next();
    return res.status(403).json({ success: false, message: 'Forbidden' });
  };
};
