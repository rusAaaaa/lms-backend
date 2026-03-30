const role = (allowed) => (req, res, next) => {
  if (!req.user || req.user.role !== allowed) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  next();
};

module.exports = role;
