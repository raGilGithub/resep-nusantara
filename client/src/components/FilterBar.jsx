const FilterBar = ({ filter, onFilterChange }) => {
  const kategoriOptions = ['Semua', 'Lauk', 'Sayuran', 'Sup', 'Nasi', 'Dessert', 'Minuman']
  const kesulitanOptions = ['Semua', 'Mudah', 'Sedang', 'Sulit']

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>🗂️ Kategori</label>
        <select
          value={filter.kategori}
          onChange={e => onFilterChange({ ...filter, kategori: e.target.value })}
        >
          {kategoriOptions.map(k => <option key={k} value={k}>{k}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <label>🌶️ Tingkat Kesulitan</label>
        <select
          value={filter.kesulitan}
          onChange={e => onFilterChange({ ...filter, kesulitan: e.target.value })}
        >
          {kesulitanOptions.map(k => <option key={k} value={k}>{k}</option>)}
        </select>
      </div>
      <button
        className="btn-reset"
        onClick={() => onFilterChange({ kategori: 'Semua', kesulitan: 'Semua' })}
      >
        🔄 Reset
      </button>
    </div>
  )
}

export default FilterBar