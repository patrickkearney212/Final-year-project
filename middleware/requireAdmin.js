const requireAdmin = (req, res, next) => {
  const roles = req.user?.roles || [];

  const normalizedRoles = Array.isArray(roles)
    ? roles.map(role => String(role).toLowerCase())
    : [];

  if (!normalizedRoles.includes('admin')) {
    return res.status(403).json({
      success: false,
      error: 'Admin access required',
    });
  }

  next();
};

module.exports = requireAdmin;