import { useState } from 'react'

const AddRecipeModal = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({
    nama: '', kategori: 'Lauk', kesulitan: 'Mudah',
    gambar: '', bahan: [''], langkah: ['']
  })
  const [errors, setErrors] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.nama.trim()) errs.nama = 'Nama resep wajib diisi'
    if (form.bahan.filter(b => b.trim()).length < 1) errs.bahan = 'Minimal 1 bahan harus diisi'
    if (form.langkah.filter(l => l.trim()).length < 1) errs.langkah = 'Minimal 1 langkah harus diisi'
    return errs
  }

  const handleSubmitClick = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setShowConfirm(true)
  }

  const confirmSubmit = async () => {
    setSubmitting(true)
    const result = await onSubmit(form)
    setSubmitting(false)
    if (result?.success) setShowConfirm(false)
  }

  const addBahan = () => setForm(f => ({ ...f, bahan: [...f.bahan, ''] }))
  const removeBahan = (i) => setForm(f => ({ ...f, bahan: f.bahan.filter((_, idx) => idx !== i) }))
  const updateBahan = (i, val) => {
    setErrors(e => ({ ...e, bahan: '' }))
    setForm(f => ({ ...f, bahan: f.bahan.map((b, idx) => idx === i ? val : b) }))
  }

  const addLangkah = () => setForm(f => ({ ...f, langkah: [...f.langkah, ''] }))
  const removeLangkah = (i) => setForm(f => ({ ...f, langkah: f.langkah.filter((_, idx) => idx !== i) }))
  const updateLangkah = (i, val) => {
    setErrors(e => ({ ...e, langkah: '' }))
    setForm(f => ({ ...f, langkah: f.langkah.map((l, idx) => idx === i ? val : l) }))
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>➕ Tambah Resep Baru</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {}
          <div className="form-group">
            <label>Nama Resep *</label>
            <input
              type="text"
              placeholder="Contoh: Rendang Sapi"
              value={form.nama}
              onChange={e => { setForm(f => ({ ...f, nama: e.target.value })); setErrors(e => ({ ...e, nama: '' })) }}
            />
            {errors.nama && <span className="error">{errors.nama}</span>}
          </div>

          {}
          <div className="form-row">
            <div className="form-group">
              <label>Kategori</label>
              <select value={form.kategori} onChange={e => setForm(f => ({ ...f, kategori: e.target.value }))}>
                {['Lauk', 'Sayuran', 'Sup', 'Nasi', 'Dessert', 'Minuman'].map(k => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Kesulitan</label>
              <select value={form.kesulitan} onChange={e => setForm(f => ({ ...f, kesulitan: e.target.value }))}>
                {['Mudah', 'Sedang', 'Sulit'].map(k => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Emoji 🎨</label>
              <input
                type="text"
                placeholder="🍜"
                value={form.gambar}
                onChange={e => setForm(f => ({ ...f, gambar: e.target.value }))}
              />
            </div>
          </div>

          {}
          <div className="form-group">
            <label>📦 Bahan-Bahan *</label>
            {form.bahan.map((b, i) => (
              <div key={i} className="dynamic-field">
                <input
                  type="text"
                  placeholder={`Bahan ${i + 1}`}
                  value={b}
                  onChange={e => updateBahan(i, e.target.value)}
                />
                {form.bahan.length > 1 && (
                  <button className="btn-remove" onClick={() => removeBahan(i)}>✕</button>
                )}
              </div>
            ))}
            {errors.bahan && <span className="error">{errors.bahan}</span>}
            <button className="btn-add-field" onClick={addBahan}>+ Tambah Bahan</button>
          </div>

          {}
          <div className="form-group">
            <label>👨‍🍳 Langkah-Langkah *</label>
            {form.langkah.map((l, i) => (
              <div key={i} className="dynamic-field">
                <span className="step-label">{i + 1}</span>
                <textarea
                  placeholder={`Langkah ${i + 1}`}
                  value={l}
                  rows={2}
                  onChange={e => updateLangkah(i, e.target.value)}
                />
                {form.langkah.length > 1 && (
                  <button className="btn-remove" onClick={() => removeLangkah(i)}>✕</button>
                )}
              </div>
            ))}
            {errors.langkah && <span className="error">{errors.langkah}</span>}
            <button className="btn-add-field" onClick={addLangkah}>+ Tambah Langkah</button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Batal</button>
          <button className="btn-submit" onClick={handleSubmitClick}>Simpan Resep</button>
        </div>

        {}
        {showConfirm && (
          <div className="confirm-overlay">
            <div className="confirm-box">
              <h3>🤔 Konfirmasi</h3>
              <p>Yakin mau tambah resep <strong>"{form.nama}"</strong>?</p>
              <div className="confirm-actions">
                <button className="btn-cancel" onClick={() => setShowConfirm(false)}>Batal</button>
                <button className="btn-submit" onClick={confirmSubmit} disabled={submitting}>
                  {submitting ? 'Menyimpan...' : 'Ya, Tambahkan!'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AddRecipeModal