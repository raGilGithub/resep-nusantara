import { useState, useEffect } from 'react'
import FilterBar from '../components/FilterBar'
import RecipeCard from '../components/RecipeCard'
import Pagination from '../components/Pagination'
import AddRecipeModal from '../components/AddRecipeModal'

const HomePage = () => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState({ kategori: 'Semua', kesulitan: 'Semua' })
  const [page, setPage] = useState(1)
  const [paginationInfo, setPaginationInfo] = useState({ total: 0, totalPages: 1 })
  const [showModal, setShowModal] = useState(false)
  const [notification, setNotification] = useState(null)

  const fetchRecipes = async (currentFilter, currentPage) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        kategori: currentFilter.kategori,
        kesulitan: currentFilter.kesulitan,
        page: currentPage,
        limit: 6
      })
      const res = await fetch(`/resepUMKM?${params}`)
      const data = await res.json()
      if (data.success) {
        setRecipes(data.data)
        setPaginationInfo({ total: data.pagination.total, totalPages: data.pagination.totalPages })
      }
    } catch (err) {
      showNotif('error', 'Gagal memuat resep. Cek koneksi server!')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecipes(filter, page)
  }, [filter, page])

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
    setPage(1)
  }

  const handleAddRecipe = async (recipeData) => {
    try {
      const res = await fetch('/resepUMKM', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipeData)
      })
      const data = await res.json()
      if (data.success) {
        showNotif('success', '🎉 Resep berhasil ditambahkan!')
        setShowModal(false)
        fetchRecipes(filter, page)
      } else {
        showNotif('error', data.message)
      }
      return data
    } catch (err) {
      showNotif('error', 'Gagal menambahkan resep. Coba lagi!')
      return { success: false }
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin mau hapus resep ini?')) return
    try {
      const res = await fetch(`/resepUMKM/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        showNotif('success', '🗑️ Resep berhasil dihapus!')
        fetchRecipes(filter, page)
      }
    } catch {
      showNotif('error', 'Gagal menghapus resep.')
    }
  }

  const showNotif = (type, message) => {
    setNotification({ type, message })
    setTimeout(() => setNotification(null), 3000)
  }

  return (
    <div className="app">
      {}
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <span className="header-emoji">🍜</span>
            <div>
              <h1>Resep Nusantara</h1>
              <p>Kumpulan Masakan Tradisional Indonesia</p>
            </div>
          </div>
          <button className="btn-tambah" onClick={() => setShowModal(true)}>
            + Tambah Resep
          </button>
        </div>
      </header>

      {}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <main className="main-content">
        <FilterBar filter={filter} onFilterChange={handleFilterChange} />

        <div className="stats-bar">
          <span>📋 {paginationInfo.total} resep ditemukan</span>
        </div>

        {loading ? (
          <div className="loading">🍳 Memasak data...</div>
        ) : recipes.length === 0 ? (
          <div className="empty">😕 Tidak ada resep yang cocok dengan filter</div>
        ) : (
          <div className="recipe-grid">
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} onDelete={handleDelete} />
            ))}
          </div>
        )}

        {paginationInfo.totalPages > 1 && (
          <Pagination page={page} totalPages={paginationInfo.totalPages} onPageChange={setPage} />
        )}
      </main>

      {showModal && (
        <AddRecipeModal onClose={() => setShowModal(false)} onSubmit={handleAddRecipe} />
      )}
    </div>
  )
}

export default HomePage