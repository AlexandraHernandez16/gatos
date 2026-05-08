import { useState, useEffect, useCallback } from 'react'
import CatCard from './components/CatCard'
import CatModal from './components/CatModal'
import DeleteModal from './components/DeleteModal'
import AlertMessage from './components/AlertMessage'
import { getCats, createCat, updateCat, deleteCat } from './services/catService'

export default function App() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [alert, setAlert] = useState(null)
  const [search, setSearch] = useState('')

  // Modals
  const [catModal, setCatModal] = useState({ show: false, cat: null })
  const [deleteModal, setDeleteModal] = useState({ show: false, cat: null })

  const showAlert = useCallback((type, message) => {
    setAlert({ type, message })
  }, [])

  const hideAlert = useCallback(() => setAlert(null), [])

  const fetchCats = useCallback(async () => {
    setFetchLoading(true)
    try {
      const res = await getCats()
      setCats(res.data)
    } catch {
      showAlert('danger', 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo.')
    } finally {
      setFetchLoading(false)
    }
  }, [showAlert])

  useEffect(() => {
    fetchCats()
  }, [fetchCats])

  // --- Handlers ---
  const openCreate = () => setCatModal({ show: true, cat: null })
  const openEdit = (cat) => setCatModal({ show: true, cat })
  const closeModal = () => setCatModal({ show: false, cat: null })

  const openDelete = (cat) => setDeleteModal({ show: true, cat })
  const closeDelete = () => setDeleteModal({ show: false, cat: null })

  const handleSave = async (data) => {
    setLoading(true)
    try {
      if (catModal.cat) {
        await updateCat(catModal.cat.id, data)
        showAlert('success', `¡Gato "${data.name}" actualizado exitosamente!`)
      } else {
        await createCat(data)
        showAlert('success', `¡Gato "${data.name}" registrado exitosamente!`)
      }
      closeModal()
      fetchCats()
    } catch (err) {
      const msg =
        err.response?.data && typeof err.response.data === 'object'
          ? Object.values(err.response.data).flat().join(' ')
          : 'Ocurrió un error. Verifica los datos e intenta nuevamente.'
      showAlert('danger', msg)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    setLoading(true)
    try {
      await deleteCat(deleteModal.cat.id)
      showAlert('success', `Gato "${deleteModal.cat.name}" eliminado correctamente.`)
      closeDelete()
      fetchCats()
    } catch {
      showAlert('danger', 'No se pudo eliminar el gato. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  // --- Filter ---
  const filtered = cats.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.breed.toLowerCase().includes(search.toLowerCase()) ||
      c.color.toLowerCase().includes(search.toLowerCase()),
  )

  const totalMacho = cats.filter((c) => c.gender === 'M').length
  const totalHembra = cats.filter((c) => c.gender === 'H').length

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-custom">
        <div className="container">
          <span className="navbar-brand text-white">
            🐱 GatosApp
          </span>
          <span className="text-white opacity-75 small">
            Sistema de gestión felina
          </span>
        </div>
      </nav>

      {/* Alert */}
      <AlertMessage alert={alert} onClose={hideAlert} />

      <main className="container py-4">
        {/* Header row */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <h1 className="page-title mb-0">Registro de Gatos</h1>
          <button className="btn btn-add" onClick={openCreate}>
            Registrar Gato
          </button>
        </div>

        {/* Stats bar */}
        {!fetchLoading && cats.length > 0 && (
          <div className="stats-bar">
            <div className="stat-item">
              <span className="stat-value">{cats.length}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="vr" />
            <div className="stat-item">
              <span className="stat-value" style={{ color: '#1a6fa8' }}>
                {totalMacho}
              </span>
              <span className="stat-label">Machos</span>
            </div>
            <div className="vr" />
            <div className="stat-item">
              <span className="stat-value" style={{ color: '#c2185b' }}>
                {totalHembra}
              </span>
              <span className="stat-label">Hembras</span>
            </div>
          </div>
        )}

        {/* Search */}
        {cats.length > 0 && (
          <div className="mb-4">
            <div className="input-group" style={{ maxWidth: 400 }}>
              <span className="input-group-text">🔍</span>
              <input
                type="text"
                className="form-control"
                placeholder="Buscar por nombre, raza o color…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setSearch('')}
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        )}

        {/* Content */}
        {fetchLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-purple" style={{ color: '#6c3483', width: '3rem', height: '3rem' }} role="status" />
            <p className="mt-3 text-muted">Cargando gatos…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <span className="icon">🐾</span>
            {cats.length === 0 ? (
              <>
                <h4>No hay gatos registrados aún</h4>
                <p className="text-muted">
                  Comienza agregando el primer gato con el botón de arriba.
                </p>
                <button className="btn btn-add mt-2" onClick={openCreate}>
                  Registrar primer gato
                </button>
              </>
            ) : (
              <>
                <h4>Sin resultados</h4>
                <p className="text-muted">
                  No se encontraron gatos que coincidan con &ldquo;{search}&rdquo;.
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((cat) => (
              <CatCard
                key={cat.id}
                cat={cat}
                onEdit={openEdit}
                onDelete={openDelete}
              />
            ))}
          </div>
        )}

        {/* Results count when searching */}
        {search && filtered.length > 0 && (
          <p className="text-muted small mt-3">
            Mostrando {filtered.length} de {cats.length} gatos
          </p>
        )}
      </main>

      {/* Modals */}
      <CatModal
        show={catModal.show}
        cat={catModal.cat}
        onClose={closeModal}
        onSave={handleSave}
        loading={loading}
      />

      <DeleteModal
        show={deleteModal.show}
        cat={deleteModal.cat}
        onClose={closeDelete}
        onConfirm={handleDelete}
        loading={loading}
      />
    </>
  )
}
