export default function CatCard({ cat, onEdit, onDelete }) {
  const genderLabel = cat.gender === 'M' ? 'Macho' : 'Hembra'

  return (
    <div className="col-sm-6 col-lg-4 col-xl-3">
      <div className="cat-card h-100">
        <div className="cat-card-header d-flex justify-content-between align-items-start">
          <div>
            <p className="cat-name">{cat.name}</p>
            <span className="cat-breed-badge">{cat.breed}</span>
          </div>
          <span className="cat-icon">🐱</span>
        </div>

        <div className="cat-card-body">
          <div className="cat-detail-row">
            <span className="cat-detail-label">Edad:</span>
            <span>
              {cat.age} {cat.age === 1 ? 'mes' : 'meses'}
            </span>
          </div>

          <div className="cat-detail-row">
            <span className="cat-detail-label">Color:</span>
            <span>{cat.color}</span>
          </div>

          <div className="cat-detail-row">
            <span className="cat-detail-label">Peso:</span>
            <span>{cat.weight} kg</span>
          </div>

          <div className="cat-detail-row">
            <span className="cat-detail-label">Género:</span>
            <span className={`gender-badge gender-${cat.gender}`}>{genderLabel}</span>
          </div>

          {cat.description && (
            <div className="cat-description">{cat.description}</div>
          )}

          <div className="d-flex gap-2 mt-3">
            <button
              className="btn btn-edit flex-fill"
              onClick={() => onEdit(cat)}
            >
              Editar
            </button>
            <button
              className="btn btn-delete flex-fill"
              onClick={() => onDelete(cat)}
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
