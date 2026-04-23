const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'resep.db');

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Gagal konek ke database:', err);
  } else {
    console.log('✅ Terkoneksi ke SQLite database');
    initDB();
  }
});

function initDB() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS resep (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nama TEXT NOT NULL,
      kategori TEXT NOT NULL,
      kesulitan TEXT NOT NULL,
      gambar TEXT DEFAULT '🍽️',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS bahan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      resep_id INTEGER NOT NULL,
      bahan TEXT NOT NULL,
      FOREIGN KEY (resep_id) REFERENCES resep(id) ON DELETE CASCADE
    )`);

    db.run(`PRAGMA foreign_keys = ON`);

    db.run(`CREATE TABLE IF NOT EXISTS langkah (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      resep_id INTEGER NOT NULL,
      urutan INTEGER NOT NULL,
      langkah TEXT NOT NULL,
      FOREIGN KEY (resep_id) REFERENCES resep(id) ON DELETE CASCADE
    )`);

    db.get('SELECT COUNT(*) as count FROM resep', (err, row) => {
      if (!err && row.count === 0) seedData();
    });
  });
}

function seedData() {
  const resepData = [
    {
      nama: 'Rendang Sapi', kategori: 'Lauk', kesulitan: 'Sulit', gambar: '🥩',
      bahan: ['500g daging sapi', '400ml santan kental', '3 batang serai', '5 lembar daun jeruk', '1 sdt garam', '1 sdt gula merah'],
      langkah: ['Potong daging sapi 3-4 cm', 'Haluskan bumbu: bawang merah, bawang putih, cabai, jahe, kunyit', 'Tumis bumbu hingga harum, masukkan serai dan daun jeruk', 'Masukkan daging, aduk rata', 'Tuang santan, masak api sedang sambil diaduk', 'Kecilkan api hingga santan mengering dan daging coklat gelap', 'Koreksi rasa dan sajikan']
    },
    {
      nama: 'Gado-Gado Jakarta', kategori: 'Sayuran', kesulitan: 'Mudah', gambar: '🥗',
      bahan: ['200g kacang tanah goreng', '2 sdm kecap manis', 'Kangkung, tauge, kol', 'Tahu dan tempe goreng', 'Telur rebus', 'Kerupuk'],
      langkah: ['Rebus sayuran hingga matang tapi renyah', 'Goreng tahu dan tempe hingga kecoklatan', 'Haluskan kacang tanah untuk saus', 'Tambahkan kecap manis, gula, garam secukupnya', 'Tata sayuran di piring saji', 'Siram dengan saus kacang', 'Tambahkan kerupuk dan telur rebus']
    },
    {
      nama: 'Soto Ayam Lamongan', kategori: 'Sup', kesulitan: 'Sedang', gambar: '🍲',
      bahan: ['1 ekor ayam kampung', '2 batang serai', '1 sdt kunyit bubuk', '1 sdt ketumbar', 'Mie soun', 'Tauge', 'Telur rebus'],
      langkah: ['Rebus ayam dengan rempah hingga empuk', 'Angkat ayam, suwir dagingnya', 'Saring kaldu dan didihkan kembali', 'Haluskan bumbu dan tumis, masukkan ke kaldu', 'Siapkan soun dan tauge', 'Sajikan dengan suwiran ayam dan telur']
    },
    {
      nama: 'Nasi Goreng Spesial', kategori: 'Nasi', kesulitan: 'Mudah', gambar: '🍳',
      bahan: ['2 piring nasi putih', '2 butir telur', '3 siung bawang putih', '5 bawang merah', '2 sdm kecap manis', 'Bakso secukupnya'],
      langkah: ['Panaskan minyak, tumis bawang merah dan putih', 'Masukkan telur, orak-arik setengah matang', 'Masukkan nasi, aduk rata', 'Tambahkan kecap manis, garam, dan merica', 'Masukkan bakso, aduk kembali', 'Sajikan dengan kerupuk dan acar']
    },
    {
      nama: 'Sate Ayam Madura', kategori: 'Lauk', kesulitan: 'Sedang', gambar: '🍢',
      bahan: ['500g daging ayam', '200g kacang tanah', '3 sdm kecap manis', 'Tusuk sate', 'Bawang merah goreng'],
      langkah: ['Potong daging kecil-kecil, tusuk dengan tusukan sate', 'Buat bumbu bakar dari kecap dan bawang putih', 'Marinasi sate 30 menit', 'Bakar sate di atas bara sambil dibolak-balik', 'Buat saus kacang dengan kecap dan bumbu halus', 'Sajikan dengan saus kacang dan lontong']
    },
    {
      nama: 'Gulai Ikan Padang', kategori: 'Lauk', kesulitan: 'Sedang', gambar: '🐟',
      bahan: ['500g ikan kakap', '300ml santan', 'Kunyit, jahe, lengkuas', 'Cabai merah', 'Daun kunyit', 'Asam kandis'],
      langkah: ['Bersihkan ikan, lumuri jeruk dan garam', 'Haluskan bumbu rempah', 'Tumis bumbu hingga harum', 'Masukkan santan dan daun kunyit', 'Masukkan ikan, masak api sedang', 'Koreksi rasa dan angkat']
    },
    {
      nama: 'Klepon', kategori: 'Dessert', kesulitan: 'Sedang', gambar: '🟢',
      bahan: ['250g tepung ketan', '200ml air pandan', '150g gula merah', '100g kelapa parut', '1/2 sdt garam'],
      langkah: ['Campur tepung ketan dengan air pandan dan garam', 'Uleni hingga adonan kalis', 'Iris halus gula merah untuk isian', 'Ambil adonan, isi gula merah, bentuk bulat', 'Rebus dalam air mendidih hingga mengapung', 'Gulingkan dalam kelapa parut']
    },
    {
      nama: 'Bakso Malang', kategori: 'Sup', kesulitan: 'Sulit', gambar: '🍜',
      bahan: ['500g daging sapi giling', '100g tepung tapioka', '1 butir telur', 'Es batu', 'Mie kuning', 'Tahu'],
      langkah: ['Haluskan daging sapi dengan es batu', 'Campur dengan tepung tapioka dan telur', 'Aduk hingga adonan kalis', 'Bentuk bulat-bulat, rebus hingga mengapung', 'Buat kaldu sapi dari tulang sapi', 'Sajikan bakso dengan mie dan kaldu panas']
    }
  ];

  resepData.forEach((resep) => {
    db.run(
      'INSERT INTO resep (nama, kategori, kesulitan, gambar) VALUES (?, ?, ?, ?)',
      [resep.nama, resep.kategori, resep.kesulitan, resep.gambar],
      function (err) {
        if (err) return;
        const resepId = this.lastID;
        resep.bahan.forEach((b) => db.run('INSERT INTO bahan (resep_id, bahan) VALUES (?, ?)', [resepId, b]));
        resep.langkah.forEach((l, i) => db.run('INSERT INTO langkah (resep_id, urutan, langkah) VALUES (?, ?, ?)', [resepId, i + 1, l]));
      }
    );
  });
  console.log('🌱 Seed data berhasil ditambahkan!');
}

module.exports = db;