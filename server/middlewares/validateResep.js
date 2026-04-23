const validateResep = (req, res, next) => {
  const { nama, kategori, kesulitan, bahan, langkah } = req.body;

  if (!nama || nama.trim() === '') {
    return res.status(400).json({ success: false, message: 'Nama resep wajib diisi' });
  }
  if (!kategori || kategori.trim() === '') {
    return res.status(400).json({ success: false, message: 'Kategori wajib diisi' });
  }
  if (!kesulitan || kesulitan.trim() === '') {
    return res.status(400).json({ success: false, message: 'Tingkat kesulitan wajib diisi' });
  }
  if (!bahan || !Array.isArray(bahan) || bahan.filter(b => b.trim() !== '').length < 1) {
    return res.status(400).json({ success: false, message: 'Minimal 1 bahan harus diisi' });
  }
  if (!langkah || !Array.isArray(langkah) || langkah.filter(l => l.trim() !== '').length < 1) {
    return res.status(400).json({ success: false, message: 'Minimal 1 langkah harus diisi' });
  }

  next();
};

module.exports = validateResep;