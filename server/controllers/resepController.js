const db = require('../db/db');

const getResepById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM resep WHERE id = ?', [id], (err, resep) => {
      if (err) return reject(err);
      if (!resep) return resolve(null);

      db.all('SELECT * FROM bahan WHERE resep_id = ?', [id], (err, bahan) => {
        if (err) return reject(err);
        db.all('SELECT * FROM langkah WHERE resep_id = ? ORDER BY urutan', [id], (err, langkah) => {
          if (err) return reject(err);
          resolve({ ...resep, bahan, langkah });
        });
      });
    });
  });
};

// GET /resepUMKM — semua resep dengan filter & paginasi
const getAllResep = (req, res) => {
  const { kategori, kesulitan, page = 1, limit = 6 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  let conditions = [];
  let params = [];

  if (kategori && kategori !== 'Semua') { conditions.push('kategori = ?'); params.push(kategori); }
  if (kesulitan && kesulitan !== 'Semua') { conditions.push('kesulitan = ?'); params.push(kesulitan); }

  const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';

  db.get(`SELECT COUNT(*) as total FROM resep ${whereClause}`, params, (err, countRow) => {
    if (err) return res.status(500).json({ success: false, message: err.message });

    db.all(
      `SELECT * FROM resep ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset],
      async (err, resepList) => {
        if (err) return res.status(500).json({ success: false, message: err.message });

        try {
          const resepWithDetails = await Promise.all(resepList.map(r => getResepById(r.id)));
          res.json({
            success: true,
            data: resepWithDetails,
            pagination: {
              total: countRow.total,
              page: parseInt(page),
              limit: parseInt(limit),
              totalPages: Math.ceil(countRow.total / parseInt(limit))
            }
          });
        } catch (e) {
          res.status(500).json({ success: false, message: e.message });
        }
      }
    );
  });
};

// GET /resepUMKM/:id
const getResepDetail = async (req, res) => {
  try {
    const resep = await getResepById(req.params.id);
    if (!resep) return res.status(404).json({ success: false, message: 'Resep tidak ditemukan' });
    res.json({ success: true, data: resep });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /resepUMKM
const createResep = (req, res) => {
  const { nama, kategori, kesulitan, gambar, bahan, langkah } = req.body;
  const filteredBahan = bahan.filter(b => b.trim() !== '');
  const filteredLangkah = langkah.filter(l => l.trim() !== '');

  db.run(
    'INSERT INTO resep (nama, kategori, kesulitan, gambar) VALUES (?, ?, ?, ?)',
    [nama.trim(), kategori, kesulitan, gambar || '🍽️'],
    function (err) {
      if (err) return res.status(500).json({ success: false, message: err.message });
      const resepId = this.lastID;

      const stmtBahan = db.prepare('INSERT INTO bahan (resep_id, bahan) VALUES (?, ?)');
      filteredBahan.forEach(b => stmtBahan.run(resepId, b.trim()));
      stmtBahan.finalize();

      const stmtLangkah = db.prepare('INSERT INTO langkah (resep_id, urutan, langkah) VALUES (?, ?, ?)');
      filteredLangkah.forEach((l, i) => stmtLangkah.run(resepId, i + 1, l.trim()));
      stmtLangkah.finalize();

      res.status(201).json({ success: true, message: 'Resep berhasil ditambahkan!', id: resepId });
    }
  );
};

// DELETE /resepUMKM/:id
const deleteResep = (req, res) => {
  db.run('DELETE FROM resep WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (this.changes === 0) return res.status(404).json({ success: false, message: 'Resep tidak ditemukan' });
    res.json({ success: true, message: 'Resep berhasil dihapus' });
  });
};

module.exports = { getAllResep, getResepDetail, createResep, deleteResep };