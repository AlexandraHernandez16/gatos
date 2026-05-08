export default function DeleteModal({ show, cat, onClose, onConfirm, loading }) {
  if (!show || !cat) return null

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} />
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ zIndex: 1050 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="deleteModalLabel"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header" style={{ background: '#e74c3c', borderRadius: '12px 12px 0 0' }}>
              <h5 className="modal-title text-white fw-bold" id="deleteModalLabel">
                Confirmar eliminación
              </h5>
              <button
                type="button"
                className="btn-close"
                style={{ filter: 'invert(1)' }}
                onClick={onClose}
                disabled={loading}
                aria-label="Cerrar"
              />
            </div>

            <div className="modal-body text-center py-4">
              <h5 className="mt-3 mb-2">¿Eliminar a <strong>{cat.name}</strong>?</h5>
              <p className="text-muted mb-0">
                Esta acción no se puede deshacer. El registro de{' '}
                <strong>{cat.name}</strong> ({cat.breed}) será eliminado
                permanentemente.
              </p>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirm}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    />
                    Eliminando…
                  </>
                ) : (
                  'Sí, eliminar'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
