module.exports = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Token tidak ditemukan' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Hanya admin yang bisa melakukan operasi ini' });
  }

  next();
};
