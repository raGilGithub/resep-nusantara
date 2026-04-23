import { useState } from 'react'

const kesulitanColor = {
  'Mudah': '#22c55e',
  'Sedang': '#f59e0b',
  'Sulit': '#ef4444'
}

const RecipeCard = ({ recipe, onDelete }) => {
  const [activeTab, setActiveTab] = useState(null)

  const toggle = (tab) => setActiveTab(prev => prev === tab ? null : tab)

  return (
    <div className="recipe-card">
      <div className="card-header">
        <div className="card-emoji">{recipe.gambar}</div>
        <div className="card-info">
          <h3>{recipe.nama}</h3>
          <div className="card-badges">
            <span className="badge badge-kategori">{recipe.kategori}</span>
            <span className="badge" style={{ backgroundColor: kesulitanColor[recipe.kesulitan] }}>
              {recipe.kesulitan}
            </span>
          </div>
        </div>
        <button className="btn-delete" onClick={() => onDelete(recipe.id)} title="Hapus resep">🗑️</button>
      </div>

      {}
      <div className="accordion">
        <button
          className={`accordion-header ${activeTab === 'bahan' ? 'active' : ''}`}
          onClick={() => toggle('bahan')}
        >
          <span>📦 Bahan-Bahan ({recipe.bahan?.length || 0})</span>
          <span className={`accordion-arrow ${activeTab === 'bahan' ? 'rotated' : ''}`}>▼</span>
        </button>
        <div className={`accordion-body ${activeTab === 'bahan' ? 'open' : ''}`}>
          <ul className="bahan-list">
            {recipe.bahan?.map((b, i) => (
              <li key={i}>• {b.bahan}</li>
            ))}
          </ul>
        </div>
      </div>

      {}
      <div className="accordion">
        <button
          className={`accordion-header ${activeTab === 'langkah' ? 'active' : ''}`}
          onClick={() => toggle('langkah')}
        >
          <span>👨‍🍳 Langkah ({recipe.langkah?.length || 0} step)</span>
          <span className={`accordion-arrow ${activeTab === 'langkah' ? 'rotated' : ''}`}>▼</span>
        </button>
        <div className={`accordion-body ${activeTab === 'langkah' ? 'open' : ''}`}>
          <ol className="langkah-list">
            {recipe.langkah?.map((l) => (
              <li key={l.id}>
                <span className="step-num">{l.urutan}</span>
                <span>{l.langkah}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default RecipeCard